# Engineering continuation log

## 2026-11-27

- Inspected main at `3c5bda54aed2526a71bd7179ab4588ebf8147ff9`, README, architecture documentation, client/server package scripts, recent commits, PRs and Actions runs.
- Existing PR #1 fixes task-move actor attribution; latest Backend Tests run passed at `335fe8e23b3eefad502d31782cfe1d6c0e1be59c`.
- The new status PR's first CI run exposed an integration test calling Brevo from GitHub Actions; Brevo rejected the runner IP with HTTP 401.
- Updated `server/src/tests/workspace.test.ts` to mock only the email-provider functions used by the test. Code commit: `34baefc0e2684bf1f75422a3748b912b0d85905e`.
- CI rerun pending; no local tests/builds or deployment performed.
- Next: verify the rerun and keep external provider delivery out of persistence/authorization integration tests.

- Follow-up Backend Tests run 46016518508 passed the test suite and build check on `2cd2dde5b88b49ebe64a816d1a0172cf434c1e84`; PR #2 remains open and unmerged.

- Rechecked the final PR #2 head `aa5f1290940041acd824a280c84a0bf552c703b6`; Backend Tests run 46016939734 passed.

## 2026-12-05

- Inspected main 3c5bda54, README, architecture ADRs, package scripts/lockfiles, open PRs/issues, workspace/member implementation and CI.
- PR #2: isolated the backend integration tests on a disposable MongoDB 7 service with a per-run database; removed shared DB and production JWT/Brevo secret references; added a missing-user-ID guard for workspace member actions. Latest head 4c51e06 passed Quality Gates #47535223992 (backend tests/build, frontend tests/lint/build).
- PR #3: switched CI JWT signing to non-production test keys. Head 6f4b4d9 passed Quality Gates #47535033494.
- PR #1 task-move actor attribution remains open; prior run #45851672675 passed on its earlier head.
- Frontend npm ci reported 25 advisories (11 moderate, 13 high, 1 critical); package-level details remain to be collected. No blind dependency upgrade performed.
- PR #2/#3 both touch the same workflow and require branch reconciliation before merge. No merge/deploy.
- Dated report: docs/engineering/continuation-2026-12-05.md.

## 2026-12-06 — Daily maintenance and CI hardening

