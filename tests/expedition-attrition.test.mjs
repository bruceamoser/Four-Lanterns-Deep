import test from "node:test";
import assert from "node:assert/strict";
import { C, R, arena } from "./forge-fixture.mjs";
import { drafts } from "./game-fixture.mjs";
import { forgeStartingDrafts } from "../src/core/forge-presets.mjs";
import { Game } from "../src/core/game.mjs";

function company() {
  const g = new Game(R, C);
  g.fresh(forgeStartingDrafts(drafts, C));
  g.pause();
  return g;
}

const condition = (key, rating, persistence = "temporary") => ({
  id: key + persistence,
  key,
  rating,
  persistence,
  source: "test",
  order: 0,
});

test("a claimed Atlas victory recovers at most two SP and never lowers an existing reserve", () => {
  const g = company();
  const foes = g.enemies.slice(0, 2);
  const ids = foes.map(e => e.id);
  foes.forEach(e => e.hp = 0);
  const [above, near, empty, fallen] = g.party;
  const maximum = above.sp;
  near.sp = Math.ceil(near.preview.summary.maximumSp / 2) - 1;
  empty.preview.summary.maximumSp = 14;
  empty.sp = 0;
  fallen.sp = 0;
  fallen.survival.status = "dead";
  fallen.survival.hp = 0;
  g.awardEncounterXP(ids);
  assert.deepEqual(
    g.party.map((h) => h.sp),
    [maximum, Math.ceil(near.preview.summary.maximumSp / 2), 2, 0],
  );
  g.awardEncounterXP(ids);
  assert.equal(empty.sp, 2);
  const saved = new Game(R, C);
  saved.load(g.snapshot(), { resume: false });
  saved.awardEncounterXP(ids);
  assert.equal(saved.party[2].sp, 2);
});

test("temporary poison wears off in peaceful time and persistent poison still needs treatment", () => {
  const g = company(),
    h = g.party[0];
  h.conditions = [condition("poisoned", 3)];
  assert.equal(g.sleepReason(), "");
  g.advanceTime(59);
  assert.equal(h.conditions[0].rating, 3);
  g.advanceTime(1);
  assert.equal(h.conditions[0].rating, 2);
  g.sleepHour();
  assert.deepEqual(h.conditions, []);
  h.conditions = [condition("poisoned", 2, "starred")];
  assert.match(g.sleepReason(), /harmful conditions/);
  g.advanceTime(120);
  assert.equal(h.conditions[0].rating, 2);
});

test("Atlas bleeding applies a finite amount to heroes and enemies before severity decays", () => {
  const g = arena(forgeStartingDrafts(drafts, C)[0]),
    h = g.party[0],
    e = g.enemies[0];
  h.conditions = [condition("bleeding", 2)];
  e.conditions = [condition("bleeding", 2)];
  const hp = h.survival.hp,
    enemyHp = e.hp;
  g.tickHeroConditions(h);
  g.finishEnemyConditions(e);
  assert.equal(h.survival.hp, hp - 2 + g.powerStat(h, "reduction"));
  assert.equal(e.hp, enemyHp - 2);
  assert.equal(e.conditions[0].rating, 1);
});

test("a trained fletcher can make a d6 quiver from empty and improves an existing quiver by one step", () => {
  const g = company(),
    h = g.party[1];
  const row = g
    .supplyRows()
    .find((r) => r.hero === h.heroId && r.supply === "arrows");
  const target = { heroId: h.heroId, supplyId: row.itemId };
  h.supplies[row.itemId] = 0;
  assert.equal(g.campRestockPlan(h, "arrows", target).after, 6);
  assert.equal(g.campRestockPlan(g.party[0], "arrows", target).after, 4);
  h.supplies[row.itemId] = 6;
  assert.equal(g.campRestockPlan(h, "arrows", target).after, 8);
});
