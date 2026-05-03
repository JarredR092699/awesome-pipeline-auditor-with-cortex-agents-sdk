export type DemoRequest = {
  prompt: string;
  docsBaseUrl: string;
};

export type PlannedStep = {
  id: string;
  action: "open_url" | "click" | "type" | "wait_for" | "screenshot";
  selector?: string;
  value?: string;
  url?: string;
  note?: string;
};

export type DemoResult = {
  runId: string;
  videoUrl?: string;
  stepsExecuted: number;
  summary: string;
};
