// Headless player for the released game. One JSON record per seed, including failures.
import assert from "node:assert/strict";
import { C, R } from "../tests/forge-fixture.mjs";
import { drafts } from "../tests/game-fixture.mjs";
import { Game } from "../src/core/game.mjs";
import { forgeStartingDrafts } from "../src/core/forge-presets.mjs";
import { forgeRequirements } from "../src/core/forge.mjs";
import { FORGE_NODE } from "../src/core/forge-catalog.mjs";
import {
  Random,
  distance,
  key,
  neighbors,
  lineOfSight,
} from "../src/core/dungeon.mjs";
import { BASIC_SUPPLIES } from "../src/core/supply-stock.mjs";
const routes = { 1: 1, 50: 11, 100: 26 };
const [level = 1, seed = 1, floors = 5] = process.argv.slice(2, 5).map(Number);
const policy = process.argv[5] ?? "press";
assert.ok(["press", "ready"].includes(policy));
assert.ok(
  Object.hasOwn(routes, level) &&
    Number.isSafeInteger(seed) &&
    floors >= 1 &&
    floors <= 10,
);
const rng = new Random(seed * 7919 + 3127);
Math.random = () => rng.next(); // Each CLI invocation is an isolated process.
const g = new Game(R, C);
const company = forgeStartingDrafts(drafts, C);
const builds = [
  ["arm:arms:bladework", "arm:armor:harness", "arm:guard:shieldwork"],
  ["arm:marksmanship:precision", "arm:wilderness:tracking"],
  [
    "book:restoration",
    "arm:medicine:first-aid",
    "arm:spellcraft:soul-capacity",
  ],
  ["book:flame", "arm:spellcraft:soul-capacity", "book:detection"],
];
for (const [index, d] of company.entries()) {
  d.progression.level = level;
  for (const [tier, minimum] of [
    [3, 23],
    [7, 67],
  ])
    if (level >= minimum)
      d.signatures[tier] = C.choices.find((c) => c.id === d.classId).signatures[
        tier
      ][0];
  for (const path of builds[index]) {
    for (const id of [
      FORGE_NODE["study:" + path.split(":")[1]]?.id,
      ...Array.from({ length: 7 }, (_, i) => path + ":" + (i + 1)),
    ].filter(Boolean)) {
      const n = FORGE_NODE[id];
      if (!d.forge.nodes.includes(id) && !forgeRequirements(n, d, C).length)
        d.forge.nodes.push(id);
    }
  }
}
g.fresh(company);
const medic = g.party[2];
for (const item of medic.preview.inventory.items.filter((i) => i.held))
  g.equip(2, item.instanceId, "stow");
g.campaign.seed = seed;
g.campaign.depth = routes[level];
g.descend();
g.resume();
const result = {
  level,
  seed,
  policy,
  builds: g.party.map((h) => ({
    name: h.name,
    hp: h.survival.maxHp,
    sp: h.preview.summary.maximumSp,
    studies: h.draft.forge.nodes,
  })),
  floors: [],
};
let row,
  state,
  operations = 0;
