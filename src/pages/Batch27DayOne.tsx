import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { demoTopic } from "../catalog";
import { Card } from "../components/ui";

const recording = "https://www.youtube.com/watch?v=izSN-J7vtcg";

// The personal, offline edition can include the learner's existing Drive links.
const personal = import.meta.env.MODE === "personal";
const resources = [
  {
    name: "ASK1000: SSC Marks List Management",
    url: personal ? import.meta.env.VITE_CLASS001_ASSIGNMENT_URL : undefined,
  },
  {
    name: "Solutions guide",
    url: personal ? import.meta.env.VITE_CLASS001_GUIDE_URL : undefined,
  },
];

export function Batch27DayOne() {
  return (
    <section aria-label="Batch 27 course sequence" className="grid gap-4">
      <Card className="topic-card">
        <p className="section-kicker">Batch 27 · Day 1 · CLASS001</p>
        <h2>Demo class Entity and Field Creation</h2>
        <p>
          Marketing helps a business find potential customers. Sales follows up
          with people who might buy. Service helps customers after the purchase.
          CRM connects these teams through a shared customer record.
        </p>
        <div className="topic-grid grid gap-3 sm:grid-cols-2">
          <div className="topic-section">
            <h3>Class recording</h3>
            <a className="text-link" href={recording}>
              Watch from the beginning{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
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
          </div>
          <div className="topic-section">
            <h3>Practice in your solution</h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Create a table named <strong>SSC Marks List</strong>.
              </li>
              <li>
                Rename its default Name column to <strong>Student Name</strong>.
              </li>
              <li>
                Add <strong>Student Roll No</strong> as single-line text. Place
                both columns on the form.
              </li>
            </ol>
          </div>
        </div>
        <div className="topic-section mt-3">
          <h3>Assignment and reference</h3>
          <ul>
            {resources.map(({ name, url }) => (
              <li key={name}>
                {url ? (
                  <a className="text-link" href={url}>
                    {name} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  name
                )}
              </li>
            ))}
          </ul>
          {!personal && <p>Open these resources from your Batch 27 tracker.</p>}
        </div>
        <p className="mt-4">
          Source: learner-supplied Batch 27 tracker and recording notes.
        </p>
      </Card>
      <Card className="topic-card">
        <p className="section-kicker">After the demo</p>
        <h2>Course Intro, Mandatory to watch</h2>
        <p>
          The tracker lists this introduction after CLASS001. Its recording link
          is pending.
        </p>
      </Card>
      <Link className="text-link" to={`/courses?topic=${demoTopic.id}`}>
        Explore the separate RetrieveRecord sample lesson
      </Link>
    </section>
  );
}
