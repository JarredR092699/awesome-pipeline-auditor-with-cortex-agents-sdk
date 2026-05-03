import "dotenv/config";
import { z } from "zod";
import type { DemoRequest, DemoResult, PlannedStep } from "./types.js";

const envSchema = z.object({
  OPENAI_API_KEY: z.string().min(1),
  OPENAI_MODEL: z.string().default("gpt-4.1"),
  DOCS_BASE_URL: z.string().url().default("https://platform.openai.com/docs"),
  MCP_SERVER_CMD: z.string().min(1),
  RECORDERLY_ENDPOINT: z.string().url(),
  RECORDERLY_API_KEY: z.string().optional()
});

const env = envSchema.parse(process.env);

async function planDemo(req: DemoRequest): Promise<PlannedStep[]> {
  // TODO: Replace with real model call.
  return [
    { id: "1", action: "open_url", url: req.docsBaseUrl, note: "Open docs home" },
    { id: "2", action: "wait_for", selector: "body", note: "Wait for docs shell" },
    { id: "3", action: "screenshot", note: "Capture initial state" }
  ];
}

async function startRecorderlySession(runId: string): Promise<void> {
  // TODO: Implement Recorderly session start.
  console.log(`[recorderly] start session for ${runId} at ${env.RECORDERLY_ENDPOINT}`);
}

async function stopRecorderlySession(runId: string): Promise<{ videoUrl?: string }> {
  // TODO: Implement Recorderly session stop/export.
  console.log(`[recorderly] stop session for ${runId}`);
  return { videoUrl: undefined };
}

async function executeStep(step: PlannedStep): Promise<void> {
  // TODO: Send step to MCP server transport.
  console.log(`[mcp] ${step.id} ${step.action}`, step);
}

export async function runDemo(request: DemoRequest): Promise<DemoResult> {
  const runId = `run_${Date.now()}`;
  const steps = await planDemo(request);

  await startRecorderlySession(runId);
  try {
    for (const step of steps) {
      await executeStep(step);
    }
  } finally {
    const { videoUrl } = await stopRecorderlySession(runId);
    return {
      runId,
      videoUrl,
      stepsExecuted: steps.length,
      summary: `Executed ${steps.length} planned steps for prompt: ${request.prompt}`
    };
  }
}

async function main() {
  const prompt = process.argv.slice(2).join(" ").trim() || "Show how to use Codex docs for setup";
  const result = await runDemo({ prompt, docsBaseUrl: env.DOCS_BASE_URL });
  console.log(JSON.stringify(result, null, 2));
}

void main();
