# Dynamics 365 Verse | Class 002 — Data Modeling, Tables, Columns and Forms
**Batch 27 · Pilot lesson · Part 1 of Class002**  
Audience: beginner Dynamics 365 developer  
Source alignment: first 19:37 of the authorized lesson was reviewed. This is independent study material with fictional practice data, not a transcript. Lookup demonstration remains pending.

## Learning outcomes
By the end, a learner can:
1. Explain why companies customize Dynamics 365 rather than starting every application from scratch.
2. Create or reuse an unmanaged solution with an appropriate publisher in a development environment.
3. Design separate customer and electricity-bill tables.
4. Choose suitable column types and required levels.
5. Place columns in a main form, publish, and verify the model-driven app experience.

## 1. The business requirement
An electricity provider needs to maintain customer details and monthly bills. A spreadsheet might put everything in one row per bill. That repeats the customer's name, phone number and address every month; even a small address change can leave old copies inconsistent.

The design separates stable customer information from the individual invoices.

```
Customer Information                 Power Bill
--------------------                 ----------------------
Customer Name                        Bill Reference Number
Customer Service Number              Bill Start / End / Due Date
Customer Phone Number                Consumed Units
Customer Email                       Cost per Unit
Customer Address                     Total Bill Amount
                                     Payment Status
             1                          many
```

The relationship is the intended architecture. Connecting a bill to its customer requires the lookup column, which is covered in the pending continuation; do not claim the training sample demonstrated it.

## 2. Solutions and publishers
A solution organizes a set of application components. In development, an unmanaged solution can contain tables, columns, forms, views and other customizations. A publisher identifies the creator of those components and supplies a customization prefix. Choose a consistent prefix for the exercise, for example `aks`; inspect actual generated schema names before writing any JavaScript or plug-in code.

Why this matters: it is easier to maintain, export and deploy the relevant customizations together instead of editing unrelated components in the default solution.

