"""Validate the development fixtures and print ordered Dataverse Web API upserts."""
import csv
import json
import re
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def instant(value):
    if not value.endswith("Z"):
        raise ValueError(f"Expected an explicit UTC timestamp, got {value!r}")
    return datetime.fromisoformat(value[:-1] + "+00:00")


def validate_slot(candidate, others):
    """Local reference for active rows. The sandbox plug-in will use record GUIDs."""
    start, end = instant(candidate["ham_start"]), instant(candidate["ham_end"])
    if start >= end:
        raise ValueError("End must be after start")
    if candidate["ham_bookingstatus"] != "Scheduled":
        return
    for other in others:
        if other["ham_sourcecode"] == candidate["ham_sourcecode"]:
            continue
        if other["ham_doctorid"] != candidate["ham_doctorid"]:
            continue
        if other["ham_bookingstatus"] == "Scheduled" and start < instant(other["ham_end"]) and end > instant(other["ham_start"]):
            raise ValueError("This doctor already has a booking during this time")


def build_plan(root=ROOT):
    schema = json.loads((root / "schema.json").read_text())
    entity_sets = {table["name"]: table["entitySet"] for table in schema["tables"]}
    seen = {}
    appointments = []
    plan = []
    for table in schema["tables"]:
        name = table["name"]
        columns = {**schema["commonColumns"], **table["columns"]}
        key, = table["key"]["columns"]
        required = {field for field, spec in columns.items() if spec.get("required")} | {key}
        seen[name] = set()
        with (root / "seeds" / f"{name}.csv").open(newline="", encoding="utf-8") as stream:
            reader = csv.DictReader(stream)
            headers = reader.fieldnames or []
            if not required.issubset(headers) or set(headers) - (set(columns) - {"ham_number"}) or len(headers) != len(set(headers)):
                raise ValueError(f"{name}: invalid CSV headers")
            for row in reader:
                if None in row or None in row.values() or any(not row[field].strip() for field in required):
                    raise ValueError(f"{name} line {reader.line_num}: malformed or incomplete row")
                code = row[key]
                if not re.fullmatch(r"[A-Z0-9-]+", code) or code in seen[name]:
                    raise ValueError(f"{name}: invalid or duplicate source code {code!r}")
                body = {}
                for field, value in row.items():
                    spec = columns[field]
                    if len(value) > spec.get("maxLength", len(value)):
                        raise ValueError(f"{code}: {field} too long")
                    if field == key or not value:
                        continue
                    if spec["type"] == "lookup":
                        target = spec["target"]
                        if value not in seen.get(target, set()):
                            raise ValueError(f"{code}: unresolved {field} {value}")
                        body[field + "@odata.bind"] = f"/{entity_sets[target]}(ham_sourcecode='{value}')"
                    elif spec["type"] == "choice":
                        options = schema["globalChoices"][spec["choice"]]
                        if value not in options:
                            raise ValueError(f"{code}: unknown choice {value}")
                        body[field] = options[value]
                    else:
                        if spec["type"] == "email" and not value.endswith("@example.invalid"):
                            raise ValueError(f"{code}: use a fictional email address")
                        body[field] = value
                if name == "ham_appointment":
                    validate_slot(row, appointments)
                    appointments.append(row)
                seen[name].add(code)
                plan.append({"method": "PATCH", "path": f"/api/data/v9.2/{entity_sets[name]}({key}='{code}')", "body": body})
    return plan


if __name__ == "__main__":
    print(json.dumps(build_plan(), indent=2))
