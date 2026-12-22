import { useState } from "react";
import {
  fieldTypes,
  interview,
  quiz,
  sampleRecords,
  tables,
  validateRecord,
  type FieldType,
} from "../class002";
import { Card } from "../components/ui";

const inputStyle = {
  width: "100%",
  minHeight: 44,
  background: "var(--surface)",
  color: "var(--text)",
  border: "1px solid var(--line)",
  borderRadius: 8,
  padding: "8px",
};
const buttonStyle = { ...inputStyle, width: "auto", cursor: "pointer" };
const sources = [
  [
    "Create a solution",
    "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution",
  ],
  [
    "Create and edit tables",
    "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities",
  ],
  [
    "Dataverse column types",
    "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields",
  ],
  [
    "Model-driven forms",
    "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-forms",
  ],
  [
    "Model-driven apps",
    "https://learn.microsoft.com/en-us/powerapps/maker/model-driven-apps/build-first-model-driven-app",
  ],
];
function BillingLab({ tableIndex }: { tableIndex: number }) {
  const table = tables[tableIndex];
  const [schema, setSchema] = useState(
    table.fields.map((f) => ({
      ...f,
      type: "Text" as FieldType,
      required: false,
    })),
  );
  const [saved, setSaved] = useState(false);
  const [placed, setPlaced] = useState<string[]>([]);
  const [published, setPublished] = useState(false);
  const [values, setValues] = useState<string[]>(table.fields.map(() => ""));
  const [errors, setErrors] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const correct = schema.every(
    (f, i) =>
      f.type === table.fields[i].type &&
      f.required === table.fields[i].required,
  );
  const change = (index: number, patch: Partial<(typeof schema)[number]>) => {
    setSchema((s) => s.map((f, i) => (i === index ? { ...f, ...patch } : f)));
    setSaved(false);
    setPublished(false);
    setPlaced([]);
    setErrors([]);
    setRows([]);
  };
  return (
    <div className="grid gap-4">
      <div className="topic-section">
        <h3>1 · Configure columns</h3>
        <p>
          Match the suggested schema, then save. This uses fictional records
          only.
        </p>
        {schema.map((f, i) => (
          <div key={f.name} className="grid gap-2 py-3 sm:grid-cols-2">
            <label>
              {f.name}
              <select
                style={inputStyle}
                aria-label={f.name + " type"}
                value={f.type}
                onChange={(e) =>
                  change(i, { type: e.target.value as FieldType })
                }
              >
                {fieldTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="self-end">
              <input
                type="checkbox"
                checked={f.required}
                onChange={(e) => change(i, { required: e.target.checked })}
              />{" "}
              Required in exercise
            </label>
          </div>
        ))}
        <button
          style={buttonStyle}
          onClick={() => {
            setSchema(table.fields.map((f) => ({ ...f })));
            setSaved(false);
            setPublished(false);
            setPlaced([]);
            setErrors([]);
            setRows([]);
          }}
        >
          Load suggested schema
        </button>{" "}
        <button style={buttonStyle} onClick={() => setSaved(true)}>
          Save schema
        </button>
        <p role="status">
          {saved
            ? correct
              ? "Schema matches the exercise."
              : "Schema saved, but review the types and required settings."
            : "Schema changes not saved."}
        </p>
      </div>
      <div className="topic-section">
        <h3>2 · Design and publish form</h3>
        <p>
          Include every column on the main form. Saving the schema alone does
          not publish the form.
        </p>
        {schema.map((f) => (
          <label key={f.name} className="block py-1">
            <input
              type="checkbox"
              disabled={!saved || published}
              checked={placed.includes(f.name)}
              onChange={(e) =>
                setPlaced((p) =>
                  e.target.checked
                    ? [...p, f.name]
                    : p.filter((x) => x !== f.name),
                )
              }
            />{" "}
            {f.name}
          </label>
        ))}
        <button
          style={buttonStyle}
          disabled={!saved || published}
          onClick={() => setPlaced(schema.map((f) => f.name))}
        >
          Add all to form
        </button>{" "}
        <button
          style={buttonStyle}
          disabled={
            !saved || !correct || placed.length !== schema.length || published
          }
          onClick={() => setPublished(true)}
        >
          Publish form
        </button>
        <p role="status">
          {published
            ? "Form published in this simulation."
            : "Draft form — not published."}
        </p>
      </div>
      {published && (
        <div className="topic-section">
          <h3>3 · Test the published form</h3>
          <p>
            Enter the total manually. Customer and bill rows are independent;
            lookup is pending.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {schema.map((f, i) => (
              <label key={f.name}>
                {f.name}
                {f.required ? " *" : ""}
                {f.type === "Choice" ? (
                  <select
                    style={inputStyle}
                    value={values[i]}
                    onChange={(e) =>
                      setValues((v) =>
                        v.map((x, j) => (i === j ? e.target.value : x)),
                      )
                    }
                  >
                    <option value="">Select</option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                  </select>
                ) : (
                  <input
                    style={inputStyle}
                    value={values[i]}
                    type={f.type === "Date only" ? "date" : "text"}
                    inputMode={
                      f.type === "Whole number"
                        ? "numeric"
                        : f.type === "Currency"
                          ? "decimal"
                          : undefined
                    }
                    onChange={(e) =>
                      setValues((v) =>
                        v.map((x, j) => (i === j ? e.target.value : x)),
                      )
                    }
                  />
                )}
                {errors[i] && <span role="alert">{errors[i]}</span>}
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {sampleRecords[tableIndex].map((v, i) => (
              <button
                key={i}
                style={buttonStyle}
                onClick={() => {
                  setValues([...v]);
                  setErrors([]);
                }}
              >
                Load sample {i + 1}
              </button>
            ))}
            <button
              style={buttonStyle}
              onClick={() => {
                const next = validateRecord(schema, values);
                setErrors(next);
                if (!next.some(Boolean)) {
                  setRows((r) => [...r, values.map((v) => v.trim())]);
                  setValues(schema.map(() => ""));
                }
              }}
            >
              Save example record
            </button>
          </div>
          <p aria-live="polite">
            {rows.length} sample records saved (session only).
          </p>
          {rows.map((row, i) => (
            <details key={i}>
              <summary>{row[0]}</summary>
              <dl>
                {schema.map((f, j) => (
                  <div key={j}>
                    <dt>{f.name}</dt>
                    <dd>{row[j] || "—"}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
export function Class002({
  panel,
}: {
  panel?: "Understand" | "Practice" | "Interview" | "Sources";
}) {
  const [table, setTable] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  return (
    <section aria-label="Class 002 Part 1" className="grid gap-4">
      {(!panel || panel === "Understand") && (
        <Card className="topic-card">
          <p className="section-kicker">CLASS002 · PART 1 · 19:37 reviewed</p>
          <h2>Build an electricity billing system</h2>
          <p>
            Original lesson and practice examples. Lookup relationship
            demonstration and ASK1001 workbook verification are pending. This is
            not the complete class.
          </p>
          <h3 className="mt-4">Why two tables?</h3>
          <p>
            Customers have stable contact details, while each billing period has
            its own dates and amount. Store details once, then add a lookup in
            the next part.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 mt-3">
            {tables.map((t) => (
              <div className="topic-section" key={t.title}>
                <h3>{t.title}</h3>
                <p>Primary name: {t.fields[0].name}</p>
                <ul>
                  {t.fields.slice(1).map((f) => (
                    <li key={f.name}>
                      {f.name} · {f.type}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-3">
            One customer → many bills (planned relationship, not yet
            implemented).
          </p>
          <div className="grid gap-3 sm:grid-cols-2 mt-4">
            {[
              [
                "Solution",
                "Groups the custom components for development and deployment.",
              ],
              [
                "Publisher",
                "Identifies the origin and naming prefix (e.g. aks).",
              ],
              [
                "Table, column, row",
                "Collection, attribute definition, individual record.",
              ],
              ["Main form", "A record layout that users interact with."],
              ["Primary name", "Readable label, not the unique GUID key."],
              ["Currency", "The system manages the base-currency equivalent."],
            ].map(([title, body]) => (
              <div className="topic-section" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-4">Practical steps in Power Apps</h3>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Open your development environment and unmanaged solution.</li>
            <li>Create both tables, configure primary names and columns.</li>
            <li>Open each main form and arrange the required fields.</li>
            <li>
              Save and publish customizations, then add table pages to a
              model-driven app and publish.
            </li>
            <li>
              Test fictional rows with required fields, text IDs and
              non-negative billing values.
            </li>
          </ol>
        </Card>
      )}
      {(!panel || panel === "Practice") && (
        <Card className="topic-card">
          <h2>Interactive schema and form lab</h2>
          <p>
            Browser-only training simulator, not live Dataverse. Switch tables
            to restart the selected lab.
          </p>
          <label>
            Practice table
            <select
              style={inputStyle}
              value={table}
              onChange={(e) => setTable(Number(e.target.value))}
            >
              {tables.map((t, i) => (
                <option key={i} value={i}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
          <BillingLab key={table} tableIndex={table} />
        </Card>
      )}
      {(!panel || panel === "Practice") && (
        <Card className="topic-card">
          <h2>Knowledge check</h2>
          {quiz.map((q, i) => (
            <fieldset className="topic-section mt-3" key={q.q}>
              <legend>
                {i + 1}. {q.q}
              </legend>
              {q.options.map((option, j) => (
                <label className="block py-1" key={option}>
                  <input
                    type="radio"
                    name={"question-" + i}
                    checked={answers[i] === j}
                    onChange={() => {
                      setAnswers((a) => ({ ...a, [i]: j }));
                      setChecked(false);
                    }}
                  />{" "}
                  {option}
                </label>
              ))}
              {checked && (
                <p>
                  {answers[i] === q.answer ? "Correct. " : "Review: "}
                  {q.why}
                </p>
              )}
            </fieldset>
          ))}
          <button
            style={buttonStyle}
            className="mt-3"
            disabled={Object.keys(answers).length !== quiz.length}
            onClick={() => setChecked(true)}
          >
            Check answers
          </button>
          {checked && (
            <p role="status">
              Score: {quiz.filter((q, i) => answers[i] === q.answer).length} /{" "}
              {quiz.length}
            </p>
          )}
        </Card>
      )}
      {(!panel || panel === "Interview") && (
        <Card className="topic-card">
          <h2>Interview preparation</h2>
          {interview.map(([q, a]) => (
            <details key={q} className="topic-section mt-3">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </Card>
      )}
      {(!panel || panel === "Sources") && (
        <Card className="topic-card">
          <h2>Official references and lesson status</h2>
          <ul>
            {sources.map(([label, url]) => (
              <li key={url}>
                <a className="text-link" href={url}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            Reviewed topics: 00:00–06:00 CRM, business requirement, solutions;
            06:00–13:00 table design and customer columns; 13:00–19:37 bill
            columns, currency, saving/publishing. Lookup lab pending. The
            original recording and workbook are not included in this public
            project.
          </p>
        </Card>
      )}
    </section>
  );
}
