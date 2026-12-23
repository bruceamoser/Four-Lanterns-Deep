**v0.10.3 — Into the Gloom**

- Slower Atlas training. Level 2 now takes 800 XP, with the multiplier tapering from fourfold to twofold by level 50. Existing heroes keep their earned progress.
- Camp opens with two duties per companion, current HP/SP, expected healing and low-supply notices. Supplies, work order and specific recipients are available as needed.
- Torches illuminate five bright squares, then fade to darkness at twelve squares. Dim light affects accuracy.
- Creatures pursue recently seen quarry around corners, choose attacks against vulnerable defenses and adjust their attacks when the intended target becomes unreachable.
- Original runtime sound effects cover footsteps, weapons, shield clashes, healing and elemental spells, nearby creatures, drips, flame crackle, locks, chests, bells, traps and stairs. Use Sound to control their volume.

---

**v0.10.2 — The Long Descent**

- Atlas heroes catch their breath after a victory and regain up to 2 SP, up to half their spell pool. Camping and the inn can restore the rest.
- Dungeon rooms build up more gradually across consecutive floors. Every fifth floor still has its guardian.
- A trained archer or crafter can fletch a fresh d6 quiver at camp. A readied torch lights enemies just beyond a lit doorway. Temporary poison wears off during peaceful time and allows sleep.
- Spider webs now slow their target reliably. Bleeding deals its proper damage, and a shieldguard can finish its turn when there is no room for a shove.

