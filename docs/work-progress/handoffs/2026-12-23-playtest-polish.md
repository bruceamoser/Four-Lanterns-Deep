# 2026-12-23 — Into the Gloom

- Machine/platform: Ubuntu desktop, isolated FLD-Deeds-Review worktree.
- Task: Slow leveling, simplify camp, extend torchlight, improve enemy tactics and add combat and dungeon foley.
- Work branch: `codex/playtest-polish`
- Base: `71bc580`
- Status: Release candidate.

## Completed

The Atlas XP gap multiplier decreases from 4 at level 2 to 2 at level 50. The old level and progress fraction are preserved on load for active, reserve and fallen Atlas heroes. Camp shows HP, SP and two tasks per companion with optional supply targets and work order. Torch visibility and accuracy use a shared falloff over five bright and seven dim squares. Creatures consider defenses, threat, cover and current attack reach, retain short-lived sightings, and pursue reported positions. Enemy movement and attacks still obey the action budget, hazards, reactions and visibility. The effects bus now plays original synthesized weapon, defense, spell, healing, creature and room foley. Sound does not affect music or desktop volume settings.

## Verification

426 unit tests passed. The 18 final fixed-level press-on expeditions use six of the earlier holdout seeds per level and starter gear. They completed with no engine exceptions.

| Level | 0.10.2 five-floor clears | Candidate five-floor clears | 0.10.2 floors cleared | Candidate floors cleared |
| --- | ---: | ---: | ---: | ---: |
| 1 | 2/6 | 1/6 | 21 | 13 |
| 50 | 3/6 | 1/6 | 21 | 15 |
| 100 | 3/6 | 5/6 | 22 | 28 |

Four low and five mid-level companies suffered a permanent loss. One low-level trial hit the combat round limit and one high-level trial hit the navigation limit. Starting gear and fixed trained levels constrain the comparison. Human playtesting should determine whether the greater low/mid-level pressure needs encounter tuning. Earned levels rose by 1–7 in the level-1 group, including a long five-floor survivor, and by 0–1 at level 50.

The first muted desktop candidate passed Atlas, native audio, camp, supplies, AI, provisions and normal terminal sandbox/save verification. Final packaged qualification is pending.

## Remaining and next steps

Qualify the final packages, publish 0.10.3 and verify the live update feed. Collect Bruce's gameplay feedback on the sound mix and difficulty.

## Local-only state

Raw seeded journey records and screenshots are in ignored `test-results`. Licensed models remain staged locally. The historic art worktree and real saves were preserved.

## Sync

Push and review the feature branch. Use the release tag and finished installer workflow for publication evidence.
