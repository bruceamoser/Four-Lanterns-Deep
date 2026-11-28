import test from "node:test";
import assert from "node:assert/strict";
import { arena, C, R } from "./forge-fixture.mjs";
import { drafts } from "./game-fixture.mjs";
import { forgeStartingDrafts } from "../src/core/forge-presets.mjs";
import { Game } from "../src/core/game.mjs";
import { CREATURE_ROSTER, populateEncounters } from "../src/core/bestiary.mjs";
import {
  SPECIES_TRAITS,
  CREATURE_TRAITS,
  creatureInstance,
  atlasPartyLevel,
} from "../src/core/creature-traits.mjs";
import { BOSSES } from "../src/core/creature-roster.mjs";
import { generate, Random } from "../src/core/dungeon.mjs";
import { digitalXPForLevel } from "../src/core/experience.mjs";
import { deedsDamage } from "../src/core/deeds-damage.mjs";

const company = forgeStartingDrafts(drafts, C);
function trained(d, level) {
  const result = structuredClone(d);
  result.progression.level = level;
  for (const [tier, minimum] of [
    [3, 23],
    [7, 67],
  ]) {
    if (level >= minimum)
      result.signatures[tier] = C.choices.find(
        (c) => c.id === d.classId,
      ).signatures[tier][0];
  }
  return result;
}

test("old Atlas saves migrate current, benched and fallen heroes once, preserving wounds and spent points", () => {
  const g = new Game(R, C);
  g.fresh(company.map((d) => trained(d, 100)));
  g.pause();
  const saved = g.snapshot();
  const dead = structuredClone(saved.party[0]);
  dead.heroId = "memorial-copy";
  Object.assign(dead.survival, { status: "dead", hp: 0 });
  saved.fallenHeroes.push({
    heroId: dead.heroId,
    hero: dead,
    depth: 3,
    expedition: 1,
  });
  const reserve = structuredClone(saved.party[0]);
  reserve.heroId = "reserve-copy";
  saved.reserve.push(reserve);
  for (const [h, hp, sp] of [
    [saved.party[0], 35, 10],
    [reserve, 1, 0],
    [dead, 0, 0],
  ]) {
    delete h.vitalGrowthVersion;
    Object.assign(h.survival, { maxHp: 70, hp }); // 72 old maximum, minus two permanent HP.
    h.sp = sp;
  }
  g.load(saved, { resume: false });
  assert.equal(g.party[0].survival.maxHp, 34);
  assert.equal(g.party[0].survival.hp, 17);
  assert.equal(g.party[0].sp, 5);
  assert.equal(g.campaign.reserve[0].survival.hp, 1);
  assert.equal(g.campaign.fallenHeroes[0].hero.survival.hp, 0);
  assert.equal(g.party[0].xp, digitalXPForLevel(100));
  const second = new Game(R, C);
  second.load(g.snapshot(), { resume: false });
  assert.deepEqual(second.party[0].survival, g.party[0].survival);
  assert.equal(second.party[0].sp, g.party[0].sp);
});

test("all 58 species have compatible trait pairs and seeded variants fit the room budget", () => {
  assert.deepEqual(
    Object.keys(SPECIES_TRAITS).sort(),
    Object.keys(CREATURE_ROSTER).sort(),
  );
  const seen = new Set();
  for (const card of C.creatures.creatures.filter(
    (c) => CREATURE_ROSTER[c.id],
  )) {
    const e = creatureInstance(card, new Random(3), 35, 100, Infinity, true);
    assert.equal(new Set(e.traits).size, 2);
    for (const id of e.traits) {
      seen.add(id);
      assert.ok(
        !card.immunities
          .map((s) => s.toLowerCase())
          .includes(CREATURE_TRAITS[id].weak),
      );
    }
    assert.ok(e.maxHp >= card.hp.max && e.maxHp <= card.hp.max + 6);
    assert.ok(e.cv > card.cv);
  }
  assert.deepEqual([...seen].sort(), Object.keys(CREATURE_TRAITS).sort());
  for (const [level, depth] of [
    [1, 1],
    [25, 5],
    [50, 10],
    [75, 20],
    [100, 35],
  ]) {
    let modified = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const build = () => {
        const map = generate(seed, depth);
        populateEncounters(
          map,
          C.creatures,
          Array(4).fill(1 + Math.floor((level - 1) / 11)),
          "standard",
          level,
        );
        return map;
      };
      const map = build();
      assert.deepEqual(map.enemies, build().enemies);
      for (const enc of map.encounters) {
        const members = map.enemies.filter((e) => e.group === enc.group);
        assert.ok(members.filter((e) => BOSSES.includes(e.type)).length <= 1);
        assert.equal(
          enc.actual,
          members.reduce((sum, e) => sum + e.cv, 0),
        );
        if (!members.some((e) => e.boss || e.vaultKeeper))
          assert.ok(enc.actual <= enc.target);
        modified += members.filter((e) => e.traits?.length).length;
      }
    }
    assert.equal(modified > 0, depth > 2);
  }
});

