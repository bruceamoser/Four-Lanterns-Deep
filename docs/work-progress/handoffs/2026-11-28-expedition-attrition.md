# November 28 — Consecutive-floor expedition tuning

- Machine and platform: Ubuntu desktop, isolated worktree `/home/bmoser/Projects/FLD-Deeds-Review`.
- Branch: `codex/expedition-attrition-study`, base `4ab68ac`. Previous public version: 0.10.1.
- Objective: measure a four-hero party at low, middle and high levels, tune pacing, and publish a testable desktop release.

## Completed

The headless player travels, fights, consumes supplies, camps and backtracks through the released engine. It records every entered floor and distinguishes actual visits, first permanent loss and simulation limits. [Methods and data](../../expedition-attrition.md). The first checkpoint adds the player. The subsequent checkpoint includes tuning, six regression tests, release notes and the handoff.

## Decisions

Atlas heroes regain up to 2 SP on an earned encounter victory, up to half capacity. Fresh Atlas room budgets ramp more slowly. Trained fletchers can refill an empty quiver to d6. Damaging conditions, Web Cast, a blocked shove, temporary poison outside combat, and torchlight at combat boundaries now resolve correctly. Existing floors and learned builds need no migration.

## Verification

144 baseline journeys, 144 final candidate journeys on the same seeds and 96 fresh-seed journeys across levels 1, 50 and 100. Seed 1005 repeated byte-for-byte in each band. A controlled 24-hour expedition with eight intervening resting hours made one food and one water check per hero. The 422-test suite passed with a disk-backed temporary directory. The muted direct Linux launcher passed Atlas, AI, supply, camp, provisions, sandbox and disk-save checks in a terminal-equivalent AppArmor context. Archived Linux and Windows applications both contain all 58 approved model hashes. A real 0.10.1 AppImage downloaded, verified, saved and restarted into 0.10.2 using a private test feed and a disposable profile. The test also confirmed rejection of damaged downloads and protection against restart after a failed save.

## Remaining and next steps

Bruce's hands-on priority is floors 11–15 with earned gear, especially the guardian room and the value of reserving SP. Wandered, fully looted floors and human decisions may give different pacing.

## Local state and transfer

Raw trial JSON and test logs are ignored under `test-results`. The released baseline engine used for paired calibration is under `test-results/attrition-reference`. Private assets are staged in the worktree. Finished, locally checksummed binaries are in `release/delivery-0.10.2`. All local interaction tests use isolated saves with muted audio. The historical art checkout stays separate.

## Sync

[PR 215](https://github.com/bruceamoser/Four-Lanterns-Deep/pull/215) was self-reviewed and merged at `d36e410d5712a4fb2c05cac2d2156ef9d506a324`. The signed-in personal account pushed the annotated tag `v0.10.2` to that merge. [The Long Descent](https://github.com/bruceamoser/Four-Lanterns-Deep/releases/tag/v0.10.2) is published as latest. The [finished installer workflow](https://github.com/bruceamoser/Four-Lanterns-Deep/actions/runs/46190930544) passed on the Linux AppImage, installed Debian package and installed Windows application. The eleven public asset digests and both feeds were verified, and an unmodified copy of the 0.10.1 AppImage downloaded 0.10.2 through its original public feed using a disposable profile.
