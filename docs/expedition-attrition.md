# Five floors with the same four heroes

Four Lanterns Deep 0.10.2 was tuned against live game rules with four heroes travelling together across five generated floors. Level 50 was the most dangerous band. Arrows drove most camps for a party willing to fight with low SP. Protecting the casters’ reserves led to many more visits to Greyhaven.

## Results on fresh seeds

Each row contains 16 new companies on Adventurer difficulty. “Camp” counts a completed eight-hour camp. “Town” counts an actual return through the entrance stairs. A company can do both on the same floor. The denominator for the rates includes every entered floor, including the floor where a hero died.

| Hero level | Floors | Rest policy | Cleared all five | Floors cleared / entered | Completed camps (+ interrupted) | Town visits | Camps / 10 entered floors | Town / 10 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1–5 | Press on | 9/16 | 65/72 | 9 (+1) | 2 | 1.3 | 0.3 |
| 1 | 1–5 | Protect reserves | 11/16 | 69/74 | 17 (+3) | 4 | 2.3 | 0.5 |
| 50 | 11–15 | Press on | 4/16 | 44/56 | 19 (+1) | 1 | 3.4 | 0.2 |
| 50 | 11–15 | Protect reserves | 3/16 | 44/57 | 54 (+7) | 33 | 9.5 | 5.8 |
| 100 | 26–30 | Press on | 10/16 | 60/66 | 18 (+1) | 2 | 2.7 | 0.3 |
| 100 | 26–30 | Protect reserves | 11/16 | 64/69 | 38 (+7) | 22 | 5.5 | 3.2 |

Seven low-level, twelve mid-level and four high-level press-on companies lost a hero. Two high-level press-on runs reached the player's combat or navigation limit. Among companies protecting reserves, five, twelve and four respectively lost a hero. One mid-level and one high-level run reached the combat limit. Death ends the measurement at the first permanent loss. A downed hero can still receive treatment or spend Grit.

### Health, spell points and supplies

The HP columns show the median lowest health reached per entered floor. Total HP can conceal a companion at death’s door. The SP columns count completed fights in which each caster had zero SP just before victory recovery. Terminal fights count toward survival and floor health but have no victory measurement.

| Level | Policy | Lowest party HP | Lowest individual HP | Healer at 0 SP | Fire caster at 0 SP |
| --- | --- | ---: | ---: | ---: | ---: |
| 1 | Press on | 75% | 33% | 50% | 10% |
| 1 | Protect reserves | 75% | 33% | 42% | 14% |
| 50 | Press on | 63% | 0% | 44% | 44% |
| 50 | Protect reserves | 72% | 5% | 19% | 7% |
| 100 | Press on | 75% | 28% | 22% | 21% |
| 100 | Protect reserves | 76% | 22% | 7% | 2% |

Across the 96 holdout journeys, archers made 5,017 ammunition checks and exhausted a currently used bundle 259 times. Dressings exhausted 43 times in 269 checks and lesser healing bottles 15 times in 42 checks. Torches made 13 fuel checks, stepped down twice and never ran empty. A supply check can keep the same die, step it down, or empty it. An empty bundle can be replenished at camp or replaced with another.

No direct route reached a daily meal or drink. The longest accumulated awake dungeon time was 2.73 hours. In a separate clock control, four heroes spent 23 hours 59 minutes 50 seconds in the dungeon, then eight hours resting. The final ten seconds awake triggered exactly four meal checks and four water checks. The eight hours of rest triggered zero. The installed desktop provisions test also exercised a daily check on an actual movement step and a save/reload.

## What changed during tuning

Using seeds 1001–1024, the released 0.10.1 engine and the final candidate ran the same driver, starting parties, depth bands and rest policies. Changing an encounter budget changes the opposition that a given room rolls. Four baseline journeys stopped on a game exception. The 144 final journeys completed without an engine exception. The follow-up used previously untested seeds 2001–2016.

| Level | 0.10.1 five-floor clears, press / protect | 0.10.2 five-floor clears, press / protect |
| --- | ---: | ---: |
| 1 | 0 / 0 of 24 each | 16 / 16 of 24 each |
| 50 | 0 / 0 of 24 each | 10 / 16 of 24 each |
| 100 | 12 / 11 of 24 each | 12 / 17 of 24 each |

- Atlas room budgets ramp more gradually with depth. Guardians, difficulty settings and species abilities remain part of the calculation. An already generated floor keeps its inhabitants.
- Completing an encounter with newly defeated opponents restores up to two SP per active Atlas hero, capped at half capacity rounded up. A hero above that reserve keeps their balance. Camping still restores the upper part of the pool.
- A trained Atlas fletcher can rebuild an empty quiver to d6 on a successful camp duty. The next successful duty takes it to d8. Food and water retain their 24-hour cadence.
- A readied torch covers nearby engaged opponents across a light boundary. Temporary poison fades during peaceful time and allows sleep. Lasting injury sources still need treatment.
- The trials also exposed a spider's Web Cast trying to deal a damage type called “none,” a shove with no direction and a missing damage value for Bleeding. The candidate resolves these through the normal combat rules.

## Reproduction and interpretation

Run `node scripts/atlas-expedition-check.mjs 50 2001 5 press`. Substitute `ready` to protect reserves, and levels `1` or `100` for the other depth bands. The command prints one JSON record containing hero builds, per-floor resources, pre-recovery SP, encounters, rest attempts, town visits and terminal outcomes. It uses an in-memory campaign. Seed 1005 produced byte-identical records on a second run at each of the three levels.

The fixed party is Borin (shield and melee), Lira (bow), Pip (Restoration and field care) and Vaelis (Flame). Their caster pools are 3/5, 23/23 and 32/32 SP respectively. They receive legal Atlas purchases up to their respective trained levels. All three cohorts use ordinary starting equipment. They take supplies and coins from nearby coffers, use first aid and known healing bottles, and make camp with guard, fletching, medical, food, water and light duties. Town purchases come from recovered coins.

Both policies seek rest after field care if any hero is below 40% HP, average health falls below 62.5%, the bow runs dry, or fatigue sets in. Press-on also rests when both casters are below two SP. Protect-reserves rests when either caster is below a quarter of capacity, with a two-SP minimum. If one camp does not resolve the shortage, the party tries to reach town. A player can wait, change equipment, explore for treasure or fight differently.

The player knows the route to the stairs, chooses targets heuristically and stops after 45 combat rounds or 300 navigation decisions per floor. It fights real creature AI and camp interruptions, preserves wounds and supplies, and defeats the guardian before descending. It skips animation delays. It does not model a hundred levels of accumulated equipment, deliberate room-by-room clearance or a human’s choice to retreat before a lethal fight. The mid-level guardian floor and caster-heavy parties are the highest-value cases for hands-on playtesting.
