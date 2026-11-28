# November 28 — Creature depth, hero durability and desktop updates

- Ubuntu desktop, isolated worktree `/home/bmoser/Projects/FLD-Deeds-Review`.
- Feature branch `codex/bestiary-depth-and-vitals`, base `e9bc4bb`.
- Goal is a hundred levels of meaningful training, recognizable monster variants and reliable delivery to installed players.
- [PR 213](https://github.com/bruceamoser/Four-Lanterns-Deep/pull/213) was self-reviewed and merged at `feeed3d1c1ae0cb5bdb55acf145ff7b53ac7966d` after Ubuntu and Windows installer checks and both rules jobs passed. The remote annotated tag `v0.10.1` resolves to the merge.

## Completed

Automatic Atlas HP and SP growth, one-time saved-hero conversion, species-specific monster traits, matching AI decisions and encounter budgets are in place. The bestiary search and hover display expose the actual counters. Corrected a double finish on a creature mobility maneuver found by the combat drill. [Design and measurements](../../bestiary-progression.md).

The installed menu AppImage was 0.8.8 and the system Debian package was 0.8.7. The actual 0.8.8 menu binary downloaded 0.10.0 from its original public feed in an isolated profile. Its release installed only on an explicit save and restart. The menu was refreshed to the SHA-256-verified public 0.10.0 AppImage. The candidate displays pending updates on the title screen and HUD, installs on normal quit following a successful save, and still offers immediate restart.

## Verification

`npm test` passed 416 tests. `node scripts/deeds-encounter-check.mjs --atlas` finished 160 four-hero doorway fights. Both final app archives contain all 58 SHA-256-verified approved GLBs. The final AppImage exercised the automatic title check and both install modes with synthetic profiles. Direct native launcher checks verified the bestiary search, creature decisions, personal spellbook, renderer sandbox and disk saving. The explicit 0.10.0 → 0.10.1 AppImage round trip preserved the synthetic run and blocked installation on simulated save failure. The second installed-AppImage test, `node scripts/update-roundtrip.mjs candidate.AppImage candidate.AppImage --on-quit`, exercises the automatic title-screen check, checksum rejection, retry, save failure and successful normal-quit installation without relaunch. The diagnostic feed advertises a newer version within the isolated process. Direct, muted Linux launch with the user’s unconfined AppArmor profile passed bestiary and AI interaction, seccomp and disk-save verification. The Debian package and actual player saves were left intact.

## Public release and installed machine

[0.10.1](https://github.com/bruceamoser/Four-Lanterns-Deep/releases/tag/v0.10.1) published as latest on November 28 at 20:16 UTC. [Release job 46183968856](https://github.com/bruceamoser/Four-Lanterns-Deep/actions/runs/46183968856) passed the actual Linux AppImage, Debian and Windows NSIS installers before publication. Update manifests, block map, checksums and portable archives are public.

The existing desktop entry launched 0.10.0, automatically downloaded 0.10.1 from GitHub, then replaced its own stable executable after the normal Save & restart action. Verified the relaunched process version, open isolated profile, saved vault balance and public SHA-256 `99d1515aa78b5e3c9aee88158ef7db9256474263181c3739ab7f9743b2ffd003`. The diagnostic initially searched its own systemd service for the restart. Ubuntu placed the new app in a separate desktop scope, so the final check identified its actual executable and open profile handles. No personal saves were used. The menu is current. The older system Debian package was left in place.

## Remaining

Observe consecutive-floor attrition and available SP in real campaigns. The published drills use the four starter builds and one primary study per hero. Windows and Debian installers passed. In-place automatic replacement was exercised on the Linux AppImage.

## Local state and sync

Linux uses a disk-backed packaging temporary directory under ignored `release/qa-tmp`. All 58 approved private models are staged here. The pre-refresh menu AppImage is preserved in `~/.local/share/four-lanterns-install-backups/2026-11-28-updater/`. No private inputs, saves or installers travel in Git. Implementation checkpoint `26bb40ad` was pushed and verified against the remote. [PR 213](https://github.com/bruceamoser/Four-Lanterns-Deep/pull/213) tracks review and cross-platform qualification.
