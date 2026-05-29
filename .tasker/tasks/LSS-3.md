---
id: LSS-3
title: Implement shorten endpoint
status: done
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
  - { text: "Persist mapping", done: true }
  - { text: "Return JSON response", done: true }
---

`POST /shorten { url }` -> `{ code, short }`. See `src/index.js`.