[Four-hero expedition results](https://github.com/bruceamoser/Four-Lanterns-Deep/blob/main/docs/expedition-attrition.md)

---

**v0.10.1 — Hunters in the Deep**

- Train through 100 levels with smaller automatic HP and SP gains. Your build and spell-capacity choices matter. Existing Atlas heroes keep their wounds and the proportion of their remaining resources.
- All 58 species can develop dungeon traits. Break a flanking line, protect an isolated caster or exploit a plated foe with lightning. Hover over an enemy or search its trait in the bestiary.
- Deep rooms spend their threat budget on traits and can contain one guardian species. A wolf using its movement maneuver now finishes its turn correctly.
- The title screen and in-game header show when an update is ready. Restart immediately or quit normally to install it after the game saves.

---

**v0.10.0 — The Living Atlas**

- Follow seven ordered stages on each discipline arm. Measured Cut becomes Sweeping Blade, then Iron Tempest. Its shortcut follows the technique as it improves.
- Study any of 29 spellbooks through the Atlas. Each purchased section immediately adds its pages to that hero’s personal spellbook. Cast there or pin a favorite. The other three heroes keep their own studies.
- Food and water last a full dungeon day between uses. Torches spend fuel by burning time. Camping pauses both clocks. A finishing arrow can save the follow-up shot.
- Train through 100 levels in Greyhaven. Level 2 takes 200 XP. Each level grants 1 DP, with advanced studies at 23 and masteries at 67. HP and SP grow gradually.
- Existing journeys open with their original builds. In town, choose **Character → Adopt the new Atlas** to rebuild a hero. Identity, belongings, lifetime XP and history carry over.

---

**v0.9.0 — Deeds in the Deep**

- Build a hero with three distinct starting disciplines, class-priced studies, and signature choices at levels 1, 3 and 7. Master one path or connect disciplines for techniques such as Flaming Arrow. Pointwork, Openings, Detection, Telekinesis and Soul Capacity join the Forge.
- Read damage by type, aim around cover and choose when to spend SP and Grit. A Standard result activates many tactical effects. Sustain Living Ward or Spirit Ward with a Maneuver on following turns. A party can stabilize a dying hero, give first aid and carry scars home.
- Discover 52 dungeon finds across potions, scrolls, wands, implements and ritual offerings. Experiment with a bottle or pay for identification in Greyhaven. The whole run remembers what the company learns.
- Magic gear can respond to its wearer before appraisal. Inspect an identified piece for its effects and training requirements. Different creatures carry different spoils. Find guarded vaults with alarm bells, a strongbox and a second way in.
- The Shrine can return one chosen fallen hero when the company brings both rare offerings. Hero training is balanced through level 10. Dungeon depth and accumulated experience continue.
- Existing 0.8.8 runs can finish their current fight. Use a town respec to bring an existing hero onto Deeds rules and keep their identity, possessions, XP and history.

Install the Windows setup executable, the Linux amd64 Debian package, or the x86_64 AppImage. Existing installations can check **Settings → Updates**.

---

**v0.8.8 — A rebuilt dungeon bestiary**

- Explore a 58-creature bestiary with animated 3D models beside their book illustrations.
- Rebuilt goblins, kobolds, the Cinder Imp, Wererat and Werebear bring distinct silhouettes, fitted gear and role-specific attacks into the dungeon.
- Animated Armor carries its sword again, and Barrow Guard's swing clears its head. Goblin and kobold ranged attacks show their held equipment through the release.
- The bestiary supports orbit, pan, zoom and animation selection for inspecting creatures up close.

### Install

Debian and Ubuntu players can install the amd64 Debian package. Other Linux players can use the AppImage and its menu installer. Windows players can use the x64 setup executable. Installed releases can check **Settings → Updates**.

---

**v0.8.7 — Better journeys, clearer equipment**

- Equipment bonuses now say what they do: accuracy, damage, range, Push 1, defence, resistance, attributes and discipline competence. Matching equipment bonuses use the strongest value. Light reduces Bulk; suitable equipment can provide toggleable, fuel-free magical illumination.
- New enchanted cloaks, backpacks and optional kits join the existing forms. Existing magic items keep their names and identities while receiving the approved effects.
- Switch the acting hero freely until an action or movement commits the turn. Speed and physical DR sit beside Grit, and hovered movement routes show damaging ground and opportunity-attack risks.
- Basic camp duties make arrows, dressings and torches or find food and water without ingredient management. Relevant training improves hidden success chances; recipients are automatic with an optional override. Medical care still consumes dressings and wound treatment remains once per day per wound.
- Choose Story, Adventurer, Veteran or Perilous encounter challenge independently of progression. The slower XP curve targets level 2 around depth 4, level 3 around depth 7 and level 4 around depth 11. Existing earned levels and progress are preserved.
- Barbed Volley and Flaming/Thorn Arrow hit areas, use ordinary bow/ammunition/action costs and spare allies.
- Improved creature casting uses closer matches from the owned model collections, with corrected scale and tint.

Existing journeys remain compatible. Save locations, installed application identifiers and update compatibility are retained.

### Install

Debian/Ubuntu: `sudo apt install ./Four-Lanterns-Deep-0.8.7-amd64.deb`. Other Linux: AppImage or Linux installer bundle. Windows: `Four-Lanterns-Deep-Setup-0.8.7-x64.exe`. Installed releases: **Settings → Updates**.

---

**v0.8.6 — Ready for the road**

- One party Supplies screen with reviewed Greyhaven restocking, preferred departure stock and exact coin/Bulk previews.
- Shared food, crafting and medicinal ingredients; deterministic specialist camp projects with recipient selection and work-order shortage previews. Advanced crafting remains separate.
- Compatible migration preserves existing supplies and legacy material value/weight. Maker’s Gift retains its daily limit.
- Fixes field ability targeting, combat diagonal movement and consent before movement through hazards. Creatures escape harmful areas and use applicable condition remedies.

Existing journeys remain compatible. Installers retain the same save and application identifiers.

### Install

Debian/Ubuntu: `sudo apt install ./Four-Lanterns-Deep-0.8.6-amd64.deb`. Other Linux: AppImage or Linux installer bundle. Windows: `Four-Lanterns-Deep-Setup-0.8.6-x64.exe`. Installed releases: **Settings → Updates**.

---

**v0.8.5 — The creatures fight back**

- **Distinct enemy tactics.** Pack hunters coordinate, duelists seek separate opponents, guardians protect nearby ground and allies, predators pursue exposed heroes, and ranged creatures seek clear shots and firing distance. Supports relieve afflicted allies and controllers disrupt the company.
- **Real creature abilities.** Creatures choose from all their printed main attacks, including third attacks. They use useful control, support, terrain and movement maneuvers, obey ammunition and attack cooldowns, and avoid poor friendly-fire angles. Breath cones affect allied creatures too. The bestiary explains behavior and lists every attack.
- **Counterplay to control.** Use **Break free** to spend a Main Action escaping a creature's hold, or **Clear caltrops** to remove a nearby patch. Creature movement follows terrain, occupancy and the printed opportunity-attack exemptions. Creature opportunity strikes use their own basic attack profiles.
- **Simpler camp planning.** Choose two tasks per companion. Injured heroes show expected healing. Company stores show each hero's current supplies, actual portrait and possible gains; arrow controls set camp work order before resting. The bottom hourly rota, odds tables, stock projections and consumption counters are gone. Outcomes report what was found, made or healed.
- **Rest preserves supplies.** Dungeon camp and town sleep no longer automatically consume food, water or lighting supplies, or defer those costs until departure. Crafting and care still require materials. Water flasks have a larger starting/refilled supply, while existing partially used supplies remain until refilled.
- **Discipline competence.** Wilderness, Craft and Medicine each provide small relevant foraging benefits that improve with rank, stacking with stronger dedicated abilities. Existing characters gain them automatically.
- **Torch and portrait fixes.** Held torch illumination follows the animated flame instead of the head. Portraits frame the equipped character's face correctly. Temporary creature light fields correctly release automatically doused torches when they expire.

Existing Forge journeys continue; no character rebuild or respec is required. Creature statistics and encounter budgets are unchanged in this behavior update. The same installed identifiers and save locations are retained.

### Install

Debian/Ubuntu: `sudo apt install ./Four-Lanterns-Deep-0.8.5-amd64.deb`. Other Linux: the AppImage or Linux installer bundle. Windows: `Four-Lanterns-Deep-Setup-0.8.5-x64.exe`. Installed releases can use **Settings → Updates → Save & restart to install**.

---

**v0.8.4 — A quieter interface, a warmer welcome**

- The illustrated loading screen stays until you choose **Enter Greyhaven**. Click, Enter or Space enters after models, town assets, fonts, portraits, building images, music recordings and initial scene shaders are prepared. World simulation stays paused behind the screen.
- Greyhaven's directory now lists Lantern Inn (I), Market Square (M), Guildhall (G), Ember Smithy (S), Wayfarer Lodge (L), Healer’s House (H), The Shrine (Shift+S) and The Depths (D), with building thumbnails and descriptions. Shift+S resolves the two requested S shortcuts.
- The company cards have portraits rendered from each hero's actual appearance and equipped gear.
- Day/time sits beside the location at the center of the header. Save, runs, sound, updates, help, bestiary and camp controls are grouped under the settings gear in town and dungeon.
- **Tab** toggles the dungeon map; **J** toggles the expedition journal. These shortcuts do not consume combat actions or interfere with text fields and modal dialogs.
- Completed dungeon camps show actual HP recovery, wound changes, remaining material gains and a full activity record of foraging, production, water gathering and care. Reports survive saves and reopening until acknowledged. Breaking camp early reports completed work; town sleep also gets a recovery summary.

Existing Forge journeys remain compatible. Installers retain the same package/save identifiers. Licensed character sources remain private.

### Install

Debian/Ubuntu: `sudo apt install ./Four-Lanterns-Deep-0.8.4-amd64.deb`. Other Linux: the AppImage or Linux installer bundle. Windows: `Four-Lanterns-Deep-Setup-0.8.4-x64.exe`. Installed releases can use **Settings → Updates → Save & restart to install**.

---

**v0.8.3 — Four Lanterns Deep**

A new identity, clearer character customization and smoother dungeon play.

- **Four Lanterns Deep.** Illustrated title artwork, a matching desktop icon and four flickering lanterns with drifting embers on the loading screen. Reduced-motion settings keep the presentation still. The repository and current documentation now use the new name.
- **Better facial hair and fantasy choices.** Real fitted short/long beards, two genuinely distinct moustaches and one colour-customizable Mask. Pointed ears, crowns and the leaf ornament are removed; saved appearance choices migrate safely.
- **Correct equipment presentation.** Shields face forward upright with or without a weapon. Hammer heads turn correctly, and swords angle upper-left from the grip while retaining their ready pose.
- **Reliable prepared counters.** Retaliating Guard and similar preparations remain through the next turn. Shield Block explains that it spends the Reaction needed to strike back.
- **Continuous music.** Decoded recordings overlap on the audio clock with equal-power crossfades, avoiding a late stop/restart at the battle-loop seam.
- **Click to approach and open.** Chest/cache clicks walk over and open their contents. Stair clicks gather the company and show the travel dialog. Shift-click keeps Inspect; Escape or another movement order cancels the approach.
- **Manage action shortcuts.** Each hero gets a searchable popup for adding, removing and reordering eight shortcuts on **5–9, 0, minus and equals**. Hover/focus help explains current effects, costs, requirements, bonuses and availability, including disabled actions.
- **Choose a safer camp.** Locations have seven persistent fierceness tiers, shown as **Creatures in the area** on a green-to-red scale. Base eight-hour interruption chances range from **2% to 50%**; longer camps accumulate risk. The planner shows the selected duration's risk, including ancestry warnings. Guard improves ambush detection, and completed hours remain saved.
- **Compact-window polish.** Character rebuild controls stay above their footer, and action help no longer blocks combat clicks.

**Existing v0.6–v0.8 journeys continue.** Inventory, progression, injuries and spent Grit are preserved. The app's installed identifiers and save directory remain compatible. Old repository URLs redirect to the renamed release feed; existing installations can still check for updates.

### Install or update

- **Debian/Ubuntu x64:** install `Four-Lanterns-Deep-0.8.3-amd64.deb` with `sudo apt install ./Four-Lanterns-Deep-0.8.3-amd64.deb`.
- **Other Linux x64:** download the AppImage or Linux bundle. Extract the bundle and run `bash install-linux.sh`. Restricted Ubuntu AppImage installations require a system Chrome/Chromium sandbox helper.
- **Windows x64:** run `Four-Lanterns-Deep-Setup-0.8.3-x64.exe` (unsigned).

Installed releases can use **Updates → Save & restart to install**. Debian upgrades may request administrator authentication. Finished apps include licensed Dungeon Mason characters and KayKit scenery. Purchased source files and standalone models are not distributed.