**Run timestamp:** 2026-12-06 15:26 Africa/Lagos  
**Default branch:** `main` at [`3c5bda54aed2526a71bd7179ab4588ebf8147ff9`](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9)  
**Updated review branch:** `ci/flow-frontend-quality-gates-20261127`, [PR #3](https://github.com/testimonygboroye/tgo-flow/pull/3), commit [`37130fea5ca35c9ab5720cd16a1f0874ab5fe8b9`](https://github.com/testimonygboroye/tgo-flow/commit/37130fea5ca35c9ab5720cd16a1f0874ab5fe8b9)

### Implementation

Updated `.github/workflows/test.yml` on PR #3. Replaced the real sender/owner email values with `ci@example.invalid` and the ambiguous fake Brevo key with `ci-only-not-a-real-key`. This prevents accidental email delivery if an email mock is ever bypassed and avoids placing a personal sender address in CI configuration. No production email configuration was changed.

### Tests and build

- PR #3 Quality Gates [run 47660429075](https://github.com/testimonygboroye/tgo-flow/actions/runs/47660429075): passed both jobs.
- Backend: `npm ci --include=dev`, `npm test -- --runInBand`, `npm run build` — all passed.
- Frontend: `npm ci`, `npm test`, `npm run lint`, `npm run build` — all passed.
- PR #2 latest Quality Gates [run 47535503376](https://github.com/testimonygboroye/tgo-flow/actions/runs/47535503376): passed. PR #1 task-move attribution check [run 47533838832](https://github.com/testimonygboroye/tgo-flow/actions/runs/47533838832): passed.

### Security, release and remaining work

- CI uses a disposable MongoDB service and per-run database; CI-only JWT/Brevo values are not production credentials.
- PR #2 and PR #3 both touch overlapping CI/frontend areas. Reconcile their branch contents before merge; neither was merged.
- Previous dependency installation reported 25 advisories (11 moderate, 13 high, 1 critical). Package-level advisory details and compatible remediation remain outstanding; no blind dependency upgrade was made.
- All changes are committed on review branches; PRs #1–#3 remain unmerged and undeployed. No live service or production data was changed.
- Next: consolidate overlapping PR #2/#3 changes, capture the exact npm advisory list, and apply only compatible patches with regression checks.


## 7 December 2026 — portfolio maintenance run

### Repository and branch
- Main: `3c5bda54aed2526a71bd7179ab4588ebf8147ff9` — [commit](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9).
- Review branch: `docs/engineering-status-20261127`, prior head `ff4eef5ea82e2cb41289802d8d18cda6446f342a` — [PR #2](https://github.com/testimonygboroye/tgo-flow/pull/2).
- Open issues: none returned. Open PRs #1, #2 and #3 inspected.

### Work and user-visible result
- No additional source fix was justified. Existing PR #1 corrects task-move actor attribution; PR #2 isolates workspace integration tests from Brevo; PR #3 adds frontend quality gates and locked installs.
- PR #2 and #3 both touch CI/workflow areas and must be reconciled before either is merged.

### Tests and build
- Main Backend Tests [run 31156810838](https://github.com/testimonygboroye/tgo-flow/actions/runs/31156810838): passed.
- PR #2 Quality Gates [run 47661534744](https://github.com/testimonygboroye/tgo-flow/actions/runs/47661534744): passed.
- PR #3 Quality Gates [run 47660429075](https://github.com/testimonygboroye/tgo-flow/actions/runs/47660429075): passed.
- Backend commands: `npm ci --include=dev`, `npm test -- --runInBand`, `npm run build`. Frontend: `npm ci`, `npm test`, `npm run lint`, `npm run build`.

### Security, release and next actions
- CI uses a disposable MongoDB database and CI-only JWT/Brevo values; no production credentials are needed by these tests.
- PRs #1–#3 remain unmerged and undeployed. No live service or production data changed.
- Prior dependency installation reported 25 advisories (11 moderate, 13 high, 1 critical); the exact package-level advisory list remains outstanding and was not re-audited in this run. No blind upgrades were applied.
- Next: reconcile overlapping PR #2/#3 changes, capture full npm advisories, and apply only compatible fixes.
- Consolidated run report: [portfolio-status-2026-12-07.md](https://github.com/testimonygboroye/tgo-devstudio-prime/blob/fix/verify-vercel-render-redirect-20261205/docs/engineering/portfolio-status-2026-12-07.md).


## 8 December 2026 — portfolio maintenance run

- Reviewed README, server/client package scripts, recent commits, open PRs/issues, CI workflow and workspace integration-test implementation. Main: `3c5bda54aed2526a71bd7179ab4588ebf8147ff9`.
- No additional application fix was justified. PR #1 task-move attribution, PR #2 isolated MongoDB/Brevo tests and PR #3 frontend quality gates remain open.
- PR #2 Quality Gates [#47840687930](https://github.com/testimonygboroye/tgo-flow/actions/runs/47840687930) and PR #3 [#47660429075](https://github.com/testimonygboroye/tgo-flow/actions/runs/47660429075) passed. Server: `npm ci --include=dev`, `npm test -- --runInBand`, `npm run build`; client: `npm ci`, `npm test`, `npm run lint`, `npm run build`.
- PR #2/#3 both change `.github/workflows/test.yml` and are diverged (21 ahead/25 behind in the PR3-to-PR2 comparison). Reconcile before merging; do not merge both independently.
- Historical dependency install reported 25 advisories (11 moderate, 13 high, 1 critical); exact package advisories were not accessible in this run. No blind upgrade, production credential or data change occurred.
- PRs #1–#3 remain committed, unmerged and undeployed. Detailed report: [continuation-2026-12-08.md](https://github.com/testimonygboroye/tgo-flow/blob/docs/engineering-status-20261127/docs/engineering/continuation-2026-12-08.md).


## 8 December 2026 — Flow PR overlap recheck

- Updated PR #2/#3 comparison: PR #2 is 23 commits ahead and 25 behind PR #3. Both change `.github/workflows/test.yml`, the same six client application files and `server/src/tests/workspace.test.ts`; the code/workflow diffs are not identical. Keep both unmerged until a deliberate reconciliation is reviewed.
- Detailed report updated: [continuation-2026-12-08.md](https://github.com/testimonygboroye/tgo-flow/blob/docs/engineering-status-20261127/docs/engineering/continuation-2026-12-08.md).


## 9 December 2026 — portfolio maintenance run
- Inspected README, architecture decisions ADR-001/ADR-002, server/client manifests, recent main commit, open PRs/issues, CI and task/membership code. Main: [3c5bda54](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9).
- No new reproducible application defect justified a source change. PR #2 Quality Gates [#48087392524](https://github.com/testimonygboroye/tgo-flow/actions/runs/48087392524) passed backend `npm ci --include=dev`, `npm test -- --runInBand`, `npm run build`, and frontend `npm ci`, `npm test`, `npm run lint`, `npm run build`.
- PR #2/#3 still overlap on the workflow and frontend/workspace files and must be reconciled before merging. PR #1 remains a separate task-move/invitation reliability fix. All are unmerged and undeployed.
- [Dated report](continuation-2026-12-09.md).


## 2027-01-01 run 12

- Inspected main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, server/client scripts, workspace tests/service, CI and open PRs/issues. No open non-PR issues returned.
- Main-based docs run [#52983424040](https://github.com/testimonygboroye/tgo-flow/actions/runs/52983424040) failed because main's workspace integration test still calls real Brevo. Existing [PR #2](https://github.com/testimonygboroye/tgo-flow/pull/2) already mocks the email adapter and uses disposable MongoDB plus CI-only values; prior full gates #47535223992 passed.
- PRs #2/#6/#10/#11 overlap in workspace/test workflow changes and need dependency-order reconciliation. No new application source change, production email, data change, merge or deployment.
- Report: [2027-01-01 run 12](./runs/2027-01-01-run12.md). Next: rerun PR #2 on its current head and reconcile the overlapping workspace PRs before merge.

## 2027-01-01 final verification

- Current PR #2 head [fb08f34](https://github.com/testimonygboroye/tgo-flow/commit/fb08f34258336f55aec0833a94608f333412836c) passed fresh [Quality Gates #53154499414](https://github.com/testimonygboroye/tgo-flow/actions/runs/53154499414): backend tests/build and frontend tests/lint/build.


## 2027-01-01 — engineering run 13

- Rechecked main [3c5bda54](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, server/client scripts, workspace/invite flows, open PRs and CI.
- [PR #2](https://github.com/testimonygboroye/tgo-flow/pull/2) head [5e1a2ed2](https://github.com/testimonygboroye/tgo-flow/commit/5e1a2ed2) passed backend/frontend Quality Gates [#53156078621](https://github.com/testimonygboroye/tgo-flow/actions/runs/53156078621): backend `npm ci --include=dev`, `npm test -- --runInBand`, `npm run build`; frontend `npm ci`, `npm test`, `npm run lint`, `npm run build`.
- The earlier PR #12 run [#52983424040](https://github.com/testimonygboroye/tgo-flow/actions/runs/52983424040) failed because the workspace integration test called Brevo and received HTTP 401 from runner IP 52.149.13.23. PR #2 contains the existing isolation correction; no Brevo IP allowlisting change was made.
- PR #11 workspace lifecycle head [c164f8b0](https://github.com/testimonygboroye/tgo-flow/commit/c164f8b0) passed [#52770835843](https://github.com/testimonygboroye/tgo-flow/actions/runs/52770835843). PRs #2/#11/#12 remain unmerged.
- Report: [2027-01-01 run 13](./runs/2027-01-01-run13.md). No deployment or production-data change.


### Run 13 report-head verification

- The report/continuation update on the current branch head [b9c08df5](https://github.com/testimonygboroye/tgo-flow/commit/b9c08df5d19a0268f1957043e300fd978631bf6e) also passed both backend and frontend jobs in [Quality Gates #53157774553](https://github.com/testimonygboroye/tgo-flow/actions/runs/53157774553).


- Final run-13 report head [83db3b25](https://github.com/testimonygboroye/tgo-flow/commit/83db3b25bf38228c6cb0f9124cd019f0751516da) passed both backend and frontend jobs in [#53158031920](https://github.com/testimonygboroye/tgo-flow/actions/runs/53158031920).
