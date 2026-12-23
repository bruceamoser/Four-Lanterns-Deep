# December 23 — Publisher downloads

- Machine/platform: Ubuntu desktop.
- Task: Keep the publisher description accurate and access to the game current without editing website links for each release.
- Game work branch: `codex/publisher-release-guide` (base `d7f563c`). Publisher branch: `codex/lanterns-latest-release`.
- Status: Website deployed; game release documentation updated.

## Completed

The [download section](https://omniscientforge.com/lanterns/#downloads) now links to the permanent [GitHub latest release](https://github.com/bruceamoser/Four-Lanterns-Deep/releases/latest) instead of version-specific installer URLs. It lists Windows and Linux installer formats and directs visitors to the release assets and notes. Updated the guide for 0.10.3 camp planning, torchlight, creature tactics and dungeon sounds. The publisher activity report labels latest-release visits and continues to recognize historical per-file clicks.

## Verification

All 43 publisher tests passed and the download section was inspected at desktop and mobile widths. [Publisher PR #66](https://github.com/bruceamoser/Omniscient-Forge/pull/66) was self-reviewed and merged at `12e913b24a5fc84207a22c0922bd0e032e49fedc`. [Azure deployment](https://github.com/bruceamoser/Omniscient-Forge/actions/runs/51447620000) succeeded. The public page returned the latest-release link with no old version-specific downloads, and GitHub redirected that link to v0.10.3 with HTTP 200.

## Future releases

Publishing a new latest release updates the website download destination automatically. Review the guide when gameplay or supported installer formats change. The game repository's AGENTS.md and release instructions record this responsibility. Publisher source is in the separate Omniscient-Forge repo. No new credentials or private assets are needed.
