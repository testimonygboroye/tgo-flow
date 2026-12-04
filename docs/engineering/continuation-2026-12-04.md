# Engineering continuation — 4 December 2026

**Run time:** 2026-12-04 15:50 Africa/Lagos  
**Repository:** `testimonygboroye/tgo-flow`  
**Main inspected:** `3c5bda54aed2526a71bd7179ab4588ebf8147ff9`  
**Review branch:** `fix/task-move-audit-actor-20261126`  
**Review head:** `335fe8e23b3eefad502d31782cfe1d6c0e1be59c`  
**Scope:** Maintenance and quality only.

## Inspection

Reviewed README, server/client package scripts, recent main commits, open PRs/issues, CI and task/invitation service implementation. No open issues were returned. Main has not advanced since its 7 August 2026 commit.

## Application changes this run

No additional reproducible defect justified another source change. Existing [PR #1](https://github.com/testimonygboroye/tgo-flow/pull/1) contains the task-move activity actor correction and invitation email failure cleanup:
- Task movement records the authenticated mover, not the task creator, as the activity actor.
- Failed invitation delivery rolls back the newly issued invitation token rather than leaving an unusable invitation state.
- Regression coverage is included on the review branch.

## Verification

- [Backend Tests #45851672675](https://github.com/testimonygboroye/tgo-flow/actions/runs/45851672675): passed.
- Exact workflow commands: `npm install --include=dev`, `npm test`, `npm run build`.
- No local suite was run in this connected session.

## Security and privacy

No workspace membership, role, tenant isolation, invitation validation or task permissions were weakened. No production workspace data was changed.

## Status and next actions

- PR #1 is open, non-draft and mergeable; unmerged and undeployed.
- The separate quality-gate PR #3 remains open for review.
- No deployment or merge was initiated.
- Next: review PR #1 and rerun its checks after any base-branch update.


## Follow-up run — 4 December 2026, 16:18 Africa/Lagos

**Current main:** [3c5bda54aed2526a71bd7179ab4588ebf8147ff9](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9)  
**PR #1 head:** [6d4ff11346eb1348f082f7a4cbb3f5362e37d16b](https://github.com/testimonygboroye/tgo-flow/commit/6d4ff11346eb1348f082f7a4cbb3f5362e37d16b)

- Rechecked README, server/client package scripts, task-move controller/service, invitation delivery cleanup, open PRs/issues and current CI. No open non-PR issues were returned.
- No additional reproducible application defect justified another source change. PR #1 continues to correct activity actor attribution and removes unusable pending invitations when email delivery fails.
- [Backend Tests #47362444244](https://github.com/testimonygboroye/tgo-flow/actions/runs/47362444244) passed on the current PR head. The CI workflow runs the backend Jest suite and TypeScript build; no local suite was run.
- PR #1 is open, non-draft, unmerged and undeployed. PR #2 (email test isolation) and PR #3 (frontend quality gates/locked installs) also remain open. No workspace data or deployment configuration changed.


## Final CI isolation follow-up — 4 December 2026, 16:18 Africa/Lagos

The report-only push triggered another backend test run. [Backend Tests #47365555189](https://github.com/testimonygboroye/tgo-flow/actions/runs/47365555189) exposed a test-isolation hazard: the workflow used shared MONGODB_URI_TEST while both integration test files delete every collection on cleanup. Concurrent PR runs could therefore interfere with each other's fixtures. The actual run showed repeated workspace 404s; cross-run collection deletion was identified as a credible cause, not asserted as conclusively proven.

Corrected .github/workflows/test.yml on the PR #1 branch:
- Starts a disposable MongoDB 7 service for each job.
- Uses a unique database name derived from GitHub run ID and attempt.
- Replaces JWT/Brevo secrets with CI-only dummy values; tests mock email delivery where used.
- Sets contents:read, disables persisted checkout credentials and uses locked npm ci.

Latest [Backend Tests #47366078593](https://github.com/testimonygboroye/tgo-flow/actions/runs/47366078593) passed MongoDB service startup, locked install, full backend Jest suite and TypeScript build. The PR head is [d2d149c7ff91fd104396aececf67d9dc13941b4f](https://github.com/testimonygboroye/tgo-flow/commit/d2d149c7ff91fd104396aececf67d9dc13941b4f). PR #1 remains open, non-draft, unmerged and undeployed. No shared/production database was accessed by the new workflow.
