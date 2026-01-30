export type Difficulty = "Easy" | "Medium" | "Hard";
export type Status = "Fixed" | "Monitoring" | "Workaround" | "Not fixed";

export type Log = {
  slug: string;
  title: string;
  date: string; // ISO
  category: string; // Electrical, Mechanical, HVAC...
  system: string;   // Vehicle, Appliance, USPS, Home...
  difficulty: Difficulty;
  status: Status;

  symptom: string;
  device: string;

  minutes: number;
  cost: number;

  tools: string[];
  parts: { name: string; partNumber?: string; source?: string; cost?: number }[];

  safety: string[];
  steps: string[];

  diagnostics: {
    checks: string[];
    readings?: string[];
    ruledOut?: string[];
  };

  rootCause?: string;
  fixSummary: string;
  lessons: string[];
  projectSlugs?: string[];
};
export type Project = {
  slug: string;
  title: string;
  goal: string;
  budget: number;
  phase: "Planning" | "Buying" | "Building" | "Testing" | "Complete";
  started: string;
  description: string;
};
export type ToolItem = {
  name: string;
  category: string;
  why: string;
  wouldBuyAgain: boolean;
};
