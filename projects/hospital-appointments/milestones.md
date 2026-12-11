# Batch 27 syllabus → portfolio milestones

Work through these in order. M1 has local evidence. M2–M9 below are implementation targets and sandbox acceptance tests. Each milestone ends with an interview answer you can demonstrate. Use named development test accounts and fake patients for all demonstrations.

## M1 · Development environment and data model

- [x] Define the publisher, unmanaged solution, four tables, columns, keys, numbers, choices, ownership, audit settings and relationship behavior. Provide ordered CSVs and a locally executable validation and upsert-plan generator.
- [x] Run ten local tests, including the scheduling cases below. Inputs are original synthetic fixtures.
- [ ] Create and publish metadata, activate keys, import and inspect records, and verify audit history in a dev sandbox. Follow the [maker steps and settings](milestone-1.md). No event registration in this milestone.

**Interview:** “A GUID identifies a row inside Dataverse. The Record Number is readable to a receptionist. Source Code matches an incoming file to the same row on repeat imports.”

## M2 · Receptionist's model-driven app

- [ ] Inside the solution use **New → App → Model-driven app**. Add table pages to sitemap groups **Reception** (Patients and Hospital Appointments) and **Directory** (Doctors and Departments). Assign distinct accessible table icons via solution web resources.
- [ ] Build Appointment Main and Quick Create forms with patient, doctor, start, end and booking status. Enable Quick Create on the table and include the form in the app. Add a Doctor Quick View form on the doctor lookup; add an appointments subgrid on Patient and Doctor main forms filtered by their respective relationships.
- [ ] Add the Power Apps grid control to the bookings view, enable editing and limit editable fields by privilege. Enable notes/attachments on Patient and put its timeline on the main form. Use only synthetic attachments. Enable Dataverse search in environment settings, include tables in search and configure Quick Find names/numbers.
- [ ] Save and publish the app. Configure **Upcoming Appointments** with system Active, booking Scheduled and starts in the upcoming reporting window (e.g., Next 7 Days). Sort start ascending then Record Number ascending. Order columns Starts At, Record Number, Doctor, Patient, Ends At, Booking Status. Test a current-week fixture, a cancelled one and an old one.
- [ ] Reception flow acceptance: add a patient through Quick Create, find a doctor by name/number, save a booking, verify quick view/subgrids, search, grid editing and the manager view. M5 repeats with real non-admin roles. Registration is form/app publication only.

**Interview:** “The receptionist selects an existing doctor. Quick View displays that doctor's details, and the patient subgrid uses a relationship to show only that patient's appointments.”

## M3 · Data quality and reporting

- [ ] Enable duplicate detection in the dev environment. Publish a Patient rule matching a nonblank reminder email to a Patient reminder email. Test a warning on same email/different Source Code and a hard key violation on the same Source Code. Shared family email can be legitimate.
- [ ] Import the seed CSVs. Change one fake label in a working copy and upsert on Source Code. Re-run the same input. Verify counts, relationship GUIDs and the changed label. Keep the generated number unchanged.
- [ ] Add a calculated whole-number Duration Minutes on Appointment using the difference in minutes between start and end. Add a Doctor rollup counting related Scheduled, Active bookings. Run recalculation before comparing to the related view. Create a chart grouped by doctor counting upcoming appointments and add chart + Upcoming Appointments view to a manager dashboard.
- [ ] For a 30-minute synthetic booking check the duration, confirm the count excludes cancellations, re-run the update with unchanged row counts, and open the dashboard as Manager after M5. Register the duplicate rule by publishing; calculated/rollup columns use platform evaluation/jobs.

**Interview:** “A duplicate warning lets a receptionist review similar patients. An alternate key protects import identity. Rollup counts can lag, so they cannot decide whether a slot is free.”

## M4 · Business rules and workflows

- [ ] Add an optional Cancellation Reason text field. Use a **table-scoped** business rule: if Booking Status = Cancelled set Cancellation Reason business required; otherwise set optional. Test form behavior and probe the API path independently. Use server validation if a required invariant is bypassed by any client.
- [ ] Use a second rule scoped to **Appointment Main form**: lock Starts At and Ends At for Completed, unlock otherwise. Compare Main vs Quick Create and an API update. Publish/activate rules and include referenced fields on participating forms.
- [ ] In a development solution with classic processes available, create an on-demand background workflow on Hospital Appointment. Enable **As an on-demand process**, clear automatic event triggers, add Send Email to a sandbox test user and activate. Run manually on one synthetic record with a configured test mailbox, then inspect System Jobs and the email activity.
- [ ] Explain and demonstrate the execution boundary: classic real-time workflows run synchronously and may reject a transaction; classic background jobs run after commit. Use a synchronous plug-in for the cross-record booking invariant and a cloud flow for connector calls and scheduled reminders.

