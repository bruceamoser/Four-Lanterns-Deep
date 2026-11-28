# November 28 — Creature depth, hero durability and desktop updates

- Ubuntu desktop, isolated worktree `/home/bmoser/Projects/FLD-Deeds-Review`.
- Feature branch `codex/bestiary-depth-and-vitals`, base `e9bc4bb`.
- Goal is a hundred levels of meaningful training, recognizable monster variants and reliable delivery to installed players.
- Status is release qualification.

## Completed

Automatic Atlas HP and SP growth, one-time saved-hero conversion, species-specific monster traits, matching AI decisions and encounter budgets are in place. The bestiary search and hover display expose the actual counters. Corrected a double finish on a creature mobility maneuver found by the combat drill. [Design and measurements](../../bestiary-progression.md).

The installed menu AppImage was 0.8.8 and the system Debian package was 0.8.7. The actual 0.8.8 menu binary downloaded 0.10.0 from its original public feed in an isolated profile. Its release installed only on an explicit save and restart. The menu was refreshed to the SHA-256-verified public 0.10.0 AppImage. The candidate displays pending updates on the title screen and HUD, installs on normal quit following a successful save, and still offers immediate restart.

## Verification

`npm test` passed 416 tests. `node scripts/deeds-encounter-check.mjs --atlas` finished 160 four-hero doorway fights. Qualifying both licensed packages, the native UI and installed-update paths is the remaining delivery work. The explicit 0.10.0 → 0.10.1 AppImage round trip preserved the synthetic run and blocked installation on simulated save failure. The second installed-AppImage test, `node scripts/update-roundtrip.mjs candidate.AppImage candidate.AppImage --on-quit`, exercises the automatic title-screen check, checksum rejection, retry, save failure and successful normal-quit installation without relaunch. The diagnostic feed advertises a newer version within the isolated process. Direct, muted Linux launch with the user’s unconfined AppArmor profile passed bestiary and AI interaction, seccomp and disk-save verification. The Debian package and actual player saves were left intact.

## Local state and sync

Linux uses a disk-backed packaging temporary directory under ignored `release/qa-tmp`. All 58 approved private models are staged here. The pre-refresh menu AppImage is preserved in `~/.local/share/four-lanterns-install-backups/2026-11-28-updater/`. No private inputs, saves or installers travel in Git. Implementation checkpoint `26bb40ad` was pushed and verified against the remote. [PR 213](https://github.com/bruceamoser/Four-Lanterns-Deep/pull/213) tracks review and cross-platform qualification.
