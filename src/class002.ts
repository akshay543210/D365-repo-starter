export type FieldType =
  | "Text"
  | "Phone text"
  | "Email text"
  | "Multiline text"
  | "Date only"
  | "Whole number"
  | "Currency"
  | "Choice";
interface Field {
  name: string;
  type: FieldType;
  required: boolean;
}
export const fieldTypes: FieldType[] = [
  "Text",
  "Phone text",
  "Email text",
  "Multiline text",
  "Date only",
  "Whole number",
  "Currency",
  "Choice",
];
export const tables: { title: string; fields: Field[] }[] = [
  {
    title: "Customer Information",
    fields: [
      { name: "Customer Name", type: "Text", required: true },
      { name: "Customer Service Number", type: "Text", required: true },
      { name: "Customer Phone Number", type: "Phone text", required: true },
      { name: "Customer Email", type: "Email text", required: false },
      { name: "Customer Address", type: "Multiline text", required: true },
    ],
  },
  {
    title: "Power Bill",
    fields: [
      { name: "Bill Reference Number", type: "Text", required: true },
      { name: "Bill Start Date", type: "Date only", required: true },
      { name: "Bill End Date", type: "Date only", required: true },
      { name: "Bill Due Date", type: "Date only", required: true },
      { name: "Consumed Units", type: "Whole number", required: true },
      { name: "Cost per Unit", type: "Currency", required: true },
      { name: "Total Bill Amount", type: "Currency", required: true },
      { name: "Payment Status", type: "Choice", required: true },
    ],
  },
];
export const sampleRecords: string[][][] = [
  [
    [
      "Anika Rao",
      "000721",
      "9000000001",
      "anika@example.invalid",
      "12 Test Lane",
    ],
    ["Dev Kumar", "000722", "9000000002", "", "15 Test Lane"],
  ],
  [
    [
      "PB-001",
      "2026-11-01",
      "2026-11-30",
      "2026-12-15",
      "120",
      "6.50",
      "780.00",
      "Paid",
    ],
    [
      "PB-002",
      "2026-12-01",
      "2026-12-31",
      "2027-01-15",
      "100",
      "6.50",
      "650.00",
      "Unpaid",
    ],
  ],
];
export function validateRecord(fields: Field[], values: string[]) {
  return fields.map((f, i) => {
    const v = (values[i] ?? "").trim();
    if (!v) return f.required ? "Required" : "";
    if (
      f.type === "Whole number" &&
      (!/^\d+$/.test(v) || !Number.isSafeInteger(Number(v)))
    )
      return "Enter a non-negative whole number";
    if (
      f.type === "Currency" &&
      (!/^\d+(\.\d{1,2})?$/.test(v) || !Number.isFinite(Number(v)))
    )
      return "Enter a non-negative currency amount (up to 2 decimals)";
    if (f.type === "Choice" && !["Paid", "Unpaid"].includes(v))
      return "Select Paid or Unpaid";
    if (f.type === "Email text" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      return "Enter an email address";
    if (
      f.type === "Date only" &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(v) ||
        !Number.isFinite(Date.parse(v)) ||
        new Date(v).toISOString().slice(0, 10) !== v)
    )
      return "Enter a valid date";
    return "";
  });
}
export const quiz = [
  {
    q: "A customer receives 12 bills. Where should the address live?",
    options: [
      "Copy it into every bill",
      "Store it on the customer table",
      "Use the primary key as an address",
    ],
    answer: 1,
    why: "A customer table stores stable attributes; a relationship will connect bills later.",
  },
  {
    q: "Which type preserves service number 000721?",
    options: ["Whole number", "Currency", "Text"],
    answer: 2,
    why: "Identifiers are not quantities; text preserves leading zeroes.",
  },
  {
    q: "What does the publisher prefix do?",
    options: [
      "Names custom components consistently",
      "Stores a customer ID",
      "Calculates tax",
    ],
    answer: 0,
    why: "It identifies the customization namespace.",
  },
  {
    q: "A new column doesn't appear in the app. First check?",
    options: [
      "Delete all rows",
      "Form placement and publishing",
      "Add another publisher",
    ],
    answer: 1,
    why: "Verify the column is on the correct form and that the form/app is published.",
  },
  {
    q: "Does Primary Name make names unique?",
    options: ["Yes, always", "Only when published", "No; the row ID is a GUID"],
    answer: 2,
    why: "Primary Name is a readable label; uniqueness requires a separate rule or key.",
  },
  {
    q: "Why is there a base-currency companion?",
    options: [
      "To compare converted values in the organization’s currency",
      "To store a second customer",
      "To calculate the bill automatically",
    ],
    answer: 0,
    why: "The system manages the base-currency equivalent.",
  },
];
export const interview = [
  [
    "Entity vs field vs record?",
    "Table = collection of similar records; column = one attribute; row = one instance.",
  ],
  [
    "Solution vs publisher?",
    "Solution groups components for development and deployment. Publisher identifies their origin and prefix.",
  ],
  [
    "Why separate Customer and Power Bill?",
    "Customer details change independently of bills. A relationship will associate them without copying customer data.",
  ],
  [
    "Save vs publish?",
    "Saving retains component edits; publishing makes saved customizations available to app users.",
  ],
  [
    "Primary Name vs Primary Key?",
    "Primary Name is a display label. Primary Key uniquely identifies a record (GUID).",
  ],
];