**Interview:** “Locking a field guides someone filling in one form. A server rule must also protect imports and other clients.”

## M5 · Security with three non-admin users

- [ ] Under environment **Settings → Users + permissions**, create test business units (Clinic A and Clinic B), add test users and assign app access plus minimum app/runtime privileges. Set the demo doctor row's Practitioner User and assign that doctor’s bookings to the doctor's user or care team. The lookup and record ownership serve different purposes.
- [ ] **Receptionist:** organization Read on Department; BU Read on Doctor; BU Create/Read/Write and Append on Patient and Appointment, Append To on referenced Patient/Doctor. Verify required lookup privileges end-to-end. **Doctor:** user-level Read on owned/shared appointments and relevant patient records, own Doctor row and organization Read on Department. Share only required patient records with the care team. **Manager:** organization Read across the four tables and access to the dashboard, with write privileges omitted. Start without delete or unrestricted share privileges.
- [ ] Enable column security on Reminder Email. Give reception a profile with Create/Read/Update. Give the doctor and manager test accounts no profile granting that field. Review all assigned roles, teams and profiles together; privileges are cumulative.
- [ ] Enable access teams on Appointment. Create an **Appointment review** template granting Read only. Add a user via the access-team subgrid on one booking, verify access to just that booking, then remove membership and verify access is revoked.
- [ ] Sign in separately as all three users. Receptionist books in Clinic A and cannot edit Clinic B records. Doctor reads own/shared bookings, cannot open another unshared booking or see protected email. Manager reads both clinics and cannot edit either. Capture results by user, row, expected action and observed result. Also test booking against a conflicting record hidden from the receptionist in M7.

**Interview:** “A security role controls which records and operations a user can access. A column security profile controls sensitive fields even on a record the user can read.”

## M6 · JavaScript on model-driven forms

- [ ] Add a solution JavaScript web resource to the Appointment main and quick-create forms. Register OnLoad, OnChange of Doctor, and OnSave; check **Pass execution context as first parameter** on every handler. Use executionContext.getFormContext().
- [ ] OnLoad initialize the display. Doctor OnChange reads the lookup GUID, calls Xrm.WebApi.retrieveRecord for department, and autofills a read-only display field. Clear on null, handle rejected promises and discard stale responses if selection changes. Use Xrm.WebApi.retrieveMultipleRecords with filtered FetchXML for a selected department's doctors and return only required columns.
- [ ] Use form notifications with stable IDs and clear them after correction. OnSave uses getIsDirty() to skip unnecessary work on unchanged existing records. Call preventDefault() synchronously on missing/reversed times. Test a clean edit, create, cleared lookup, fast reselection and failing Web API request. Server validation still owns booking integrity.

**Interview:** “A filtered query offers better choices before save. Client-side validation gives immediate feedback even though the server must validate again.”

## M7 · C# and synchronous server-side validation