const ratio = (h) => h.survival.hp / h.survival.maxHp;
const living = () => g.party.filter((h) => h.survival.status !== "dead");
function sums() {
  return [
    g.party.reduce((s, h) => s + h.survival.hp, 0),
    g.party.reduce((s, h) => s + h.sp, 0),
  ];
}
function snapshot() {
  return {
    experience: g.party.map(h=>({xp:h.xp,earnedLevel:h.earnedLevel})),
    vitals: g.party.map((h) => [h.survival.hp, h.sp, h.survival.gritAvailable]),
    stores: Object.fromEntries(
      BASIC_SUPPLIES.map((s) => [
        s.id,
        g
          .supplyRows()
          .filter((r) => r.supply === s.id && r.itemId)
          .map((r) => r.before),
      ]),
    ),
    seconds: g.clock().seconds,
  };
}
const advanceTime = g.advanceTime.bind(g);
g.advanceTime = (seconds, options = {}) => {
  if (
    row &&
    ["exploration", "combat"].includes(g.mode) &&
    !options.sleeping &&
    !options.sleepingHeroes
  )
    row.awakeSeconds += seconds;
  return advanceTime(seconds, options);
};
const originalSupply = g.checkSupply.bind(g);
g.checkSupply = (h, item, purpose, retained) => {
  const before = g.supplyValue(h, item),
    r = originalSupply(h, item, purpose, retained);
  const k =
    BASIC_SUPPLIES.find((s) => s.item === item.catalogId)?.id ?? item.catalogId;
  const counts = (row.supplies[k] ??= [0, 0, 0]);
  counts[0]++;
  counts[1] += Number(r.after < before);
  counts[2] += Number(r.exhausted);
  return r;
};
const awardEncounter = g.awardEncounterXP.bind(g);
g.awardEncounterXP = (ids) => {
  row.beforeVictoryRecovery.push(g.party.map((h) => h.sp));
  return awardEncounter(ids);
};
const originalPower = g.usePower.bind(g);
g.usePower = (id, ...args) => {
  const h = g.active,
    before = h.sp;
  const r = originalPower(id, ...args);
  row.spSpent += Math.max(0, before - h.sp);
  return r;
};
const here = (p) => key(p.x, p.z);
function observe() {
  const [hp, sp] = sums();
  row.lowHP = Math.min(row.lowHP, hp);
  row.lowSP = Math.min(row.lowSP, sp);
  row.weakest = Math.min(row.weakest, ...g.party.map(ratio));
}
function prompts() {
  for (let i = 0; i < 40; i++) {
    if (g.woundNotices?.length) g.acknowledgeWound({ x: 1, z: 0 });
    else if (g.pendingDefense) g.resolveReaction(true);
    else if (g.pendingProvocation) g.resolveOpportunity(true);
    else if (g.pendingCue) g.resolveCue();
    else if (g.pendingMovement) g.confirmMovement();
    else break;
  }
  for (const n of [...(g.campaign.supplyNotices ?? [])])
    g.acknowledgeSupply(n.id);
}
function walk(to) {
  if (!g.move(to) && !g.paths.size && !g.pendingMovement) return;
  prompts();
  for (
    let i = 0;
    i < 100 && [...g.paths.values()].some((p) => p.length) && !g.busy;
    i++
  ) {
    g.step();
    prompts();
  }
}
function distances(to) {
  const todo = [to],
    seen = new Map([[here(to), 0]]);
  for (let i = 0; i < todo.length; i++)
    for (const p of neighbors(g.map, todo[i], new Set())) {
      const k = here(p);
      if (seen.has(k)) continue;
      seen.set(k, seen.get(here(todo[i])) + 1);
      todo.push(p);
    }
  return seen;
}
function enemies() {
  return g.enemies.filter(
    (e) =>
      e.hp > 0 &&
      g.encounter?.roster.some((p) => p.id === e.id && !p.withdrawn),
  );
}
function bestAction(h, foes) {
  let best = null;
  const candidates = g.availableActions(h);
  for (const { id } of candidates) {
    const s = g.powerSpec(id, h);
    if (
      !s?.effects ||
      !["main", "maneuver"].includes(s.category ?? "main") ||
      g.powerReason(id, h)
    )
      continue;
    const heal = s.effects.find((v) => v.kind === "heal");
    const damage = s.effects.find((v) => v.kind === "damage");
    const cleanse = s.effects.find((e) => e.kind === "cleanse");
    if (!heal && !damage && !cleanse) continue;
    const targets = heal || cleanse ? living() : foes;
    for (const t of targets) {
      if (damage && !g.heroCanSee(h, t)) continue;
      let plan;
      try {
        plan = g.powerPlan(id, t.id, h);
      } catch {
        continue;
      }
      const amount = (effect) =>
        Array.isArray(effect.amount)
          ? effect.amount[1]
          : Number(effect.amount ?? 1);
      let score;
      if (heal || cleanse) {
        if (
          !["ally", "self"].includes(s.target) ||
          !plan.recipients.includes(t)
        )
          continue;
        const removed = cleanse
          ? t.conditions
              .filter(
                (c) =>
                  c.persistence === "temporary" && cleanse.keys.includes(c.key),
              )
              .reduce((n, c) => n + c.rating, 0)
          : 0;
        if (!removed && (!heal || ratio(t) >= 0.79)) continue;
        score =
          Math.min(removed, Number(cleanse?.amount ?? 0)) * 2.5 +
          (heal
            ? Math.min(t.survival.maxHp - t.survival.hp, amount(heal))
            : 0) *
            (ratio(t) < 0.48 ? 3 : 1.2) +
          (t.survival.hp === 0 ? 15 : 0);
      } else {
        if (
          !["ground", "enemy", "self"].includes(s.target) ||
          plan.recipients.some((a) => a.survival) ||
          !plan.recipients.includes(t)
        )
          continue;
        score = plan.recipients.reduce(
          (n, a) =>
            n +
            Math.min(a.hp, amount(damage)) +
            (a.hp <= amount(damage) ? 5 : 0),
          0,
        );
        score += s.effects.some((e) => e.kind === "condition") ? 1.7 : 0;
        score += 1 - t.hp / t.maxHp;
      }
      score -= 0.65 * (s.spCost ?? 0);
      if (!best || best.score < score) best = { id, t, score };
    }
  }
  return best;
}
function heroTurn() {
  const h = g.active;
  if (!g.encounter.current) {
    const count = Math.min(
      3,
      Math.max(g.restrictions(h).dazed, g.restrictions(h).grappled),
    );
    g.beginHero(["main", "maneuver", "reaction"].slice(0, 3 - count));
  }
  if (
    ["dying", "stable"].includes(h.survival.status) &&
    h.survival.gritAvailable > 0
  )
    g.useGrit(h);
  if (h.survival.status === "dying" && h.survival.due === h.survival.ownTurn) {
    g.survivalChoice("roll");
  }
  if (
    g.canAct(h) &&
    h.conditions.some((c) => c.key === "prone") &&
    g.movementLeft() >= 2
  ) {
    g.stand();
    prompts();
  }
  if (g.canAct(h) && h === g.party[2] && !h.torch.held && !g.torchReason(2)) {
    g.toggleTorch(2);
    prompts();
  }
  let moved = false;
  for (
    let i = 0;
    i < 4 && g.mode === "combat" && g.encounter.current === h.id && g.canAct(h);
    i++
  ) {
    const foes = enemies().sort(
      (a, b) => distance(h, a) - distance(h, b) || a.hp - b.hp,
    );
    const action = bestAction(h, foes);
    if (action) {
      g.usePower(action.id, action.t.id);
      prompts();
      continue;
    }
    if (moved || !foes.length || !g.movementLeft()) break;
    moved = true;
    const target = foes[0],
      dist = distances(target);
    const ranged =
      h === g.party[3] ||
      (h === g.party[1] && g.supplyItem(h, "item-ammunition-bundle"));
    const range = ranged && g.heroCanSee(h, target) ? 4 : 1;
    const score = (p) =>
      (dist.get(here(p)) ?? 999) +
      Math.max(0, range - distance(p, target)) * (ranged ? 1.5 : 0) +
      (lineOfSight(g.map, p, target) ? 0 : 5) +
      0.04 * (p.cost ?? 0);
    const occupied = g.occupied(h.id);
    const dest = g
      .movementRange()
      .filter((p) => distance(h, p) > 0 && !occupied.has(here(p)))
      .sort((a, b) => score(a) - score(b))[0];
    if (!dest || score(dest) >= score(h)) break;
    walk(dest);
  }
  if (g.mode === "combat" && g.encounter.current === h.id) {
    prompts();
    g.endTurn();
  }
}
function combat() {
  row.fights++;
  const encounter = g.encounter;
  let maxRound = 1;
  for (let i = 0; i < 800 && g.mode === "combat"; i++) {
    prompts();
    observe();
    if (g.mode !== "combat") break;
    maxRound = Math.max(maxRound, g.encounter.round);
    if (maxRound > 45) {
      row.rounds += maxRound;
      row.standoff = {
        heroes: g.party.map((h) => [h.name, h.x, h.z, h.survival.status]),
        foes: enemies().map((e) => [e.name, e.x, e.z, e.hp]),
        log: g.log.slice(-4),
      };
      return "combat turn limit";
    }
    if (living().length < 4) {
      row.rounds += maxRound;
      return "hero lost";
    }
    if (g.encounter.nextSide === "opposition") {
      // Run the scheduled animation callback immediately using the same game rules.
      clearTimeout(g.enemyTimer);
      g.enemyTimer = null;
      g.enemyTurn();
      g.busy =
        !!g.pendingDefense ||
        !!g.pendingProvocation ||
        (g.mode === "combat" && g.encounter.nextSide === "opposition");
    } else {
      g.busy = false;
      heroTurn();
    }
  }
  row.rounds += maxRound;
  if (g.mode === "combat") return "combat operation limit";
  if (g.mode === "defeat" || living().length < 4) return "hero lost";
  row.afterFights.push(g.party.map((h) => [h.survival.hp, h.sp]));
  assert.ok(encounter);
  return null;
}

