# Creature depth and the 100-level Atlas

In original Moria, a monster record describes how it moves, what it notices, its defenses and its attacks. Attack method and attack effect are separate. The Grey Ooze and Disenchanter Ooze both have 6d8 hit dice, yet one threatens with acid and the other with disenchantment. Recall turns observations into useful information for the player. Four Lanterns keeps its Deeds species and adds its own authored pools of dungeon traits. [Original Pascal creature data](https://github.com/dungeons-of-moria/vms-moria/blob/adce6c8898ea280181f1277b47f104e2b1f387a8/source/include/values.inc) · [Umoria monster data and attack definitions](https://github.com/dungeons-of-moria/umoria/blob/3bf8abc4f76812810e59d738492c7b61fb8f1bb6/src/data_creatures.cpp) · [Monster recall](https://github.com/dungeons-of-moria/umoria/blob/3bf8abc4f76812810e59d738492c7b61fb8f1bb6/src/recall.cpp).

## Hero durability

Starting HP and SP retain their Deeds contributions. At digital level L the automatic HP bonus is `floor((L − 1) × (class HP + ancestry HP) / 33)`. SP gains one point every eleven levels, for nine total. Deliberate capacity studies, attributes and gear apply separately. The same starter builds give these health and spell pools.

| Hero | Level 1 | Level 25 | Level 50 | Level 75 | Level 100 | Previous level 100 |
| --- | --- | --- | --- | --- | --- | --- |
| Borin | 18 / 2 | 22 / 4 | 26 / 6 | 31 / 8 | 36 / 11 | 72 / 20 |
| Lira | 15 / 3 | 17 / 5 | 20 / 7 | 23 / 9 | 27 / 12 | 51 / 21 |
| Pip and Vaelis | 14 / 3 | 16 / 5 | 18 / 7 | 20 / 9 | 23 / 12 | 41 / 21 |

The first load of a 0.10.0 Atlas hero preserves independent maximum-HP adjustments, scales current HP and SP to the new pools and leaves zero HP at zero. Active, reserve and memorial records convert once. Older editions keep their original growth until Atlas adoption.

## Species and encounters

Each of the 58 species has two eligible traits. Fresh floors and camp interruptions can roll ordinary, single-trait or double-trait individuals. Flanker rewards opposing positions, Stalker punishes isolation and Bloodscent makes wounded heroes attractive targets. Fleet and Braced exchange stability for movement or the reverse. Plated favors lightning over physical attacks. Cinder-veined, Rimebound and Veiled have typed defenses and exploitable weaknesses. Hover reveals actual traits. The field guide lets players search by trait and explains the counters. Visible living individuals show their own health and combat value.

Depth and the average trained level of the living party govern frequency. The first two floors have ordinary opponents. A second trait needs at least depth 10 and an average level of 35. Each trait costs an additional 15% of printed combat value rounded up. The total HP addition is eight percent per trait rounded down, capped at six points. Room budgets taper by up to one quarter across the Atlas. One room can contain at most one guardian species on this progression. A guardian still appears on every fifth floor. Returning to an explored floor preserves its inhabitants.

## Calibration

Across 60 seeds per row on Standard, the percentage compares total HP with the same species at printed HP. This isolates durability from the changing roster.

| Party level / depth | Ordinary | One trait | Two traits | Extra enemy HP |
| --- | ---: | ---: | ---: | ---: |
| 1 / 1 | 1,543 | 0 | 0 | 0.0% |
| 25 / 5 | 1,321 | 516 | 0 | 1.2% |
| 50 / 12 | 921 | 1,028 | 176 | 3.3% |
| 75 / 20 | 739 | 1,118 | 330 | 4.8% |
| 100 / 30 | 732 | 1,001 | 410 | 5.1% |

Run `node scripts/deeds-encounter-check.mjs --atlas` for the seeded four-hero doorway drill. It uses real attacks, spells, reactions and creature AI. The party uses starter gear and advances one study per hero. Each scenario has 16 seeds per arm. The comparison forces eligible traits on marked foes to stress their effects. The party withdraws on its first downed hero and the drill stops after ten rounds.

| Party level | Opposition | Ordinary clears / 16 | Marked clears / 16 | Median rounds, ordinary / marked |
| --- | --- | --- | --- | --- |
| 1 | Three wolves | 11 | 11 | 4 / 4 |
| 25 | Three spearhands | 15 | 16 | 4 / 5 |
| 50 | Barrow Guard with sentry and archer | 8 | 7 | 6.5 / 7.5 |
| 75 | Wight with sentry and archer | 16 | 16 | 4 / 4.5 |
| 100 | Death Knight with sentry and archer | 14 | 13 | 8 / 9 |

The Barrow Guard was the most dangerous encounter by first-hero loss. Each level-100 arm reached the round limit once. These are repeatable tactical scenarios. Item drops, player tactics and attrition over consecutive floors still need campaign playtesting.

In 0.10.2, new Atlas floors start at a depth multiplier of 0.62 and add 0.024 per floor up to 1.20. The level taper, guardian and challenge modifiers still apply. [Consecutive-floor calibration](expedition-attrition.md).
