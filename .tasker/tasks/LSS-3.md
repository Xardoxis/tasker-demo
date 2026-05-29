---
id: LSS-3
title: Implement shorten endpoint
status: in_progress
priority: high
section: build
group: endpoints
due: 2026-06-02
order: 20
input:
  from: LSS-2
output: POST /shorten returning a short code
milestones:
  - { text: "Validate input URL", done: true }
  - { text: "Generate short code", done: true }
  - { text: "Persist mapping", done: false }
  - { text: "Return JSON response", done: false }
---

`POST /shorten { url }` -> `{ code, short }`. See `src/index.js`.
