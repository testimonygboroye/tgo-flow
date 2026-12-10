# Engineering continuation log

## 10 December 2026 — maintenance review

- Inspected main `3c5bda54aed2526a71bd7179ab4588ebf8147ff9`, README, server/client package scripts and lockfiles, ADR-001/ADR-002, default CI workflow, current implementation and open PRs/issues.
- PR #1 task-move actor attribution check [#47533838832](https://github.com/testimonygboroye/tgo-flow/actions/runs/47533838832) passed.
- PR #2 isolated workspace tests and membership/socket typing check [#48324265184](https://github.com/testimonygboroye/tgo-flow/actions/runs/48324265184) passed.
- PR #3 frontend quality gates [#47660429075](https://github.com/testimonygboroye/tgo-flow/actions/runs/47660429075) passed.
- PR #2 and #3 are diverged (25 ahead/27 behind) and both modify `.github/workflows/test.yml`; do not merge separately. Reconcile on one branch.
- No new reproducible product defect justified a source change in this run. No production data, credentials or deployment were touched.
- [Full report](continuation-2026-12-10.md).

- Documentation PR #4 initially failed on main-based CI [#48565315211](https://github.com/testimonygboroye/tgo-flow/actions/runs/48565315211): real Brevo returned HTTP 401 from the GitHub runner IP and the workspace suite recorded 6 failures/18 passes. Retargeted the report-only PR to PR #2's isolated CI branch; no new check was triggered because the workflow only accepts PRs targeting main; PR #4 is documentation-only and PR #2's isolated CI remains the relevant code verification. Do not allowlist GitHub runner IPs or use production email keys in CI.


## Follow-up — 10 December 2026, portfolio run 11

- Reconfirmed `main` at [`3c5bda54aed2526a71bd7179ab4588ebf8147ff9`](https://github.com/testimonygboroye/tgo-flow/commit/3c5bda54aed2526a71bd7179ab4588ebf8147ff9), README, `server/package.json`, `client/package.json`, ADR-001/ADR-002 context, recent commits, open PRs/issues and CI.
- PR #2 isolated backend CI passed [#48324265184](https://github.com/testimonygboroye/tgo-flow/actions/runs/48324265184); PR #3 frontend quality gates previously passed [#47660429075](https://github.com/testimonygboroye/tgo-flow/actions/runs/47660429075). PR #2/#3 still diverge and both edit the test workflow; reconcile on one branch before merging.
- PR #4 report-only CI [#48565315211](https://github.com/testimonygboroye/tgo-flow/actions/runs/48565315211) failed on its initial main-based run: the legacy workflow used external MongoDB/Brevo secrets and Brevo returned HTTP 401 for the GitHub runner IP (6 failures/18 passes). PR #4 was retargeted to PR #2's isolated-CI branch, but no fresh run triggered because the workflow only accepts PRs targeting `main`. Do not allowlist runner IPs or expose production email credentials.
- No new product source change was justified. No tenant data, permissions, production email or deployment was touched. PRs remain unmerged/undeployed.
