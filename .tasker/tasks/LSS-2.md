---
id: LSS-2
title: Implement persistence layer
status: done
priority: high
section: build
order: 10
input:
  from: LSS-1
output: Storage module (src/store.js) with save() and resolve()
---

In-memory Map for now (see `src/store.js`); swap for a real database
once the API stabilizes.
