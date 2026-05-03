# reel

`reel` is a prompt-to-demo generator: you type a task (e.g., "show how to set up Codex docs usage"), and an agent:

1. Searches/reads target documentation,
2. Plans a deterministic browser walkthrough,
3. Executes the walkthrough through a browser-control MCP server,
4. Triggers Recorderly to capture the run,
5. Returns a video artifact + execution summary.

## Architecture

- **Orchestrator (Node/TypeScript)**
  - Accepts user prompt.
  - Calls an LLM for plan generation and step validation.
  - Coordinates browser actions via MCP tools.
  - Emits run events for Recorderly capture markers.

- **Browser MCP Server**
  - Exposes navigation + interaction primitives:
    - `open_url`
    - `click`
    - `type`
    - `wait_for`
    - `screenshot`
  - Can be implemented with Playwright/Puppeteer under MCP.

- **Recorderly Adapter**
  - Thin wrapper to:
    - start recording
    - stop recording
    - export/share artifact
  - Replace with actual Recorderly API/CLI commands once available.

- **Knowledge Target (Codex/OpenAI docs)**
  - Documentation URLs are fed into the planner.
  - Planner constrains actions to known domains for safety.

## Repository Setup

Create a **new GitHub repository** named `reel`, then copy this folder into it.

Suggested commands:

```bash
mkdir reel && cd reel
git init
gh repo create reel --public --source=. --remote=origin --push
```

> If you want private instead: `gh repo create reel --private --source=. --remote=origin --push`

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

- `OPENAI_API_KEY` - API key for planning/execution intelligence.
- `OPENAI_MODEL` - default model (e.g. `gpt-4.1` or your preferred current model).
- `DOCS_BASE_URL` - defaults to docs site you want to demonstrate (for example OpenAI docs).
- `MCP_SERVER_CMD` - command to launch your browser-control MCP server.
- `RECORDERLY_ENDPOINT` - Recorderly API base URL or local bridge endpoint.
- `RECORDERLY_API_KEY` - Recorderly credential, if required.

## Run Flow

1. `POST /runs` with prompt and docs target.
2. Orchestrator asks model for a step-by-step browser plan.
3. Orchestrator opens Recorderly recording session.
4. Orchestrator executes MCP browser steps, validating each action.
5. On completion, orchestrator stops recording and returns artifact metadata.

## Safety & Reliability

- Domain allow-list to prevent navigation drift.
- Max-step guardrails and timeout limits.
- DOM assertions after each action.
- Automatic retries with idempotency keys.

## Next Build Tasks

- Implement concrete MCP client transport (stdio/http).
- Wire real Recorderly API/desktop automation hooks.
- Add persistent run history (SQLite/Postgres).
- Add frontend timeline viewer for generated demos.
