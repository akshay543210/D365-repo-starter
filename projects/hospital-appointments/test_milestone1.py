import csv
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from seed_plan import ROOT, build_plan, validate_slot


class MetadataAndSeedTests(unittest.TestCase):
    def test_table_contract(self):
        schema = json.loads((ROOT / "schema.json").read_text())
        tables = schema["tables"]
        self.assertFalse(schema["managed"])
        self.assertTrue(schema["auditing"])
        self.assertEqual([t["name"] for t in tables], ["ham_department", "ham_doctor", "ham_patient", "ham_appointment"])
        self.assertEqual(len({t["entitySet"] for t in tables}), 4)
        self.assertEqual(len({t["numberFormat"] for t in tables}), 4)
        self.assertEqual([t["ownership"] for t in tables], ["Organization"] + ["User or team"] * 3)
        for t in tables:
            self.assertEqual(t["key"]["columns"], ["ham_sourcecode"])
        slot = tables[-1]["columns"]
        self.assertEqual(slot["ham_doctorid"]["target"], "ham_doctor")
        self.assertEqual(slot["ham_patientid"]["target"], "ham_patient")
        self.assertEqual(slot["ham_start"]["behavior"], slot["ham_end"]["behavior"])
        self.assertEqual(slot["ham_start"]["behavior"], "User Local")

    def test_seed_plan(self):
        plan = build_plan()
        self.assertEqual(len(plan), 11)
        self.assertEqual(len({item["path"] for item in plan}), 11)
        self.assertEqual(build_plan(), plan)
        slot = plan[-1]
        self.assertEqual(slot["path"], "/api/data/v9.2/ham_appointments(ham_sourcecode='APT-04')")
        self.assertEqual(slot["body"]["ham_doctorid@odata.bind"], "/ham_doctors(ham_sourcecode='DOC-01')")
        self.assertEqual(slot["body"]["ham_bookingstatus"], 734210001)
        self.assertTrue(all("ham_number" not in item["body"] for item in plan))

    def test_bad_fixture_is_rejected(self):
        cases = [("ham_patient", "PAT-02", "PAT-01", "duplicate"),
                 ("ham_doctor", "DEPT-01", "MISSING", "unresolved"),
                 ("ham_appointment", "Cancelled", "Maybe", "unknown choice")]
        for table, old, new, error in cases:
            with self.subTest(table=table), tempfile.TemporaryDirectory() as folder:
                path = Path(folder)
                shutil.copy(ROOT / "schema.json", path)
                shutil.copytree(ROOT / "seeds", path / "seeds")
                csv_file = path / "seeds" / f"{table}.csv"
                csv_file.write_text(csv_file.read_text().replace(old, new))
                with self.assertRaisesRegex(ValueError, error):
                    build_plan(path)


class AppointmentCases(unittest.TestCase):
    def setUp(self):
        with (ROOT / "seeds/ham_appointment.csv").open() as stream:
            self.rows = list(csv.DictReader(stream))
        self.original = self.rows[0]

    def candidate(self, start, end, **changes):
        return {**self.original, "ham_sourcecode": "APT-TEST",
                "ham_start": f"2030-06-03T{start}:00Z", "ham_end": f"2030-06-03T{end}:00Z", **changes}

    def test_valid_booking(self):
        validate_slot(self.candidate("11:00", "11:30"), self.rows)

    def test_overlapping_booking(self):
        with self.assertRaisesRegex(ValueError, "already has a booking"):
            validate_slot(self.candidate("09:15", "09:45"), self.rows)

    def test_back_to_back(self):
        validate_slot(self.candidate("09:30", "10:00"), [self.original])

    def test_different_doctor(self):
        validate_slot(self.candidate("09:00", "09:30", ham_doctorid="DOC-02"), [self.original])

    def test_cancelled_slot_can_be_rebooked(self):
        validate_slot(self.candidate("10:00", "10:30"), self.rows)

    def test_edit_skips_only_itself(self):
        updated = {**self.original, "ham_name": "Edited demo"}
        validate_slot(updated, self.rows)
        with self.assertRaisesRegex(ValueError, "already has a booking"):
            validate_slot({**updated, "ham_end": "2030-06-03T09:40:00Z"}, self.rows)

    def test_reversed_and_zero_duration(self):
        for end in ["09:00", "08:59"]:
            with self.subTest(end=end), self.assertRaisesRegex(ValueError, "End must be after start"):
                validate_slot(self.candidate("09:00", end), self.rows)