The recording uses the older Advanced Settings → Settings → Solutions flow. In the modern maker portal, enter [make.powerapps.com](https://make.powerapps.com), select the correct development environment, open Solutions and reuse the course's unmanaged solution. Create a custom publisher only if one is not already available. The one-solution rule is this course's convention, not a universal restriction for real projects.

## 3. Define tables and columns
Use display names with clear spaces and capitalization. Choose the primary name column as part of table creation where available; it is a human-readable title, not the table's GUID primary key or automatically a unique business identifier.

### Customer Information
| Display name | Suggested Dataverse type | Required in exercise |
|---|---|---|
| Customer Name (primary name) | Text | Yes |
| Customer Service Number | Text | Yes |
| Customer Phone Number | Text, phone format | Yes |
| Customer Email | Text, email format | No |
| Customer Address | Multiline text | Yes |

Service number is text because it is an identifier: it may include leading zeros. A phone number is not a number to calculate with.

### Power Bill
| Display name | Suggested Dataverse type | Required in exercise |
|---|---|---|
| Bill Reference Number (primary name) | Text | Yes |
| Bill Start Date | Date Only | Yes |
| Bill End Date | Date Only | Yes |
| Bill Due Date | Date Only | Yes |
| Consumed Units | Whole number, minimum 0 | Yes |
| Cost per Unit | Currency, minimum 0 | Yes |
| Total Bill Amount | Currency | Yes (suggested for the exercise) |
| Payment Status | Choice: Paid, Unpaid | Yes |

Consumption is a whole number in this sample schema; in a real metering system support decimals if business requirements call for fractional readings. Do not assume automatic bill calculation yet. The lesson shows column creation, not calculation automation. The exact assignment workbook ASK1001 has not been inspected in this pass, so this schema is based on the recording, with inferred choices explicitly marked.

Currency fields: a Dataverse money column can have an associated base-currency value. It lets the system represent the amount in the organization's standard currency for cross-currency comparison. Use the ordinary currency field for entering the bill, not the system-managed base companion.

## 4. Practical lab — Create the billing system
**Prerequisites:** a Dataverse-capable development environment, maker permissions, and an unmanaged solution. Do not use a production environment.

1. Open Solutions and enter the chosen solution.
2. Create the Customer Information table; configure its primary name and the other customer columns above.
3. Create the Power Bill table and its billing columns.
4. For each table, open Forms, select a Main form, and add the custom columns in a logical sequence.
5. Organize customer fields under "Customer details"; organize bill dates and values under "Billing period" and "Payment".
6. Save and publish the forms and customizations. If tables are not in the app navigation, use the model-driven app designer to add each table as a page, then publish the app.
7. Open or refresh the published application; create two separate customer records and two bill records using the practice data. Verify that required fields are visible and the app rejects missing business-required inputs in this form. Note that a required setting is not a substitute for every possible server-side integrity rule.

### Original practice data (fictional)
| Customer | Service no. | Phone | Email | Address |
|---|---|---|---|---|
| Anika Rao | 000721 | 9000000001 | anika@example.invalid | 12 Test Lane |
| Dev Kumar | 000722 | 9000000002 | (blank) | 15 Test Lane |

| Reference | Start | End | Due | Units | Rate | Total | Status |
|---|---|---|---|---:|---:|---:|---|
| PB-001 | 2026-11-01 | 2026-11-30 | 2026-12-15 | 120 | 6.50 | 780.00 | Paid |
| PB-002 | 2026-12-01 | 2026-12-31 | 2027-01-15 | 100 | 6.50 | 650.00 | Unpaid |

Type the total manually for this lesson; use these examples only to validate the fields. In later lessons automate the total. Until a lookup is added, do not imply a persistent association to a particular customer.

### Success checks
- Two custom tables exist in the same solution.
- Customer service number preserves leading zeros.
- Email can be blank; required fields are clearly marked.
- Negative consumption is rejected by the configured minimum.
- Payment Status uses two structured choices.
- The fields appear in published forms; saving alone is not mistaken for publishing.
- The student can explain why separate tables eliminate repeated customer attributes and why the relationship will be needed.

## 5. Knowledge check
1. A customer has 12 monthly bills. Should each bill contain a copied customer address?
2. Why is a phone number better represented as text?
3. What does the publisher prefix identify?
4. A custom column exists in Dataverse but isn't visible to a user. Which two things should you check first?
5. Does the primary name column guarantee no duplicate customer names?
6. What is the purpose of a base currency companion column?

### Answer key
1. No; store customer data centrally, and associate the bill with it using a relationship in the completed model.
2. Phone numbers are identifiers; text preserves formatting and leading zeros.
3. It namespaces custom components using the chosen publisher's prefix, which helps avoid naming collisions.
4. Is the column on the proper form, and has the form/app been published? Then check app selection, permissions, and form assignment if necessary.
5. No. The row identifier is a GUID; use an appropriate uniqueness rule or alternate key for a unique business number if required.
6. It represents a currency amount in the organization’s base currency to help compare amounts across transaction currencies.

## 6. Developer interview preparation
- **Entity vs field vs record:** A table groups similar records; a column defines one attribute; a row represents one instance.
- **Solution vs publisher:** A solution organizes components for development and deployment. A publisher identifies their origin and defines the custom naming prefix.
- **Why use two tables instead of one:** Separate stable customer attributes from bill-specific attributes; link them without copying data repeatedly.
- **Save vs publish:** Save retains changes to a customizable component; publishing makes those changes available for the app user.
- **Primary Name vs Primary Key:** Primary Name is a display label; Primary Key uniquely identifies a record.

## 7. Source alignment & verification
| Recording timestamp | Observed topic |
|---|---|
| 00:00–02:00 | CRM as a prebuilt platform, business customization |
| 02:00–04:00 | Electricity billing requirements, entities and fields |
| 04:00–06:00 | Solutions and publisher creation, classic navigation |
| 06:00–10:00 | Avoid duplicated customer details; create separate tables |
| 10:00–13:00 | Customer fields, required levels, form placement |
| 13:00–17:00 | Billing fields and their data types |
| 17:00–19:37 | Base currency, naming, saving/publishing; recording cuts off |
| Not in clip | Lookup configuration, relationship behavior and further exercises |

Microsoft Learn references (checked 22 December 2026):
- [Create a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution)
- [Create and edit tables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities)
- [Dataverse column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Create and edit model-driven forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-forms)
- [Build a model-driven app](https://learn.microsoft.com/en-us/powerapps/maker/model-driven-apps/build-first-model-driven-app)
- [Classic solution-explorer terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-solution-explorer)

**Status:** Part 1 educational draft completed. Remaining source recording and ASK1001 verification pending. See project status for implementation and testing.
