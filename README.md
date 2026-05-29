# Link Shortener Service

A tiny URL shortener API (Express). **This repository is a demo of Tasker's
repo-native workflow** — the entire project plan lives in [`.tasker/`](.tasker/),
versioned in git right next to the code.

## The plan is in the repo

```
.tasker/
├── project.json        # sections, groups, flow names
└── tasks/              # one Markdown file per task (status, priority, dependencies)
```

- Open [`.tasker/project.json`](.tasker/project.json) to see the structure.
- Open any [`.tasker/tasks/*.md`](.tasker/tasks/) to see a task — its status, priority,
  and which task it depends on (`input.from`).
- The dependency edges form a **flow**: `LSS-1 → LSS-2 → LSS-3 → LSS-4 → LSS-5 → LSS-6`
  ("Core API Pipeline"). Tasker renders this as a node graph.

## How it's used

A developer in Claude Code (or Cursor/Windsurf) talks to a local Tasker MCP server,
which reads and writes these files. `npx tasker` opens a local web view of the board
and flow graph. Because the plan is committed to git:

- task history = `git log` on the task file,
- a pull request shows **the code change and the task-status change together**,
- branches carry their own plan changes and merge cleanly (one file per task).

See the open PR on this repo for that last point in action.

## Run it

```bash
npm install
npm start          # POST /shorten  { "url": "https://example.com" }
```
