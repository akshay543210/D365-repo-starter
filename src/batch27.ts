// Learner-supplied tracker rows in their original order. Missing class numbers are intentional.
interface TrackerEntry {
  id: string;
  title: string;
  classNumber?: string;
  menuTitle?: string;
  recording?: string;
  assignment?: string;
  resources: string[];
}

const singleSolution = "Make sure to do all customizations in single solution";
export const batch27: TrackerEntry[] = [
  {
    id: "class001",
    classNumber: "CLASS001",
    title: "Demo class Entity and Field Creation",
    recording:
      "Demo Class: Batch 27 Live Demo Microsoft Dynamics CRM & Power Apps Training #software #jobsarch #course #powerapps",
    assignment: "ASK1000: SSC Marks List Management",
    resources: [singleSolution, "Helper Guide"],
  },
  {
    id: "course-intro",
    title: "Course Intro, Mandatory to watch",
    recording:
      "Course Intro: Thank You & Best Of Luck #software #jobsarch #course",
    resources: ["Helper Guide"],
  },
  {
    id: "trial-crm",
    menuTitle: "Trial CRM Creation Process",
    title:
      "Trial CRM Creation Process, Go through session first do not create trial CRM parallelly, complete the session and understand the process what i explained and then start watching second time and create trial CRM, it is very important to go through complete session first otherwise you get confussion and may not get successful trial version",
    resources: ["CRM Creation Steps", "Helper Guide"],
  },
  {
    id: "crm-navigation",
    title: "How To Navigate to CRM System Open System",
    recording:
      "How to Access CRM System Navigations & Create Solutions#software #jobsarch #course",
    resources: [],
  },
  {
    id: "class002",
    classNumber: "CLASS002",
    title: "Entity Creation; Fields Creation; Lookup Fields",
    recording: "Class002 (Class002_video1679672029.mp4)",
    assignment: "ASK1001: PowerBill.xlsx",
    resources: [singleSolution, "Helper Guide"],
  },
];