test("variant counters change real defense rolls, resistance, movement and stability", () => {
  const g = arena(),
    h = g.active,
    e = g.enemies[0],
    ally = g.party[1];
  Object.assign(h, { x: 4, z: 4 });
  Object.assign(e, { x: 3, z: 4 });
  g.party.slice(1).forEach((a, i) => Object.assign(a, { x: 8 + i, z: 8 }));
  const other = { ...e, id: "other", x: 5 };
  g.enemies = [e, other];
  const banes = () =>
    g
      .creatureAttackModifiers(e, h)
      .filter((s) => s.kind === "bane")
      .reduce((n, s) => n + s.amount, 0);
  const ordinary = banes();
  e.traits = ["flanker", "stalker"];
  assert.equal(banes(), ordinary + 2);
  other.z = 6;
  ally.x = 4;
  ally.z = 5;
  assert.equal(banes(), ordinary);
  e.traits = ["bloodhound"];
  h.survival.hp = 1;
  assert.equal(banes(), ordinary + 1);
  h.survival.hp = h.survival.maxHp;
  assert.equal(banes(), ordinary);
  const speed = g.enemySpeed(e);
  e.traits = ["braced"];
  assert.equal(g.enemySpeed(e), speed - 1);
  e.traits = ["fleet"];
  assert.equal(g.enemySpeed(e), speed + 1);
  const armor = C.creatures.creatures.find(
    (c) => c.id === "creature-animated-armor",
  );
  Object.assign(
    e,
    creatureInstance(armor, new Random(4), 30, 100, Infinity, true),
  );
  assert.equal(e.stability, armor.defenses.stability + 1);
  const hit = (type) =>
    deedsDamage({
      components: [{ type, amount: 8 }],
      resistances: g.creatureResistances(e),
      weaknesses: g.creatureWeaknesses(e),
    }).total;
  const physical = hit("physical"),
    lightning = hit("lightning");
  delete e.traits;
  assert.ok(physical < hit("physical"));
  assert.ok(lightning > hit("lightning"));
});

test("an Atlas floor and camp use the living party and loading keeps actual variants", () => {
  const g = new Game(R, C);
  g.fresh(company.map((d) => trained(d, 100)));
  g.pause();
  g.campaign.depth = 25;
  g.newFloor();
  const combatant = g.enemies.find((e) => e.traits?.length);
  assert.ok(combatant);
  const copy = new Game(R, C);
  copy.load(g.snapshot(), { resume: false });
  assert.deepEqual(
    copy.enemies.find((e) => e.id === combatant.id).traits,
    combatant.traits,
  );
  g.campaign.camp = { ...g.map.start, elapsed: 1 };
  const wanderers = Array.from({ length: 20 }, (_, i) =>
    g.campWanderers(new Random(i)),
  ).flat();
  assert.ok(wanderers.some((e) => e.traits?.length));
  assert.ok(wanderers.every((e) => e.cv <= 30));
  assert.equal(
    atlasPartyLevel([
      { draft: trained(company[0], 1), survival: { status: "active" } },
      { draft: trained(company[1], 100), survival: { status: "dead" } },
    ]),
    1,
  );
});
