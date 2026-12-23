# 2026-12-23 — Public beta community

- Machine/platform: Ubuntu, local FLD-Community worktree
- Task and intended result: Open feedback, discussion and contributor requests to players.
- Work branch: `codex/community-contributions`
- Base commit / latest known remote checkpoint: `94bd0dc` / `8564774`
- PR / issue: [#219](https://github.com/bruceamoser/Four-Lanterns-Deep/pull/219)
- Status: Ready for review at this checkpoint. See the PR for merge status.

## Completed

Enabled Discussions and private vulnerability reporting. Updated the repository description, topics and link to the studio's game page. Added playtest and contributor request labels. Issues, forks and public pull requests were already enabled.

Added four issue forms, a pull request template, community links in the README, contributor and conduct guides and private reporting instructions. Opened [a guide correction](https://github.com/bruceamoser/Four-Lanterns-Deep/issues/217) and [a caster party playtest](https://github.com/bruceamoser/Four-Lanterns-Deep/issues/218).

## Decisions

[Contributor requests](../decisions.md) are public and reviewed manually. No changes to repository access, licensing, workflows or game behavior.

## Verification

- Ran `npm ci --ignore-scripts --no-audit --no-fund`, `npm test` (422 passed) and `npm run build` (passed with a chunk size warning). No desktop or installer test for these documentation changes.
- Validated the YAML with PyYAML and jsonschema against SchemaStore's github-issue-forms and github-issue-config schemas. Checked local links, label names, template filenames and discussion categories. GitHub reported no interaction limit on the repository.
- No test submissions or collaborator invitations.

## Remaining and next steps

After merge, check the forms on the default branch. Triage incoming reports, review contributor requests and collect player decisions on floors 11–15.

## Local-only state / transfer needs

None. This work required no private assets.

## Sync status

Verified that the remote head of PR #219 matched `8564774` before adding this handoff. The PR history carries the final checkpoint.
