# Milestone 1 data dictionary

Enter the lowercase schema names listed below. The maker portal supplies the publisher prefix in some dialogs. Enter only the suffix when `ham_` is already shown. The JSON definition specifies exact formats, lengths, relationship names and choice values.

| Table and logical name | Primary GUID | Ownership | Generated record number (seed 1000) |
|---|---|---|---|
| Department · `ham_department` | `ham_departmentid` | Organization | `DEP-{SEQNUM:5}` |
| Doctor · `ham_doctor` | `ham_doctorid` | User or team | `DOC-{SEQNUM:5}` |
| Patient · `ham_patient` | `ham_patientid` | User or team | `PAT-{SEQNUM:5}` |
| Hospital Appointment · `ham_appointment` | `ham_appointmentid` | User or team | `APT-{SEQNUM:5}` |

All four are standard custom tables. Use Hospital Appointment in the UI to distinguish it from the built-in Appointment activity. Dataverse supplies the GUID, created/modified timestamps, state and status reason. User/team-owned rows also have an owner and owning business unit. Department is shared reference data. Ownership on the other tables supports later access rules.

| Columns on every table | Type and requirement | Meaning |
|---|---|---|
| Name · `ham_name` | Primary name, single-line text, 100, business required | Friendly label in searches and lookups. Labels can repeat. |
| Record Number · `ham_number` | Autonumber, custom format above | Human-readable identifier generated when a row is created. Gaps are normal. |
| Source Code · `ham_sourcecode` | Single-line text, 40, optional on a manually created record | Required by the seed importer. One alternate key per table over this field. A blank key cannot match an import. |

| Table | Additional column | Type and requirement | Meaning |
|---|---|---|---|
| Doctor | Department · `ham_departmentid` | Required lookup → Department | Many doctors can work in one department. |
| Doctor | Practitioner User · `ham_practitionerid` | Optional lookup → User (`systemuser`) | Maps a doctor to a sandbox user during role tests. A lookup alone grants no privileges. |
| Patient | Reminder Email · `ham_email` | Optional email text, 100 | Synthetic destination for reminder design. Skip rows without an address. |
| Hospital Appointment | Doctor · `ham_doctorid` | Required lookup → Doctor | The resource whose schedule must be free. |
| Hospital Appointment | Patient · `ham_patientid` | Required lookup → Patient | Identifies who is booked. |
| Hospital Appointment | Starts At · `ham_start` | Required date and time, User Local | Opening instant of the reserved interval. |
| Hospital Appointment | Ends At · `ham_end` | Required date and time, User Local | Closing instant. Must be later than the start. CSV times are UTC. |
| Hospital Appointment | Booking Status · `ham_bookingstatus` | Required single choice, default Scheduled | Global choice of the same name. Scheduled = 734210000, Cancelled = 734210001, Completed = 734210002. |

**Relationship behavior.** Each lookup creates an N:1 relationship from the child. Set Referential, Restrict Delete for each to preserve dependent records. Relationship schema names are in [schema.json](schema.json). On an Appointment the doctor lookup is a foreign key; on a Doctor the identically named field is that doctor's primary GUID. Qualify fields by table in queries.

**Booking rule.** An active row (`statecode = 0`) with Booking Status = Scheduled reserves the half-open interval [Starts At, Ends At). A conflict requires the same doctor, a different booking GUID, existing start < requested end and existing end > requested start. Cancellation uses Booking Status. A cancelled or inactive row releases the slot. Rescheduling, reactivation or changing the doctor must rerun the same check. The local seed model assumes system-active rows. Recheck this rule against the full state and permissions in M7.

**Auditing.** Enable environment and table auditing and audit booking times, patient/doctor lookups and Booking Status. Leave Reminder Email field auditing off in this exercise. Use only synthetic data, including in screenshots, audit examples and tests.