function loot() {
  for (const c of g
    .worldInteractions()
    .filter((i) => i.kind === "coffer" && g.interactionNear(i))) {
    if (
      c.source.guardBossId &&
      g.enemies.some((e) => e.id === c.source.guardBossId && e.hp > 0)
    )
      continue;
    if (!c.opened && !g.interactionReason(c)) g.interact(c.id);
    for (const item of [...(c.source.items ?? [])]) {
      const spec = BASIC_SUPPLIES.find((s) => s.item === item.catalogId);
      if (!spec && !R.HEALING_POTION_IDS.includes(item.catalogId)) continue;
      const recipient =
        spec?.id === "arrows"
          ? 1
          : !spec || spec.id === "dressings"
            ? 2
            : g.party.findIndex((h) => g.canAct(h));
      if (recipient >= 0 && g.canAct(g.party[recipient]))
        g.takeTreasure(c.id, item.instanceId, recipient);
    }
  }
}
function reason() {
  if (
    g.party.some((h) => ratio(h) < 0.4) ||
    g.party.reduce((s, h) => s + ratio(h), 0) < 2.5
  )
    return "injury";
  const casters = g.party.slice(2);
  if (
    policy === "press"
      ? casters.every((h) => h.sp < 2)
      : casters.some(
          (h) => h.sp < Math.max(2, h.preview.summary.maximumSp * 0.25),
        )
  )
    return "spell points";
  if (!g.supplyItem(g.party[1], "item-ammunition-bundle")) return "arrows";
  if (g.party.some((h) => g.needs(h).fatigue > 0)) return "fatigue";
  return null;
}
function firstAid() {
  const medic = g.party[2];
  if (!g.canAct(medic)) return;
  for (const h of living().filter(
    (h) =>
      ratio(h) < 0.55 &&
      !h.firstAidSpent &&
      distance(medic, h) <= g.touchRange(medic),
  )) {
    if (
      g.campMedicalSupply("item-field-dressing") &&
      !g.sleepReason().startsWith("Enemies")
    )
      g.firstAid(medic, h);
  }
}
function fieldCare() {
  const medic = g.party[2];
  if (!g.canAct(medic)) return;
  g.select(2);
  for (const patient of living().filter((h) => ratio(h) < 0.5)) {
    const owner = g.party.find(
      (h) =>
        g.canAct(h) &&
        g.freeHands(h) > 0 &&
        distance(h, patient) <= g.touchRange(h) &&
        h.preview.inventory.items.some(
          (i) =>
            i.carried &&
            R.HEALING_POTION_IDS.includes(i.catalogId) &&
            g.supplyValue(h, i) > 0,
        ),
    );
    const bottle = owner?.preview.inventory.items.find(
      (i) =>
        i.carried &&
        R.HEALING_POTION_IDS.includes(i.catalogId) &&
        g.supplyValue(owner, i) > 0,
    );
    if (bottle)
      g.drinkPotion(g.party.indexOf(owner), bottle.instanceId, patient.id);
  }
  for (let pass = 0; pass < 12; pass++) {
    let best;
    for (const { id } of g.availableActions(medic)) {
      const spec = g.powerSpec(id, medic);
      if (!spec?.field || spec.target !== "ally" || g.powerReason(id, medic))
        continue;
      const heal = spec.effects.find((e) => e.kind === "heal"),
        cleanse = spec.effects.find((e) => e.kind === "cleanse");
      if (!heal && !cleanse) continue;
      for (const h of living()) {
        const removed = cleanse
          ? h.conditions.filter(
              (c) =>
                c.persistence === "temporary" &&
                cleanse.keys.includes(c.key) &&
                c.rating > 0,
            ).length
          : 0;
        if (!removed && (!heal || ratio(h) >= 0.68)) continue;
        try {
          g.powerPlan(id, h.id, medic);
        } catch {
          continue;
        }
        const score =
          12 * removed +
          (heal
            ? Math.min(h.survival.maxHp - h.survival.hp, heal.amount?.[1] ?? 0)
            : 0) -
          (spec.spCost ?? 0);
        if (score > 0 && (!best || score > best.score)) best = { id, h, score };
      }
    }
    if (!best) break;
    g.usePower(best.id, best.h.id);
  }
  g.select(0);
}
function light() {
  if (
    g.party.some((h) => h.torch.held && g.supplyItem(h, "item-lighting-bundle"))
  )
    return;
  const i = g.party.findIndex((h, i) => !h.torch.held && !g.torchReason(i));
  if (i >= 0) g.toggleTorch(i);
}
function makeCamp(why) {
  const before = snapshot();
  const duties = [
    ["guard", "guard"],
    ["arrows", "arrows"],
    ["dressings", "cook"],
    ["water", "torches"],
  ];
  const entry = { why, before };
  row.camps.push(entry);
  const archer = g.party[1].heroId;
  const quiver = { heroId: archer };
  g.startCamp(
    Object.fromEntries(g.party.map((h, i) => [h.heroId, duties[i]])),
    8,
    { [archer]: [quiver, quiver] },
  );
  for (let i = 0; i < 8; i++) {
    const event = g.campHour();
    if (event.interrupted) {
      entry.interrupted = true;
      break;
    }
    if (event.complete) {
      entry.completed = true;
      break;
    }
  }
  entry.after = snapshot();
  if (entry.interrupted) {
    const terminal = combat();
    if (terminal) return terminal;
    g.breakCamp();
  }
  return null;
}
function baseVisit() {
  const entry = {
    why: state.returning,
    before: snapshot(),
    bank: g.campaign.bank,
  };
  g.extract();
  row.town.push(entry);
  fieldCare();
  for (let i = 0; i < 32; i++) {
    if (
      g.party.every(
        (h) =>
          ratio(h) >= 1 &&
          h.sp === h.preview.summary.maximumSp &&
          !g.needs(h).fatigue,
      )
    )
      break;
    if (g.sleepReason()) break;
    g.sleepHour();
  }
  const plan = g.departurePlan(8);
  if (!plan.reason) g.restockParty(8, plan.fingerprint);
  else {
    // Spend limited cash on the actual user's quiver first; smaller refills remain useful.
    const archer = g.party[1].heroId;
    const rows = g
      .supplyRows()
      .filter(
        (r) =>
          r.before < 8 &&
          (r.itemId || (r.hero === archer && r.supply === "arrows")),
      );
    const priority = (r) => Number(r.hero === archer && r.supply === "arrows");
    for (const ref of rows.sort((a, b) => priority(b) - priority(a))) {
      for (const die of [8, 6, 4].filter((d) => d > ref.before)) {
        const q = g.townRestockPlan(ref, die);
        if (!q.reason && q.price <= g.campaign.bank) {
          g.restockInTown(ref, die);
          break;
        }
      }
    }
  }
  entry.after = snapshot();
  entry.balance = g.campaign.bank;
  if (reason()) {
    entry.remaining = reason();
    entry.block = g.sleepReason() || g.departurePlan(8).reason;
    return "town unable to restore party";
  }
  state.returning = null;
  state.restedAtFight = -1;
  g.descend();
  return null;
}
function travel(to) {
  let leader = g.party.find((h) => h.id === g.campaign.order[0]);
  if (!g.canAct(leader)) {
    leader = g.party.find((h) => g.canAct(h));
    if (!leader) return false;
    g.setFormation(g.campaign.formation, [
      leader.id,
      ...g.campaign.order.filter((id) => id !== leader.id),
    ]);
  }
  const d = distances(to);
  const seen = state.visits,
    k = here(leader) + "|" + here(to);
  const visit = seen.get(k) ?? 0;
  seen.set(k, visit + 1);
  // Click towards the stair or guardian. In narrow corridors occupied creatures may block a direct route.
  const options = Object.values(g.map.tiles).filter(
    (p) =>
      !g.map.obstacles[here(p)] &&
      !g.enemies.some((e) => e.hp > 0 && distance(e, p) === 0) &&
      distance(leader, p) > 0,
  );
  options.sort(
    (a, b) =>
      (d.get(here(a)) ?? 999) - (d.get(here(b)) ?? 999) ||
      distance(leader, a) - distance(leader, b),
  );
  let count = 0,
    fallback;
  for (const p of options) {
    if (!g.route(p).length) continue;
    fallback ??= p;
    if (count++ < Math.min(visit, 12)) continue;
    walk(p);
    return true;
  }
  if (fallback) {
    walk(fallback);
    return true;
  }
  return false;
}
function runFloor() {
  const entered = snapshot(),
    [hp, sp] = sums();
  row = {
    depth: g.campaign.depth,
    entered,
    lowHP: hp,
    lowSP: sp,
    weakest: 1,
    fights: 0,
    rounds: 0,
    spSpent: 0,
    awakeSeconds: 0,
    afterFights: [],
    beforeVictoryRecovery: [],
    supplies: {},
    camps: [],
    town: [],
  };
  result.floors.push(row);
  state = { visits: new Map(), restedAtFight: -1, returning: null };
  for (let i = 0; i < 300; i++) {
    operations++;
    observe();
    prompts();
    if (living().length < 4 || g.mode === "defeat") return "hero lost";
    if (g.mode === "combat") {
      const stop = combat();
      if (stop) return stop;
      continue;
    }
    assert.equal(g.mode, "exploration");
    g.select(0);
    light();
    loot();
    firstAid();
    fieldCare();
    const why = reason();
    if (!state.returning && why) {
      if (
        g.sleepReason().startsWith("Enemies are too close") &&
        distance(g.party[0], g.map.start) > 3
      ) {
        if (!travel(g.map.start)) return "route blocked";
        continue;
      }
      if (state.restedAtFight === row.fights || g.sleepReason())
        state.returning = why;
      else {
        const stop = makeCamp(why);
        if (stop) return stop;
        state.restedAtFight = row.fights;
        continue;
      }
    }
    if (state.returning) {
      if (
        g.party.every(
          (h) =>
            h.survival.status !== "active" || distance(h, g.map.start) <= 3,
        )
      ) {
        const stop = baseVisit();
        if (stop) return stop;
      } else if (!travel(g.map.start)) return "route blocked";
      continue;
    }
    const boss = g.enemies.find((e) => e.boss && e.hp > 0);
    if (
      !boss &&
      g.party.every(
        (h) => h.survival.status !== "active" || distance(h, g.map.exit) <= 3,
      )
    ) {
      row.end = snapshot();
      row.cleared = true;
      g.deeper();
      return null;
    }
    if (!travel(boss ?? g.map.exit)) return "route blocked";
  }
  return "navigation limit";
}
try {
  for (let i = 0; i < floors; i++) {
    const stop = runFloor();
    if (stop) {
      result.stop = stop;
      row.end = snapshot();
      break;
    }
  }
  result.stop ??= "finished";
  console.log(JSON.stringify(result));
} catch (e) {
  if (
    row &&
    ["Invalid damage component.", "Choose a unit grid direction."].includes(
      e.message,
    )
  ) {
    result.stop = "game error";
    result.error = e.message;
    row.end = snapshot();
    console.log(JSON.stringify(result));
  } else {
    console.error(
      JSON.stringify({
        level,
        seed,
        depth: g.campaign.depth,
        mode: g.mode,
        round: g.encounter?.round,
        operations,
        log: g.log.slice(-5),
      }),
    );
    throw e;
  }
} finally {
  g.pause();
}
