# Service Notice Board

A small product for publishing and acknowledging service notices. It has a loopback HTTP server, a fixture-backed repository, an acceptance test selector and a startup configuration boundary. The board works offline.

```sh
npm ci
npm start
npm test
npm run ci -- src/app/notices.mjs
```

Requires Node.js 22+ and Git. The startup command prints the exact local port and readiness URL as JSON. Use `GET /notices`, `GET /health`, or acknowledge a notice with `POST /notices/id/ack` and its current revision.

The notifier contract lives in `src/app/` and `src/domain/`. The HTTP boundary is in `src/http/`. `src/startup/` owns config and binding. `src/ci/` maps changed files to checks and reports how many tests actually ran.

Open the pinned brief in [AceStack AI](https://acestack.ai/repository-interview). Preserve legacy worklist reads while changing the selected scenario. Explain the red-to-green evidence and the boundary cases you checked.

## Challenge · Make CI exercise the changed notice contract

A stale acknowledgement currently marks a revised notice as seen. CI reports green for changes to the notice service because it runs only unrelated smoke cases. Enforce the current revision at the API boundary, wire the existing regression case into change selection, and distinguish a zero-test or blocked run from passing tests. Preserve the ordinary notice view and show evidence from the actual selected suite.
