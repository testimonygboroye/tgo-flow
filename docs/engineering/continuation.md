# TGO Flow — Continuation Log

**Updated:** 2026-12-29 (Africa/Lagos)  
**Baseline:** `main` @ [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9)  
**Review branch:** `docs/engineering-status-2026-12-29-run11`  
**Latest report:** [2026-12-29 run 11](https://github.com/testimonygboroye/tgo-flow/blob/docs/engineering-status-2026-12-29-run11/docs/engineering/runs/2026-12-29-run11.md)

## Latest run
- No new application defect was confirmed.
- Draft [PR #11](https://github.com/testimonygboroye/tgo-flow/pull/11) head 6ddbbb2 passed backend tests/build and client lint/build on CI #51805487386.
- PR #6 and #10 overlap the workspace lifecycle work and must be reconciled before merge.
- No merge or deployment was initiated.

## Continue next
1. Review the stacked workspace PRs #6, #10 and #11 and preserve atomic creation/invitation semantics.
2. Re-run backend and client gates on the final head.
3. Continue maintenance-only work; no new billing or third-party integration scope.


## 2026-12-31 run 11

- Rechecked main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, architecture decisions, server/client scripts, workflow, open PRs/issues and workspace lifecycle changes.
- [PR #11](https://github.com/testimonygboroye/tgo-flow/pull/11), head [c164f8b](https://github.com/testimonygboroye/tgo-flow/commit/c164f8b0261c0127be6f5aff5ff1d3738696fb26), passed both backend and client jobs in [CI #52770835843](https://github.com/testimonygboroye/tgo-flow/actions/runs/52770835843): backend npm ci, npm test, npm run build; client npm ci, npm run lint, npm run build.
- No new application-code defect was confirmed; no code was changed. PR #6/#10/#11 overlap still needs maintainer reconciliation before merge.
- Dated report: [2026-12-31 run 11](https://github.com/testimonygboroye/tgo-flow/blob/docs/engineering-status-2026-12-29-run11/docs/engineering/runs/2026-12-31-run11.md).
- No merge, deployment, migration or production-data change.


## Documentation-branch CI failure and existing test-isolation fix — 31 December 2026

The documentation PR branch's Backend Tests run [#52982070282](https://github.com/testimonygboroye/tgo-flow/actions/runs/52982070282) failed in src/tests/workspace.test.ts: the test attempted a real Brevo request and received HTTP 401 because the GitHub runner IP was not allowlisted. Frontend lint/production build and backend production build passed; backend tests failed (1 suite, 6 tests) and the build step was skipped. This is a test-isolation defect, not a workspace authorization failure.

The existing [PR #2](https://github.com/testimonygboroye/tgo-flow/pull/2) already contains the corrective test harness: it mocks the Brevo email functions, uses CI-only values/ci@example.invalid addresses and a disposable per-run MongoDB service. Its previous final Quality Gates run [#47535223992](https://github.com/testimonygboroye/tgo-flow/actions/runs/47535223992) passed backend tests/build and frontend tests/lint/build. PR #2 remains open/unmerged; the docs PR #12 targets main and therefore still sees the old test behavior. No ephemeral GitHub runner IP was added to Brevo, and no production email was sent by this run.


## Latest rerun — 31 December 2026

The follow-up Backend Tests run [#52983039304](https://github.com/testimonygboroye/tgo-flow/actions/runs/52983039304) repeated the same test-isolation failure: workspace.test.ts attempted a real Brevo send and received HTTP 401 from a different, ephemeral GitHub-hosted runner IP. One suite failed and 6 of 24 tests failed; the other 2 suites and 18 tests passed. This confirms that authorizing individual GitHub runner IPs is not a safe or stable fix. Keep the test-only Brevo mock and disposable MongoDB approach in existing PR #2 as the corrective path.


## Latest docs-branch run — 31 December 2026

Backend Tests [#52983208049](https://github.com/testimonygboroye/tgo-flow/actions/runs/52983208049) again failed because workspace.test.ts attempted a real Brevo request and received HTTP 401 from another ephemeral GitHub-hosted runner IP; 1 suite/6 tests failed and 2 suites/18 tests passed. The runner IP changed again, confirming that allowlisting runner IPs is not viable. Keep the existing PR #2 test-only Brevo mock and disposable MongoDB service as the correction.
