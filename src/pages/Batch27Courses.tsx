import { Link, useSearchParams } from "react-router-dom";
import { batch27 } from "../batch27";
import { demoTopic } from "../catalog";
import { Card } from "../components/ui";
import { Class002 } from "./Class002";

const recording = "https://www.youtube.com/watch?v=izSN-J7vtcg";
const personal = import.meta.env.MODE === "personal";

export function Batch27Courses() {
  const [params, setParams] = useSearchParams();
  const entry =
    batch27.find(({ id }) => id === params.get("lesson")) ?? batch27[0];
  const index = batch27.indexOf(entry);
  const first = index === 0;
  const assignmentUrl =
    first && personal && import.meta.env.VITE_CLASS001_ASSIGNMENT_URL;
  const solutionsUrl =
    first && personal && import.meta.env.VITE_CLASS001_GUIDE_URL;
  return (
    <section aria-label="Batch 27 course sequence" className="grid gap-4">
      <label className="grid gap-2">
        Batch 27 course order
        <select
          style={{
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--line)",
            borderRadius: 8,
            minHeight: 44,
            width: "100%",
            paddingInline: 10,
          }}
          value={entry.id}
          onChange={(event) => setParams({ lesson: event.target.value })}
        >
          {batch27.map((item) => (
            <option key={item.id} value={item.id}>
              {item.classNumber && item.classNumber + " · "}
              {item.menuTitle ?? item.title}
            </option>
          ))}
        </select>
      </label>
      <Card className="topic-card">
        <p className="section-kicker">
          {first ? "Day 1 · " : ""}
          {entry.classNumber ?? "Unnumbered tracker entry"} · {index + 1} of{" "}
          {batch27.length}
        </p>
        <h2>{entry.title}</h2>
        {first && (
          <p>
            Marketing helps a business find potential customers. Sales follows
            up with people who might buy. Service helps customers after the
            purchase. CRM connects these teams through a shared customer record.
          </p>
        )}
        <div className="topic-grid grid gap-3 sm:grid-cols-2">
          <div className="topic-section">
            <h3>Class recording</h3>
            {first ? (
              <>
                <a className="text-link" href={recording}>
                  {entry.recording}
                </a>
                <ul>
                  <li>
                    <a className="text-link" href={recording + "&t=75s"}>
                      1:15 · What is CRM?
                    </a>
                  </li>
                  <li>
                    <a className="text-link" href={recording + "&t=313s"}>
                      5:13 · How the three teams connect
                    </a>
                  </li>
                </ul>
              </>
            ) : (
              <>
                <p>{entry.recording ?? "No recording listed."}</p>
                {entry.recording && <p>Recording link pending.</p>}
              </>
            )}
          </div>
          {first && (
            <div className="topic-section">
              <h3>Practice in your solution</h3>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  Create a table named <strong>SSC Marks List</strong>.
                </li>
                <li>
                  Rename its default Name column to{" "}
                  <strong>Student Name</strong>.
                </li>
                <li>
                  Add <strong>Student Roll No</strong> as single-line text.
                  Place both columns on the form.
                </li>
              </ol>
            </div>
          )}
          <div className="topic-section">
            <h3>Assignment</h3>
            {assignmentUrl ? (
              <a className="text-link" href={assignmentUrl}>
                {entry.assignment}
              </a>
            ) : (
              <p>{entry.assignment ?? "No assignment listed."}</p>
            )}
          </div>
          <div className="topic-section">
            <h3>Resources</h3>
            {entry.resources.length ? (
              <ul>
                {entry.resources.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            ) : (
              <p>No resources listed.</p>
            )}
            {first &&
              (solutionsUrl ? (
                <a className="text-link" href={solutionsUrl}>
                  Solutions guide
                </a>
              ) : (
                <p>Solutions guide (Day 1 notes)</p>
              ))}
          </div>
        </div>
        <p className="mt-4">
          Source: learner-supplied tracker.{" "}
          {entry.id === "class002"
            ? "Original Part 1 study material follows."
            : "No interview questions are linked to this row."}
        </p>
        <nav
          aria-label="Move between tracker entries"
          className="mt-4 flex flex-wrap justify-between gap-4"
        >
          {index > 0 && (
            <Link className="text-link" to={`?lesson=${batch27[index - 1].id}`}>
              ← Previous entry
            </Link>
          )}
          {index + 1 < batch27.length && (
            <Link className="text-link" to={`?lesson=${batch27[index + 1].id}`}>
              Next entry →
            </Link>
          )}
        </nav>
      </Card>
      {entry.id === "class002" && <Class002 />}
      <Link className="text-link" to={`/courses?topic=${demoTopic.id}`}>
        Explore the separate RetrieveRecord sample lesson
      </Link>
    </section>
  );
}
