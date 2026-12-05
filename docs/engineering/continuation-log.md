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
