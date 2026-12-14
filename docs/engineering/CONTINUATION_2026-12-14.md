# TGO Flow — engineering continuation (2026-12-14)

**Run time:** 2026-12-14 15:09–15:25 WAT  
**Repository:** `testimonygboroye/tgo-flow`  
**Default branch baseline:** `main` at [3c5bda54aed2526a71bd7179ab4588ebf8147ff9](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9)  
**Review branch:** `fix/flow-workspace-create-atomicity-main-20261214`  
**Latest review commit:** [7d5e419bd91fd165027fea5507be024f8755b99f](https://github.com/testimonygboroye/tgo-flow/commit/7d5e419bd91fd165027fea5507be024f8755b99f)  
**PR:** [#10 — create workspace and owner membership atomically](https://github.com/testimonygboroye/tgo-flow/pull/10)

## Repository inspection
- Read the repository README and architecture notes.
- Inspected server/client package manifests and scripts, recent main commits, root tree, open PRs/issues, backend test workflow, workspace service/controller/models and integration tests.
- No open GitHub issues were returned.
- Main currently has no workspace-creation transaction. Existing PR #6 contains a separate invite-acceptance transaction and isolated email-test fix; its latest recorded backend CI passed in run [49119861218](https://github.com/testimonygboroye/tgo-flow/actions/runs/49119861218).

## Implementation
**Bug:** workspace creation inserted the Workspace document and owner Membership in two independent writes. If the membership write failed, an orphan workspace could remain without an owner membership and be inaccessible through membership-scoped journeys.

**Changed files**
- `server/src/services/workspace.service.ts` — create Workspace and owner Membership in one MongoDB transaction; keep activity logging after commit as a best-effort side effect.
- `server/src/tests/workspace.test.ts` — add an integration regression test that forces owner-membership creation to fail and asserts that the Workspace insert is rolled back.

**User-visible result:** a failed workspace-creation operation no longer leaves an orphan workspace. Existing owner/member authorization and API responses are unchanged.

## Verification
- GitHub Actions run [49306428221](https://github.com/testimonygboroye/tgo-flow/actions/runs/49306428221): **in progress at latest check** after two earlier failures. The first failures were caused by the existing workspace integration test calling the real Brevo invite-email service; the transaction rollback test was not the reported cause. Added a test-only mock for `sendInviteEmail` in commit [7d5e419](https://github.com/testimonygboroye/tgo-flow/commit/7d5e419bd91fd165027fea5507be024f8755b99f). Latest run [49307241626](https://github.com/testimonygboroye/tgo-flow/actions/runs/49307241626) is running.
- Workflow commands: `npm test`, then `npm run build`.
- No local full server test/build was run in this environment.
- The earlier stacked duplicate PR #9 was closed as superseded; it was not merged. PR #10 is based directly on main and has the correct main-targeted CI trigger.

## Security and data integrity
- No auth, role, permission, workspace membership rule, tenant boundary, token or secret was weakened or changed.
- Transaction writes are scoped to the new workspace and the authenticated owner ID supplied by the existing server service.
- No production database was accessed or modified.

## Status
- Implementation: committed.
- PR: open, draft, unmerged.
- CI: pending at report time.
- Production: undeployed.
- Incomplete: await run #49307241626; prior runs #49306428221 and #49306900769 failed because the integration suite still invoked real email delivery. The mock has been added; verify that the new run passes before review.
- Blocker/user action: none currently; no credentials are requested.
- Next: verify CI, then leave PR for owner review. Do not merge or deploy in this daily run.
