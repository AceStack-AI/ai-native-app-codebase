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

## Challenge · Load configuration before exposing the notice board

A process can listen before it has read its configuration. With port zero, the address report tells clients to connect to port zero even though the operating system chose another port. Read and validate configuration before binding, report the bound port, and preserve an explicit readiness state during service initialization. Close a failed listener and keep instances independent.
