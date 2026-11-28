// A reproducible four-hero doorway drill using the live combat rules and creature AI.
import assert from "node:assert/strict";
import { arena, drafts, C, R, learn } from "../tests/forge-fixture.mjs";
import { distance, Random } from "../src/core/dungeon.mjs";

import { drafts as examples } from "../tests/game-fixture.mjs";
import { forgeStartingDrafts } from "../src/core/forge-presets.mjs";
import { forgeRequirements } from "../src/core/forge.mjs";
import { FORGE_NODE } from "../src/core/forge-catalog.mjs";
import { creatureInstance } from "../src/core/creature-traits.mjs";

const atlas = process.argv.includes("--atlas");
const company = atlas ? forgeStartingDrafts(examples, C) : drafts;
const paths = [
  "arm:arms:bladework",
  "arm:marksmanship:precision",
  "book:restoration",
  "book:flame",
];
for (const alternate of [false, true]) {
  const useLance = !atlas && alternate;
  const seeds = new Random(91148);
  for (const [level, type, depth] of atlas
    ? [
        [1, "wolf", 1],
        [25, "goblin-spearhand", 5],
        [50, "barrow-guard", 12],
        [75, "wight", 20],
        [100, "death-knight", 30],
      ]
    : [
        [1, "wolf"],
        [3, "goblin-spearhand"],
        [7, "barrow-guard"],
        [10, "wight"],
      ]) {
    const rounds = [],
      outcomes = { cleared: 0, withdrew: 0, timeout: 0 };
    for (let run = 0; run < 16; run++) {
      const g = arena(),
        random = new Random(seeds.int(1, 2147483646));
      g.dice = (n = 3) => Array.from({ length: n }, () => random.int(1, 6));
      g.supplyDie = (n) => random.int(1, n);
      g.rng = random;
      g.campaign.party = company.map((source, i) => {
        const d = structuredClone(source);
        d.progression.level = level;
        const signatures = C.choices.find((c) => c.id === d.classId).signatures;
        for (const tier of [1, 3, 7].filter(
          (t) => (atlas ? 1 + (t - 1) * 11 : t) <= level,
        ))
          d.signatures[tier] = signatures[tier][0];
        if (atlas) {
          for (let stage = 3; stage <= 7; stage++) {
            const node = FORGE_NODE[paths[i] + ":" + stage];
            if (forgeRequirements(node, d, C).length) break;
            d.forge.nodes.push(node.id);
          }
        }
        if (!atlas && level >= 7 && i === 0) learn(d, "arms:0:4");
        if (!atlas && level >= 3 && i === 1)
          learn(d, "intersection:flaming-arrow");
        return Object.assign(g.hero(d, i), {
          x: i === 0 ? 5 : 6,
          z: i === 0 ? 5 : 4 + i,
        });
      });
      const opponents =
        atlas && level >= 50
          ? [type, "bone-sentry", "bone-archer"]
          : [type, type, type];
      g.enemies = opponents.map((species, i) => {
        const c = C.creatures.creatures.find(
          (row) => row.id === "creature-" + species,
        );
        return {
          id: "foe-" + i,
          type: c.id,
          name: c.name,
          x: 4,
          z: 4 + i,
          hp: c.hp.max,
          maxHp: c.hp.max,
          group: 1,
          cv: c.cv,
          stability: c.defenses.stability,
          ammunition: 6,
          conditions: [],
          ...(atlas
            ? creatureInstance(
                c,
                new Random(run * 131 + i),
                depth,
                alternate ? level : null,
                Infinity,
                true,
              )
            : {}),
          powerTurn: 0,
          aiState: {},
        };
      });
      g.encounter = R.startEncounter(
        [
          ...g.party.map((h) => ({ id: h.id, side: "players" })),
          ...g.enemies.map((e) => ({ id: e.id, side: "opposition" })),
        ],
        g.dice(),
      );
      let outcome;
      for (let operation = 0; operation < 200 && !outcome; operation++) {
        if (g.party.some((h) => h.survival.hp === 0)) outcome = "withdrew";
        else if (g.enemies.every((e) => e.hp === 0)) outcome = "cleared";
        else if (g.encounter.round > 10) outcome = "timeout";
        else if (g.pendingDefense) g.resolveReaction(true);
        else if (g.pendingProvocation) g.resolveOpportunity(false);
        else if (g.encounter.nextSide === "opposition") g.enemyTurn();
        else {
          if (!g.encounter.current) {
            const id = R.availableParticipants(g.encounter)[0].id;
            g.selected = g.party.findIndex((h) => h.id === id);
            const limits = g.restrictions(g.active);
            const count = Math.max(limits.dazed, limits.grappled);
            g.beginHero(
              count
                ? ["main", "maneuver", "reaction"].slice(
                    0,
                    Math.max(0, 3 - count),
                  )
                : undefined,
            );
          }
          const h = g.active;
          const studies = atlas
            ? g
                .availableActions(h)
                .filter((c) => {
                  const spec = g.powerSpec(c.id, h);
                  return (
                    (spec?.linear || spec?.book) &&
                    spec.target === "enemy" &&
                    spec.effects?.some((e) => e.kind === "damage")
                  );
                })
                .map((c) => c.id)
            : [];
          const injured = g.party
            .filter(
              (a) => a.survival.hp > 0 && a.survival.hp * 2 <= a.survival.maxHp,
            )
            .sort(
              (a, b) =>
                a.survival.hp / a.survival.maxHp -
                b.survival.hp / b.survival.maxHp,
            );
          if (atlas && injured.length) {
            const pages = g.availableActions(h).filter((c) => {
              const p = g.powerSpec(c.id, h);
              return (
                p?.book &&
                p.target === "ally" &&
                p.effects?.some((e) => e.kind === "heal")
              );
            });
            for (const page of pages) {
              if (g.powerReason(page.id, h)) continue;
              try {
                g.powerPlan(page.id, injured[0].id, h);
              } catch {
                continue;
              }
              g.usePower(page.id, injured[0].id);
              break;
            }
          }
          const names = [
            ...studies,
            "power-forge-flaming-arrow",
            ...(useLance ? ["power-ember-lance"] : []),
            "power-forge-shot",
            "power-forge-strike",
            "power-forge-unarmed",
          ];
          let attacked = false;
          for (const id of names) {
            if (attacked || g.powerReason(id, h)) continue;
            for (const e of g.enemies
              .filter((e) => e.hp > 0)
              .sort((a, b) => distance(h, a) - distance(h, b))) {
              try {
                g.powerPlan(id, e.id, h);
              } catch {
                continue;
              }
              g.usePower(id, e.id);
              attacked = true;
              break;
            }
          }
          if (!g.pendingProvocation && !g.pendingDefense && g.encounter.current)
            g.endTurn();
        }
      }
      assert.ok(outcome, "Encounter drill could not finish");
      outcomes[outcome]++;
      rounds.push(g.encounter?.round ?? 1);
    }
    rounds.sort((a, b) => a - b);
    console.log(
      JSON.stringify({
        level,
        type,
        ...outcomes,
        ...(atlas ? { variants: alternate } : { useLance }),
        medianRounds: (rounds[7] + rounds[8]) / 2,
      }),
    );
  }
}
