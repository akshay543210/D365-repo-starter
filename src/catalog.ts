import {
  LayoutGrid,
  BookOpen,
  Boxes,
  Code2,
  Braces,
  MessagesSquare,
  Sparkles,
  Database,
  BriefcaseBusiness,
  Bookmark,
  Workflow,
  Network,
} from "lucide-react";

export const modules = [
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: LayoutGrid,
    category: "Overview",
    description:
      "Pick up where you left off and see how your skills are progressing.",
  },
  {
    path: "/courses",
    name: "Courses",
    icon: BookOpen,
    category: "Learn",
    description:
      "Follow lessons with recordings, notes, assignments, and references in one place.",
  },
  {
    path: "/visual-lab",
    name: "Visual Learning Lab",
    icon: Boxes,
    category: "Learn",
    description:
      "Explore how forms, lookups, relationships, and API calls work together.",
  },
  {
    path: "/js-studio",
    name: "JavaScript Studio",
    icon: Code2,
    category: "Practice",
    description:
      "A workspace for writing and debugging Dynamics 365 JavaScript.",
  },
  {
    path: "/js-path",
    name: "JavaScript Zero to Hero",
    icon: Braces,
    category: "Learn",
    description:
      "Build from JavaScript fundamentals toward client scripting for Dynamics 365.",
  },
  {
    path: "/interview",
    name: "Interview Arena",
    icon: MessagesSquare,
    category: "Prepare",
    description:
      "Rehearse technical answers and revisit the topics behind each question.",
  },
  {
    path: "/ai-tutor",
    name: "AI Tutor",
    icon: Sparkles,
    category: "Learn",
    description:
      "A future workspace for questions grounded in authorized course material and official documentation.",
  },
  {
    path: "/crm-playground",
    name: "Virtual CRM Playground",
    icon: Database,
    category: "Practice",
    description:
      "A foundation for experimenting with simulated forms and records.",
  },
  {
    path: "/career",
    name: "Career Hub",
    icon: BriefcaseBusiness,
    category: "Prepare",
    description:
      "Connect the skills you practice to portfolio projects and developer roles.",
  },
  {
    path: "/vault",
    name: "Knowledge Vault",
    icon: Bookmark,
    category: "Prepare",
    description:
      "Keep notes, references, snippets, and troubleshooting resources close at hand.",
  },
] as const;

export const technologies = [
  {
    name: "CRM",
    icon: Boxes,
    color: "#73a9ff",
    description:
      "Understand model-driven apps, forms, and the records behind them.",
    path: "/crm-playground",
    angle: 1.0,
    inclination: 0.35,
  },
  {
    name: "JavaScript",
    icon: Braces,
    color: "#ffc776",
    description: "Write client-side logic for Dynamics 365 forms.",
    path: "/js-studio",
    angle: 0.1,
    inclination: 0.2,
  },
  {
    name: "Dataverse",
    icon: Database,
    color: "#5ce2bc",
    description:
      "Explore tables, lookups, and relationships in the data layer.",
    path: "/visual-lab",
    angle: 3.15,
    inclination: 0.36,
  },
  {
    name: "Web API",
    icon: Workflow,
    color: "#65dbfb",
    description: "See how apps retrieve and work with records.",
    path: "/courses",
    angle: 2.25,
    inclination: -0.48,
  },
  {
    name: "AI Tutor",
    icon: Sparkles,
    color: "#bb9bff",
    description:
      "Explore the workspace for future source-grounded learning assistance.",
    path: "/ai-tutor",
    angle: 4.6,
    inclination: -0.48,
  },
  {
    name: "Power Platform",
    icon: Network,
    color: "#a3a9ff",
    description: "Explore the course workspace for the broader Power Platform.",
    path: "/courses",
    angle: 5.76,
    inclination: 0.46,
  },
] as const;

export const demoTopic = {
  id: "retrieve-record",
  title: "RetrieveRecord",
  area: "Dataverse Web API",
  description:
    "Trace a library lookup from a form to a Dataverse record and back.",
  sections: [
    { name: "Watch", detail: "Class recording awaits an authorized source." },
    { name: "Understand", detail: "Class notes await an authorized source." },
    {
      name: "Visualize",
      detail: "Explore the Visual Learning Lab foundation.",
      path: "/visual-lab",
    },
    {
      name: "Practice",
      detail: "Explore the JavaScript Studio foundation.",
      path: "/js-studio",
    },
    { name: "Build", detail: "An authorized assignment has yet to be linked." },
    {
      name: "Interview",
      detail: "Explore the Interview Arena foundation.",
      path: "/interview",
    },
  ],
} as const;

const demoSkills = [
  { name: "CRM fundamentals", completed: 6, total: 8 },
  { name: "Dataverse", completed: 3, total: 5 },
  { name: "JavaScript", completed: 2, total: 5 },
];

export function completionPercent(completed: number, total: number) {
  return total > 0
    ? Math.round((Math.min(Math.max(completed, 0), total) / total) * 100)
    : 0;
}

export const demoProgress = {
  skills: demoSkills,
  completed: demoSkills.reduce((sum, skill) => sum + skill.completed, 0),
  total: demoSkills.reduce((sum, skill) => sum + skill.total, 0),
  minutes: 95,
  streakDays: 3,
};
