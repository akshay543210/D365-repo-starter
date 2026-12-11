import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Clock3,
  Flame,
  Menu,
  Search,
  X,
  ChevronRight,
  CircleHelp,
  Compass,
  CheckCircle2,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  completionPercent,
  demoProgress,
  demoTopic,
  modules,
} from "../catalog";
import {
  ActionLink,
  Brand,
  Card,
  DemoLabel,
  ThemeButton,
} from "../components/ui";
import { Batch27Courses } from "./Batch27Courses";
import type { ThemeControl } from "./Landing";

function Navigation({ close }: { close?: () => void }) {
  return (
    <nav className="workspace-navigation" aria-label="Workspace modules">
      {["Overview", "Learn", "Practice", "Prepare"].map((group) => (
        <div className="navigation-group" key={group}>
          <p>{group}</p>
          {modules
            .filter((module) => module.category === group)
            .map(({ name, path, icon: Icon }) => (
              <NavLink to={path} key={path} onClick={close}>
                <Icon size={17} aria-hidden="true" />
                {name}
              </NavLink>
            ))}
        </div>
      ))}
    </nav>
  );
}

function ModuleSearch({
  dialog,
}: {
  dialog: React.RefObject<HTMLDialogElement | null>;
}) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const focusInput = () => {
      if (element.open) input.current?.focus();
    };
    element.addEventListener("toggle", focusInput);
    return () => element.removeEventListener("toggle", focusInput);
  }, [dialog]);
  const matches = modules.filter(({ name, description }) =>
    `${name} ${description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <dialog
      ref={dialog}
      className="search-dialog"
      aria-labelledby="search-title"
      onClose={() => setQuery("")}
    >
      <div className="dialog-title">
        <h2 id="search-title">Find a module</h2>
        <button
          className="icon-button"
          onClick={() => dialog.current?.close()}
          aria-label="Close search"
        >
          <X size={20} />
        </button>
      </div>
      <label className="search-field">
        <Search size={19} aria-hidden="true" />
        <input
          ref={input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search modules"
          aria-label="Search modules"
        />
      </label>
      <div className="search-results">
        {matches.map(({ name, path, icon: Icon }) => (
          <Link key={path} to={path} onClick={() => dialog.current?.close()}>
            <Icon size={18} aria-hidden="true" />
            {name}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ))}
        {!matches.length && <p role="status">No modules match your search.</p>}
      </div>
    </dialog>
  );
}

export function Workspace({ theme }: { theme: ThemeControl }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const searchTrigger = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const module =
    modules.find(
      ({ path }) => path === pathname.replace(/\/+$/, "").toLowerCase(),
    ) ?? modules[0];
  const isDashboard = module.path === "/dashboard";

  useEffect(() => {
    document.title = `${module.name} · Dynamics 365 Verse`;
    return () => {
      document.title = "Dynamics 365 Verse";
    };
  }, [module.name]);

  useEffect(() => {
    const openSearch = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        drawer.current?.close();
        searchTrigger.current?.focus();
        search.current?.showModal();
      }
    };
    window.addEventListener("keydown", openSearch);
    return () => window.removeEventListener("keydown", openSearch);
  }, []);

  return (
    <div className="workspace">
      <aside className="workspace-sidebar">
        <Brand />
        <Navigation />
        <Link className="return-home" to="/">
          <Compass size={17} aria-hidden="true" /> Explore the Verse
        </Link>
      </aside>
      <dialog
        ref={drawer}
        className="navigation-drawer"
        aria-label="Workspace navigation"
      >
        <div className="dialog-title">
          <Brand />
          <button
            className="icon-button"
            onClick={() => drawer.current?.close()}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>
        <Navigation close={() => drawer.current?.close()} />
        <Link className="return-home" to="/">
          <Compass size={17} aria-hidden="true" /> Explore the Verse
        </Link>
      </dialog>
      <ModuleSearch dialog={search} />
      <div className="workspace-body">
        <header className="workspace-header">
          <button
            className="icon-button mobile-menu"
            onClick={() => drawer.current?.showModal()}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>
          <div className="breadcrumbs">
            <Link to="/dashboard">Workspace</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{module.name}</span>
          </div>
          <div className="header-actions">
            <button
              ref={searchTrigger}
              className="search-trigger"
              onClick={() => search.current?.showModal()}
              aria-label="Find a module"
              aria-keyshortcuts="Control+k Meta+k"
            >
              <Search size={17} aria-hidden="true" />
              <span>Find a module</span>
              <kbd>Ctrl K</kbd>
            </button>
            <ThemeButton {...theme} />
          </div>
        </header>
        <main className="workspace-main" id="main-content" tabIndex={-1}>
          {isDashboard ? <Dashboard /> : <ModulePage module={module} />}
        </main>
      </div>
    </div>
  );
}

function Dashboard() {
  const stats = [
    {
      label: "Topics completed",
      value: `${demoProgress.completed} / ${demoProgress.total}`,
      icon: BookOpenCheck,
      tone: "blue",
    },
    {
      label: "Study time",
      value: `${demoProgress.minutes} min`,
      icon: Clock3,
      tone: "mint",
    },
    {
      label: "Study streak",
      value: `${demoProgress.streakDays} days`,
      icon: Flame,
      tone: "amber",
    },
  ];

  return (
    <>
      <div className="workspace-heading">
        <div>
          <h1>Your developer journey</h1>
          <p>Review your learning path and choose what to work on next.</p>
        </div>
        <DemoLabel />
      </div>
      <div className="dashboard-metrics grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <Card key={label} className="stat-card">
            <span className={`feature-icon tone-${tone}`}>
              <Icon size={21} aria-hidden="true" />
            </span>
            <div>
              <p>{label}</p>
              <strong>{value}</strong>
            </div>
          </Card>
        ))}
      </div>
      <div className="dashboard-grid">
        <Card className="resume-card">
          <span className="feature-icon">
            <Compass size={22} aria-hidden="true" />
          </span>
          <p className="section-kicker">Continue learning</p>
          <h2>{demoTopic.title}</h2>
          <p>{demoTopic.description}</p>
          <ActionLink to={`/courses?topic=${demoTopic.id}`}>
            Open sample lesson
          </ActionLink>
        </Card>
        <Card className="skill-card">
          <h2>Skill progress</h2>
          {demoProgress.skills.map(({ name, completed, total }) => {
            const percent = completionPercent(completed, total);
            return (
              <div className="skill-item" key={name}>
                <div>
                  <label htmlFor={`skill-${name.replaceAll(" ", "-")}`}>
                    {name}
                  </label>
                  <span>{percent}%</span>
                </div>
                <progress
                  id={`skill-${name.replaceAll(" ", "-")}`}
                  value={percent}
                  max={100}
                >
                  {percent}%
                </progress>
              </div>
            );
          })}
        </Card>
      </div>
      <section
        className="dashboard-shortcuts"
        aria-labelledby="shortcuts-title"
      >
        <h2 id="shortcuts-title">Practice and review</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules
            .filter(({ path }) =>
              ["/visual-lab", "/js-studio", "/interview"].includes(path),
            )
            .map(({ path, name, icon: Icon }) => (
              <Link
                className="card shortcut"
                to={`${path}?topic=${demoTopic.id}`}
                key={path}
              >
                <Icon size={20} aria-hidden="true" />
                {name}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}

const moduleStates: Record<string, { title: string; detail: string }> = {
  "/visual-lab": {
    title: "Lookup → GUID → record",
    detail:
      "The first walkthrough will connect the library lookup, record ID, API response, and form update. The interactive simulation is pending.",
  },
  "/js-studio": {
    title: "JavaScript practice workspace",
    detail:
      "Editing, file management, and isolated execution are planned for the first practical lesson.",
  },
  "/js-path": {
    title: "From fundamentals to client scripting",
    detail:
      "The proposed sequence starts with JavaScript values and functions, then moves into asynchronous code and Dynamics 365 form events.",
  },
  "/interview": {
    title: "Dataverse Web API practice",
    detail:
      "RetrieveRecord is the first planned interview topic. Source-linked questions and answers are pending.",
  },
  "/ai-tutor": {
    title: "Source-grounded help",
    detail:
      "The tutor will need authorized sources and a configured provider before it can answer questions.",
  },
  "/crm-playground": {
    title: "Student and library records",
    detail:
      "Synthetic records and a simulated form are planned for the first lookup exercise.",
  },
  "/career": {
    title: "Portfolio practice",
    detail:
      "A future portfolio entry can connect a working Dataverse demo to the skills it demonstrates.",
  },
  "/vault": {
    title: "Topic references",
    detail:
      "Saved notes, snippets, and source links will appear here when the vault is connected.",
  },
};

function ModulePage({ module }: { module: (typeof modules)[number] }) {
  const { search } = useLocation();
  const hasTopic = new URLSearchParams(search).get("topic") === demoTopic.id;
  const showTracker = module.path === "/courses" && !hasTopic;
  const Icon = module.icon;
  const state = moduleStates[module.path];
  return (
    <>
      <div className="workspace-heading">
        <div>
          <span className="feature-icon">
            <Icon size={22} aria-hidden="true" />
          </span>
          <h1>{module.name}</h1>
          <p>{module.description}</p>
        </div>
        {!showTracker && <DemoLabel />}
      </div>
      {showTracker ? (
        <Batch27Courses />
      ) : module.path === "/courses" ? (
        <Card className="topic-card">
          <p className="section-kicker">Demo lesson · {demoTopic.area}</p>
          <h2>{demoTopic.title}</h2>
          <p>{demoTopic.description}</p>
          <div className="topic-grid grid gap-3 sm:grid-cols-2">
            {demoTopic.sections.map((section) => (
              <div className="topic-section" key={section.name}>
                <h3>{section.name}</h3>
                <p>{section.detail}</p>
                {"path" in section && (
                  <Link
                    className="text-link"
                    to={`${section.path}?topic=${demoTopic.id}`}
                  >
                    Open {section.name.toLowerCase()} workspace{" "}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <Card className="topic-card">
          <p className="section-kicker">
            {hasTopic
              ? `Demo lesson · ${demoTopic.title}`
              : "Module foundation"}
          </p>
          <h2>{state.title}</h2>
          <p>{state.detail}</p>
          <div className="module-next">
            <CircleHelp size={19} aria-hidden="true" />
            <Link className="text-link" to={`/courses?topic=${demoTopic.id}`}>
              {hasTopic ? "Return to RetrieveRecord" : "See the sample lesson"}{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Card>
      )}
      {!showTracker && (
        <p className="workspace-note">
          <CheckCircle2 size={16} aria-hidden="true" /> Sample workspace.
          Progress and content are illustrative.
        </p>
      )}
    </>
  );
}