- [ ] First practice C# types, null handling, properties, branching, collections and exceptions. In separate lab tables implement full name from first/last, SSC total/average from validated marks (including zero and missing marks), and College → Library lookup retrieval with a missing-library case. Register each lab's field derivation on synchronous PreOperation Create/Update with its input fields as update filters; merge partial Target with a pre-image on Update.
- [ ] Implement IPlugin on `ham_appointment`. Proposed enforcing steps: **Create**, synchronous **PreOperation (20)**, rank 10, no filters or pre-image; **Update**, same stage/mode/rank, filter `ham_doctorid,ham_start,ham_end,ham_bookingstatus,statecode`. Register Update pre-image alias **Before** with those exact columns. Merge attributes by presence so clearing a required value cannot silently restore its old value. Use current defaults on Create. Exclude Target.Id on Update. Check end > start and require both times and the doctor.
- [ ] For an active Scheduled candidate, query active Scheduled bookings using QueryExpression and RetrieveMultiple, with doctor, strict time inequalities and self-exclusion. Select only the primary key, TopCount 1. Throw InvalidPluginExecutionException with a user-facing message such as “This doctor already has a booking during this time. Choose another slot.” Use an execution identity that can detect conflicts across ownership boundaries; never reveal the other patient's details.
- [ ] A query alone is vulnerable to simultaneous bookings. In the transaction, serialize competing validations per doctor (for example, update a dedicated doctor scheduling-lock row before querying; provide one unique lock row per doctor). Handle failures with rollback and repeat the concurrent test across simultaneous creates and doctor changes before claiming enforcement.
- [ ] Demonstrate PreValidation (10) for early input rejection, PreOperation (20) for the transactional decision, PostOperation (40) for observing the committed outcome in an async step. For the tracing lab register async PostOperation Create with post-image **After**; if demonstrating Update, register pre/post images there. Create has no pre-image. Trace stage, correlation ID and outcome via ITracingService, omitting patient details. Register sandboxed assembly/steps/images in the dev solution; enable plug-in trace logging temporarily and inspect System Jobs for async failures.
- [ ] Run the booking matrix below through the app and Web API, including an update with only the changed column in Target. Run two simultaneous conflicting writes and require exactly one accepted. Check rollback and visible messages as Receptionist.

**Interview:** “I merge Target with the pre-image to see the whole edited slot. I check only the same doctor's active bookings and exclude the row being edited. Concurrent writers also need serialization.”

## M8 · Power Automate notifications and reminders

- [ ] Add solution-aware flows with sandbox connection references. Booking flow: Dataverse **When a row is added, modified or deleted**, change type Added, table Hospital Appointments, scope Organization, Scheduled and Active filter. Reminder flow: **Recurrence**, hourly UTC; select active Scheduled appointments starting after now and within 24 hours, paging through results. Re-read status, email and current start before dispatch.
- [ ] Add a delivery ledger with an active alternate key for appointment GUID + notification kind + scheduled-start version. Atomically create a claim before sending. Treat duplicate-key as already claimed. Send only to a controlled test mailbox or capture sink; the fixture email domain intentionally cannot deliver.
- [ ] Record sent time/provider ID after success. Use failure scopes with Configure run after, record failed or uncertain outcomes and inspect run history. Retry known unsent failures; reconcile an ambiguous provider success before retry to avoid a second send. Test repeated runs, a reschedule, cancellation, missing recipient and a connector failure.

**Interview:** “Overlapping recurrence windows keep us from missing due reminders. A unique delivery claim and recorded outcome let us detect repeats and investigate failures.”

## M9 · Authenticated Power Pages request form (last)

- [ ] In a sandbox site, configure an identity provider, an authenticated requester web role and a Request table with a required Contact lookup. Use a create form that binds the signed-in contact server-side. Give the role Contact-scoped create/read permissions through the Request-to-Contact relationship. Remove global or anonymous access to requests and operational patient/appointment tables. Publish only to the test site.
- [ ] Sign in as two separate contacts. A can submit and see A's requests. B cannot list or open A's request by direct URL or API. Anonymous users cannot read or submit. Reject a forged contact ID and verify the saved owner link. Review cumulative web roles. Request intake can follow the internal booking MVP.

**Interview:** “The portal writes a request linked to the signed-in contact. Staff review it before creating an operational appointment.”

## Booking acceptance matrix

Use independent cases on June 3, 2030 (UTC). Baseline is active Scheduled APT-01, DOC-01, 09:00–09:30 unless a row specifies otherwise. Local tests use fixture Source Codes as stable identities. Dataverse steps must use actual record GUIDs.

| Operation | Expected result |
|---|---|
| Create DOC-01 at 11:00–11:30 | Accept |
| Create DOC-01 at 09:15–09:45 | Reject with clear overlap message |
| Create DOC-01 at 09:30–10:00 against APT-01 alone | Accept at the exact boundary |
| Create DOC-02 at 09:00–09:30 against APT-01 alone | Accept |
| Create DOC-01 at 10:00–10:30 over cancelled APT-04 | Accept |
| Save APT-01 with its original times; then extend to 09:40 with APT-02 present | Accept its own slot; reject the extension into APT-02 |
| Set end equal to or before start | Reject |

Local reference cases passed. All Dataverse execution, registration, concurrency, access and delivery checks are pending.
