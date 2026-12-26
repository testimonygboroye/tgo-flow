# TGO Flow — Continuation Log

**Updated:** 2026-12-11 15:45 Africa/Lagos  
**Baseline:** `main` @ [3c5bda54aed2526a71bd7179ab4588ebf8147ff9](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9)  
**Review branch:** `docs/engineering-status-2026-12-11-stack`

## Latest run

- Fixed flaky external-provider dependency in workspace tests; [PR #6](https://github.com/testimonygboroye/tgo-flow/pull/6), commit [7c834a5](https://github.com/testimonygboroye/tgo-flow/commit/7c834a52b8ccf309bce2b403725d5003189b9591).
- PR #4's prior CI run failed because Brevo returned 401 from an unrecognized runner IP. The failed invite email caused downstream membership assertions to fail.
- PR #5 closed as superseded; PR #6 is the clean main-based review.
- PR #6 CI passed: [48806833994](https://github.com/testimonygboroye/tgo-flow/actions/runs/48806833994); backend test and build job succeeded. No local tests/build or deployment performed.
- No open issues reported.

## Documentation branch correction


The first docs PR #7 against legacy main was closed after its CI reran the known live-Brevo failure on a branch that did not inherit the test-isolation fix. This replacement report is stacked on the CI-passing PR #6 branch.

## Continue next

Verify PR #6 CI and review stacked PR ancestry. Preserve 404 non-member concealment and 403 role enforcement. Do not introduce live email calls into CI.


## 2026-12-12 — workspace consistency review

- Inspected main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, client/server scripts, open PRs/issues, CI, workspace controller/service/access middleware and integration tests.
- No new source change was justified. Existing PR [#6](https://github.com/testimonygboroye/tgo-flow/pull/6) isolates `sendInviteEmail` in tests while preserving real database/invite/membership assertions. Backend Tests [48806833994](https://github.com/testimonygboroye/tgo-flow/actions/runs/48806833994) passed: `npm install --include=dev`, `npm test`, `npm run build` in `server`.
- Identified follow-up reliability risks: `acceptInvite` writes membership and invite status separately; `deleteWorkspace` performs a sequential multi-collection cascade. No transaction change made without replica-set regression coverage.
- No production data, credentials, roles, merge or deployment changed. PR #6 and report PR #8 remain open/unmerged/undeployed.
- Dated report: [runs/2026-12-12.md](runs/2026-12-12.md).


## 2026-12-13 — atomic invitation acceptance

- Inspected main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README/architecture, scripts, CI, open PRs/issues, invite/membership models, workspace service and integration tests.
- Found and fixed the concurrent invite-acceptance write race. Membership creation and invite acceptance now share a MongoDB transaction; duplicate-key races map to 409. Added a real concurrent acceptance integration test. Existing Brevo test isolation remains in place.
- Code commits: [c269ddc](https://github.com/testimonygboroye/tgo-flow/commit/c269ddc785d799444703e26434f9bf3bd18a4871), [b1fd5c1](https://github.com/testimonygboroye/tgo-flow/commit/b1fd5c13bef285c7a2422a54e8cbf133d74a9b97), [f54833d](https://github.com/testimonygboroye/tgo-flow/commit/f54833d6485babab4a4f2c28ab82cc17af17240c). PR [#6](https://github.com/testimonygboroye/tgo-flow/pull/6) is open/unmerged.
- Intermediate CI [49119738879](https://github.com/testimonygboroye/tgo-flow/actions/runs/49119738879) exposed TS2339 because TypeScript could not narrow an outer variable assigned inside the transaction callback. Corrected by returning the workspace ID from `withTransaction`; fresh CI for [f54833d](https://github.com/testimonygboroye/tgo-flow/commit/f54833d6485babab4a4f2c28ab82cc17af17240c) is pending.
- The failed intermediate CI install reported 37 advisories (25 moderate, 7 high, 5 critical); no blind upgrades were made. No production data, credentials, migration, merge or deployment changed.
- Dated report: [runs/2026-12-13.md](runs/2026-12-13.md).


- Final CI result for 13 Dec: [49119861218](https://github.com/testimonygboroye/tgo-flow/actions/runs/49119861218) passed both `npm test` and `npm run build` on [f54833d](https://github.com/testimonygboroye/tgo-flow/commit/f54833d6485babab4a4f2c28ab82cc17af17240c). The earlier TS2339 failure was corrected; no remaining CI blocker for PR #6.


- 15 Dec 2026 16:02 WAT: reviewed current workspace/invitation flows and PR inventory; no new source defect justified. PR #10 Backend Tests #49308968654 passed; PR #6 CI #49119861218 passed. Both remain unmerged/undeployed. Dated report: [CONTINUATION_2026-12-15.md](CONTINUATION_2026-12-15.md).


## 17 December 2026 — 15:26 WAT
- Rechecked README/architecture, server/client scripts, main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), 7 open PRs / 0 open issues and backend CI.
- No new source change was justified. Workspace atomicity [PR #10](https://github.com/testimonygboroye/tgo-flow/pull/10) passed Backend Tests [#49308968654](https://github.com/testimonygboroye/tgo-flow/actions/runs/49308968654); invite acceptance atomicity [PR #6](https://github.com/testimonygboroye/tgo-flow/pull/6) passed [#49119861218](https://github.com/testimonygboroye/tgo-flow/actions/runs/49119861218). Both remain unmerged/undeployed.
- Backend CI commands: `npm install --include=dev`, `npm test`, `npm run build`. Client scripts were inspected but no client code changed and no client run was triggered.
- No auth/tenant/role/data changes, migrations, merge or deployment. Dated report: [CONTINUATION_2026-12-17.md](CONTINUATION_2026-12-17.md).

## 2026-12-18 — Multi-project maintenance run

- Report: [runs/2026-12-18.md](runs/2026-12-18.md)
- Main baseline: [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9).
- PR #6 invitation acceptance transaction: [CI #49119861218](https://github.com/testimonygboroye/tgo-flow/actions/runs/49119861218) passed; open/ready.
- PR #10 workspace + owner-membership transaction: [CI #49308968654](https://github.com/testimonygboroye/tgo-flow/actions/runs/49308968654) passed; moved to ready. Review PR #6 first, then refresh/revalidate PR #10 because both update the workspace service.
- No new application source edit, merge, deployment or production data change.

- 2026-12-18 16:03 WAT: inspected main 3c5bda5, README, server/client scripts, open PRs and Backend Tests. Main run #31156810838 passed; PR #6 head f54833d and PR #10 head 339b2b2 remain mergeable, with their existing backend test runs #49119861218 and #49308968654 passed. No new source edit was justified; no merge/deployment.

- 2026-12-19 16:42 WAT: revalidated main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, server/client scripts, PRs/issues and CI. PR #6 branch fix/flow-test-email-isolation-20261211-main at [f54833d6485babab4a4f2c28ab82cc17af17240c](https://github.com/testimonygboroye/tgo-flow/commit/f54833d6485babab4a4f2c28ab82cc17af17240c) and PR #10 branch fix/flow-workspace-create-atomicity-main at [0cfae871834556665caa170f411d9fd697de3e26](https://github.com/testimonygboroye/tgo-flow/commit/0cfae871834556665caa170f411d9fd697de3e26) remain open/unmerged; latest PR #10 CI #50504375169 passed client lint/build and backend tests/build. No new reproducible defect or source edit was justified. No merge or deployment.


- 2026-12-20 15:35 WAT: revalidated main [3c5bda5](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, server/client scripts, open PRs/issues and CI. PR #10 head [0cfae87](https://github.com/testimonygboroye/tgo-flow/commit/0cfae871834556665caa170f411d9fd697de3e26) remains open/unmerged; Backend Tests #50504375169 passed and integrated checks #50503691576 passed backend tests/build plus client lint/build. PR #6 remains open with #49119861218 passing. No new reproducible defect justified a source edit. [Full report](CONTINUATION_2026-12-20.md). No merge or deployment.

- 2026-12-20 notification attempt: parent notification delivery returned HTTP 404 `Action not found` before invocation. Delivery unconfirmed; no successful notification claimed. See portfolio status report.
