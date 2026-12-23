# Contributing to Four Lanterns Deep

A playtest report can be as short as “My archer ran out of arrows on floor 12. I wanted to camp, but I couldn't tell who could make more.” Tell us what you tried and where you got stuck.

## Where to start

- **Players** can [share a beta run](https://github.com/bruceamoser/Four-Lanterns-Deep/issues/new?template=02-playtest.yml) or [report a bug](https://github.com/bruceamoser/Four-Lanterns-Deep/issues/new?template=01-bug.yml). For an accessibility barrier, tell us which control, sound or text made a task difficult.
- **Writers and developers** can [browse first issues](https://github.com/bruceamoser/Four-Lanterns-Deep/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) or [see where help is needed](https://github.com/bruceamoser/Four-Lanterns-Deep/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22help%20wanted%22). Comment on a task before starting so others know who's working on it.
- **Got a game idea?** [Discuss it with players](https://github.com/bruceamoser/Four-Lanterns-Deep/discussions/categories/ideas) or [request a specific change](https://github.com/bruceamoser/Four-Lanterns-Deep/issues/new?template=03-feature.yml). Check with Bruce before investing time in new rules, major redesigns or art. He makes the final design decisions.

Search [existing issues](https://github.com/bruceamoser/Four-Lanterns-Deep/issues) first. Add details to a matching report if you find one. Follow the [community guidelines](CODE_OF_CONDUCT.md) and [report security problems privately](SECURITY.md).

## Join the team

[Request to join as a contributor](https://github.com/bruceamoser/Four-Lanterns-Deep/issues/new?template=04-contributor.yml). Tell us what you'd like to learn or take responsibility for. If a task requires collaborator access, explain what you need to do. Bruce reviews each request and can discuss a first task or an ongoing role in the issue. Access requires a separate invitation.

Requests are public. Your GitHub username is enough. You can contribute through a fork without applying or waiting for an invitation.

## Send a pull request

1. Fork the repository, clone your fork and create a branch from `main`.
2. Keep the change focused on one problem. For a guide, preview the Markdown and check its links. For a rule change, cite the rule, explain any computer-game adaptation and add a regression test.
3. For code changes, use Node.js 22.12 or later and run the following from the project root.

   ```sh
   npm ci --ignore-scripts
   npm test
   npm run build
   npm run dev
   ```

   Open the local URL printed by Vite. For desktop changes, follow [Run from source](README.md#run-from-source), including the full `npm ci` for Electron. Check the affected interaction in the desktop game.
4. Open a pull request against `main`. Link the issue, describe what a player will notice and list what you tested. Tell us about any checks you couldn't run.

Only submit work you have permission to share. For new assets, record the source and license in [the asset notes](docs/assets.md). Keep purchased source files, private exports, credentials, saves, installers and build output out of Git and public reports.
