---
id: LSS-4
title: Implement redirect endpoint
status: pending
priority: high
section: build
group: endpoints
order: 30
input:
  from: LSS-3
output: GET /:code that 302-redirects to the original URL
---

`GET /:code` looks up the mapping and redirects. Blocked until the
shorten endpoint (LSS-3) is done, since it shares the storage contract.
