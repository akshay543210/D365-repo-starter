# Hospital Appointment Management

A receptionist needs to find a doctor and reserve a time without double-booking. This portfolio project uses four custom Dataverse tables in an unmanaged development solution. The planned Power Apps model-driven app will use those tables for reception, the doctor's schedule and a manager's upcoming appointments view.

**Start here.** Follow the [Milestone 1 maker guide](milestone-1.md) to build the data model in a development environment. The [data dictionary](data-dictionary.md) explains the names to enter, the [schema](schema.json) records the settings, and the [syllabus and milestone checklist](milestones.md) covers the rest of the build in Batch 27 order. The fixtures and exercises are original synthetic examples.

## Try the model locally

From the repository root, with Python 3.8+:

```sh
cd projects/hospital-appointments
python3 -B -m unittest -v
python3 -B seed_plan.py
```

On Windows, use `py -3` in place of `python3`. The first command checks the four-table contract, seed integrity and booking examples. The second prints eleven ordered Web API PATCH requests so you can inspect exactly which rows and lookups each CSV would create or update. It performs no network writes. A lookup uses the parent's stable source code, so newly generated GUIDs can differ from one sandbox to the next.

**Milestone 1 evidence.** Ten local tests passed. Dataverse metadata creation, key activation, audit history, data import and role-based tests require a sandbox. The appointment tests exercise a reference rule for the future server-side plug-in. A model-driven app and runtime booking enforcement are later milestones.

**Interview explanation.** “I modeled a booking as its own record with two required lookups. A doctor can change departments without rewriting every appointment. A generated number helps staff find records, and an alternate key lets me replay the same import without making a second booking.”
