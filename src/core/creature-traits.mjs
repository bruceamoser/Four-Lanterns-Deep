import { linearHero, rulesLevel } from "./deeds-development.mjs";
import { distance } from "./dungeon.mjs";

export const CREATURE_TRAITS = {
  flanker: {
    name: "Flanker",
    detail:
      "Defend with one extra bane when two enemies stand on opposite sides of you. Back against a wall or break their line.",
  },
  stalker: {
    name: "Stalker",
    detail:
      "An isolated target defends with one extra bane. Keep a companion with HP remaining adjacent.",
  },
  bloodhound: {
    name: "Bloodscent",
    detail:
      "A target at half health or below defends with one extra bane. Heal or screen a wounded companion.",
  },
  fleet: {
    name: "Fleet",
    detail:
      "Moves one extra square. Stability drops by one, to a minimum of zero. Try a shove.",
    speed: 1,
    stability: -1,
  },
  braced: {
    name: "Braced",
    detail:
      "Gains one stability and moves one fewer square. Keep your distance.",
    speed: -1,
    stability: 1,
  },
  plated: {
    name: "Plated",
    detail:
      "Has extra physical resistance and is more vulnerable to lightning.",
    resist: "physical",
    weak: "lightning",
  },
  cinder: {
    name: "Cinder-veined",
    detail: "Resists fire and takes extra cold damage.",
    resist: "fire",
    weak: "cold",
  },
  rime: {
    name: "Rimebound",
    detail: "Resists cold and takes extra fire damage.",
    resist: "cold",
    weak: "fire",
  },
  veiled: {
    name: "Veiled",
    detail: "Resists mental damage and takes extra radiant damage.",
    resist: "mental",
    weak: "radiant",
  },
};

// Select from an authored pool for this species. An ordinary wolf cannot roll plate or fire.
const families = [
  [
    "flanker fleet",
    "bone-archer road-bandit bandit-bow masked-duelist goblin-scrapper goblin-spearhand orc-outrider hobgoblin-longbow giant-rat wolf",
  ],
  [
    "fleet stalker",
    "goblin-smoke-slinger kobold-trapkeeper kobold-tunnel-scout cave-bat giant-spider wererat clockwork-scout air-elemental",
  ],
  [
    "braced plated",
    "bone-sentry skeleton-champion barrow-guard shield-soldier hobgoblin-shieldguard animated-armor animated-statue stone-knuckle",
  ],
  [
    "braced flanker",
    "goblin-boss orc-shieldbreaker orc-warcaller hobgoblin-marshal clay-helper",
  ],
  [
    "veiled stalker",
    "grave-cultist hedge-sorcerer goblin-rattlechanter grave-wisp shadow wraith tomb-sage",
  ],
  ["bloodhound flanker", "dire-wolf werewolf crypt-ghoul ghast"],
  ["bloodhound braced", "werebear plague-zombie mire-ooze"],
  ["veiled bloodhound", "wight death-knight"],
  [
    "cinder fleet",
    "goblin-firestarter kobold-emberkeeper emberling cinder-strider cinder-imp",
  ],
  ["cinder bloodhound", "hell-hound ash-demon horned-devil"],
  ["rime bloodhound", "winter-wolf"],
  ["rime braced", "icebound-warden glass-sentinel"],
];
export const SPECIES_TRAITS = Object.fromEntries(
  families.flatMap(([traits, species]) =>
    species.split(" ").map((id) => ["creature-" + id, traits.split(" ")]),
  ),
);

export function atlasPartyLevel(party) {
  const living = party.filter((h) => h.survival.status !== "dead");
  if (!living.some((h) => linearHero(h.draft))) return null;
  return (
    living.reduce(
      (sum, h) =>
        sum +
        (linearHero(h.draft)
          ? h.draft.progression.level
          : 1 + 11 * (Math.min(10, rulesLevel(h.draft)) - 1)),
      0,
    ) / living.length
  );
}

export function creatureInstance(
  card,
  rng,
  depth,
  level,
  allowance = Infinity,
  guardian = false,
) {
  const traits = [];
  const pool = SPECIES_TRAITS[card.id] ?? [];
  const pressure = Math.min(depth - 2, 1 + Math.floor((level ?? 1) / 5));
  if (
    level != null &&
    pressure > 0 &&
    pool.length &&
    (guardian || rng.int(1, 100) <= Math.min(65, 17 + 4 * pressure))
  ) {
    const surcharge = Math.max(1, Math.ceil(card.cv * 0.15));
    if (card.cv + surcharge <= allowance) {
      traits.push(pool[rng.int(0, pool.length - 1)]);
      if (
        pool.length > 1 &&
        pressure >= 8 &&
        card.cv + 2 * surcharge <= allowance &&
        (guardian || rng.int(1, 100) <= Math.min(35, 5 + pressure))
      )
        traits.push(...pool.filter((id) => id !== traits[0]).slice(0, 1));
    }
  }
  const maxHp =
    card.hp.max + Math.min(6, Math.floor(card.hp.max * traits.length * 0.08));
  const stability = traits.reduce(
    (n, id) => n + (CREATURE_TRAITS[id].stability ?? 0),
    card.defenses.stability,
  );
  return {
    type: card.id,
    name: card.name,
    hp: maxHp,
    maxHp,
    cv: card.cv + traits.length * Math.max(1, Math.ceil(card.cv * 0.15)),
    stability: Math.max(0, stability),
    conditions: [],
    ammunition: 6,
    ...(traits.length ? { traits } : {}),
  };
}

export function traitSpeed(enemy) {
  return (enemy.traits ?? []).reduce(
    (n, id) => n + (CREATURE_TRAITS[id]?.speed ?? 0),
    0,
  );
}
export function traitDefenses(base, enemy, field) {
  for (const id of enemy.traits ?? []) {
    const type = CREATURE_TRAITS[id]?.[field];
    if (!type) continue;
    const prior = Math.max(
      0,
      ...base.filter((r) => r.type === type).map((r) => r.value),
    );
    base.push({ type, value: Math.min(3, prior + (field === "weak" ? 2 : 1)) });
  }
  return base;
}
export function traitAttackBanes(game, enemy, target, position = enemy) {
  const has = (id) => enemy.traits?.includes(id);
  let banes = 0;
  if (
    has("bloodhound") &&
    (target.survival?.hp ?? target.hp) * 2 <=
      (target.survival?.maxHp ?? target.maxHp)
  )
    banes++;
  if (has("stalker")) {
    const nearby = target.survival
      ? game.party.some(
          (h) => h !== target && h.survival.hp > 0 && distance(h, target) <= 1,
        )
      : game.enemies.some(
          (e) =>
            e !== target &&
            e !== enemy &&
            game.enemyCapable(e) &&
            distance(e, target) <= 1,
        );
    if (!nearby) banes++;
  }
  if (
    has("flanker") &&
    distance(position, target) === 1 &&
    game.enemies.some(
      (e) =>
        e !== enemy &&
        e.hp > 0 &&
        game.enemyCapable(e) &&
        e.x === 2 * target.x - position.x &&
        e.z === 2 * target.z - position.z,
    )
  )
    banes++;
  return banes;
}
