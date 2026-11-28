// Class prices and ancestry contributions from Deeds of Legend 44ef046, design/classes and design/ancestries.
export const DEEDS_CLASSES = {
  "class-arcanist": {
    hp: 1,
    casting: "knowledge",
    minimum: ["agility", "knowledge"],
    prices: {
      elements: 1,
      force: 1,
      spellcraft: 1,
      scholarship: 2,
      divination: 2,
      invocation: 2,
      wards: 2,
      arms: 3,
      armor: 3,
      guard: 3,
      marksmanship: 3,
      athletics: 3,
      subterfuge: 3,
      wilderness: 3,
      medicine: 3,
      craft: 3,
      influence: 3,
      life: 3,
      mentalism: 3,
      fencing: 3,
      tactics: 3,
    },
  },
  "class-blade": {
    hp: 2,
    casting: "knowledge",
    minimum: ["agility", "brawn"],
    prices: {
      arms: 1,
      marksmanship: 1,
      fencing: 1,
      athletics: 2,
      subterfuge: 2,
      tactics: 2,
      armor: 3,
      guard: 3,
      wilderness: 3,
      medicine: 3,
      craft: 3,
      scholarship: 3,
      influence: 3,
      elements: 3,
      life: 3,
      mentalism: 3,
      divination: 3,
      invocation: 3,
      force: 3,
      wards: 3,
      spellcraft: 3,
    },
  },
  "class-intellect": {
    hp: 1,
    casting: "knowledge",
    minimum: ["knowledge", "reason"],
    prices: {
      craft: 1,
      scholarship: 1,
      medicine: 2,
      mentalism: 2,
      divination: 2,
      force: 2,
      spellcraft: 2,
      tactics: 2,
      arms: 3,
      armor: 3,
      guard: 3,
      marksmanship: 3,
      athletics: 3,
      subterfuge: 3,
      wilderness: 3,
      influence: 3,
      elements: 3,
      life: 3,
      invocation: 3,
      wards: 3,
      fencing: 3,
    },
  },
  "class-leader": {
    hp: 2,
    casting: "guile",
    minimum: ["guile", "fortitude"],
    prices: {
      guard: 1,
      influence: 1,
      tactics: 1,
      arms: 2,
      scholarship: 2,
      mentalism: 2,
      wards: 2,
      fencing: 2,
      armor: 3,
      marksmanship: 3,
      athletics: 3,
      subterfuge: 3,
      wilderness: 3,
      medicine: 3,
      craft: 3,
      elements: 3,
      life: 3,
      divination: 3,
      invocation: 3,
      force: 3,
      spellcraft: 3,
    },
  },
  "class-odd": {
    hp: 2,
    casting: "guile",
    minimum: [],
    prices: {
      arms: 2,
      armor: 2,
      guard: 2,
      marksmanship: 2,
      athletics: 2,
      subterfuge: 2,
      wilderness: 2,
      medicine: 2,
      craft: 2,
      scholarship: 2,
      influence: 2,
      elements: 2,
      life: 2,
      mentalism: 2,
      divination: 2,
      invocation: 2,
      force: 2,
      wards: 2,
      spellcraft: 2,
      fencing: 2,
      tactics: 2,
    },
  },
  "class-protector": {
    hp: 3,
    casting: "reason",
    minimum: ["fortitude", "reason"],
    prices: {
      armor: 1,
      guard: 1,
      arms: 2,
      medicine: 2,
      wards: 2,
      fencing: 2,
      tactics: 2,
      marksmanship: 3,
      athletics: 3,
      subterfuge: 3,
      wilderness: 3,
      craft: 3,
      scholarship: 3,
      influence: 3,
      elements: 3,
      life: 3,
      mentalism: 3,
      divination: 3,
      invocation: 3,
      force: 3,
      spellcraft: 3,
    },
  },
  "class-shadow": {
    hp: 2,
    casting: "guile",
    minimum: ["agility", "guile"],
    prices: {
      marksmanship: 1,
      subterfuge: 1,
      athletics: 2,
      mentalism: 2,
      divination: 2,
      fencing: 2,
      arms: 3,
      armor: 3,
      guard: 3,
      wilderness: 3,
      medicine: 3,
      craft: 3,
      scholarship: 3,
      influence: 3,
      elements: 3,
      life: 3,
      invocation: 3,
      force: 3,
      wards: 3,
      spellcraft: 3,
      tactics: 3,
    },
  },
  "class-shepherd": {
    hp: 2,
    casting: "reason",
    minimum: ["reason", "guile"],
    prices: {
      life: 1,
      wards: 1,
      wilderness: 2,
      medicine: 2,
      invocation: 2,
      spellcraft: 2,
      arms: 3,
      armor: 3,
      guard: 3,
      marksmanship: 3,
      athletics: 3,
      subterfuge: 3,
      craft: 3,
      scholarship: 3,
      influence: 3,
      elements: 3,
      mentalism: 3,
      divination: 3,
      force: 3,
      fencing: 3,
      tactics: 3,
    },
  },
  "class-unbalanced": {
    hp: 3,
    casting: "knowledge",
    minimum: ["brawn", "fortitude"],
    prices: {
      arms: 1,
      athletics: 1,
      armor: 2,
      elements: 2,
      guard: 3,
      marksmanship: 3,
      subterfuge: 3,
      wilderness: 3,
      medicine: 3,
      craft: 3,
      scholarship: 3,
      influence: 3,
      life: 3,
      mentalism: 3,
      divination: 3,
      invocation: 3,
      force: 3,
      wards: 3,
      spellcraft: 3,
      fencing: 3,
      tactics: 3,
    },
  },
  "class-warden": {
    hp: 2,
    casting: "knowledge",
    minimum: ["fortitude", "knowledge"],
    prices: {
      marksmanship: 1,
      wilderness: 1,
      arms: 2,
      athletics: 2,
      life: 2,
      divination: 2,
      fencing: 2,
      tactics: 2,
      armor: 3,
      guard: 3,
      subterfuge: 3,
      medicine: 3,
      craft: 3,
      scholarship: 3,
      influence: 3,
      elements: 3,
      mentalism: 3,
      invocation: 3,
      force: 3,
      wards: 3,
      spellcraft: 3,
    },
  },
};
export const DEEDS_ANCESTRIES = {
  "ancestry-deep-dwarf": {
    hp: 2,
    sp: 1,
  },
  "ancestry-gnome": {
    hp: 1,
    sp: 3,
  },
  "ancestry-goblin": {
    hp: 1,
    sp: 1,
  },
  "ancestry-halfling": {
    hp: 1,
    sp: 1,
  },
  "ancestry-high-elf": {
    hp: 2,
    sp: 2,
  },
  "ancestry-dwarf": {
    hp: 3,
    sp: 0,
  },
  "ancestry-human": {
    hp: 2,
    sp: 1,
  },
  "ancestry-oath-bound": {
    hp: 2,
    sp: 2,
  },
  "ancestry-tallfolk": {
    hp: 3,
    sp: 0,
  },
  "ancestry-elf": {
    hp: 2,
    sp: 1,
  },
};

// The dungeon's elemental paths remain separately navigable in the Forge.
const schools = {
  flame: "elements",
  frost: "elements",
  storm: "elements",
  mind: "mentalism",
  calling: "invocation",
  radiance: "wards",
};
export const linearHero = draft => draft?.forge?.version === 3;
export const deedsHero = draft => linearHero(draft) || draft?.forge?.version === 2;
export function rulesLevel(draft) {
  const level = draft?.progression?.level ?? 1;
  return linearHero(draft) ? 1 + Math.floor((level - 1) / 11) : level;
}
export function signatureLevel(draft, tier) {
  return linearHero(draft) ? ({1:1,3:23,7:67})[tier] : Number(tier);
}
export function disciplinePrice(draft, node) {
  if (node?.kind !== "origin" || !deedsHero(draft)) return node?.cost ?? 0;
  return (
    DEEDS_CLASSES[draft.classId]?.prices[
      schools[node.discipline] ?? node.discipline
    ] ?? node.cost
  );
}
export function deedsDP(draft, level = draft.progression?.level ?? 1) {
  const a = draft.attributes ?? {};
  const adaptable =
    draft.traitIds?.includes("trait-human-far-walker") ||
    draft.borrowedTraitId === "trait-human-far-walker";
  if (linearHero(draft)) {
    const starting = 8 + (a.guile ?? 0) + (a.knowledge ?? 0) + (a.reason ?? 0);
    return starting + level - 1 + (adaptable ? 1 + Math.floor((level - 1) / 11) : 0);
  }
  const growth = (level - 1) * 6 + (level * (level + 1)) / 2 - 1;
  return (
    10 +
    (a.guile ?? 0) +
    (a.knowledge ?? 0) +
    (a.reason ?? 0) +
    growth +
    (adaptable ? level : 0)
  );
}
export function deedsVitals(draft, fixedHP = 0, bonusSP = 0) {
  const a = DEEDS_ANCESTRIES[draft.ancestryId];
  const c = DEEDS_CLASSES[draft.classId];
  const level = draft.progression?.level ?? 1;
  const contribution = (a?.hp ?? 0) + (c?.hp ?? 0);
  const steps = level - 1;
  const hpGrowth = linearHero(draft) ? Math.floor(steps * contribution / 33) : steps * contribution;
  const spGrowth = linearHero(draft) ? Math.floor(steps / 11) : steps * 2;
  return {
    maximumHp:
      10 +
      contribution + hpGrowth +
      (draft.attributes?.fortitude ?? 0) +
      fixedHP,
    maximumSp:
      2 + spGrowth +
      (a?.sp ?? 0) +
      2 * Math.max(0, draft.attributes?.[c?.casting] ?? 0) +
      bonusSP,
    gritGranted: 1 + Number(rulesLevel(draft) >= 3) + Number(rulesLevel(draft) >= 7),
  };
}

// Version 1 saves used nine full tabletop growth increments across the Atlas.
export function migrateAtlasVitals(hero, summary) {
  if (!linearHero(hero.draft) || hero.vitalGrowthVersion === 2) return;
  const { draft, survival } = hero;
  const steps = draft.progression.level - 1;
  const contribution = DEEDS_ANCESTRIES[draft.ancestryId].hp + DEEDS_CLASSES[draft.classId].hp;
  const hpReduction = Math.floor((steps / 11) * contribution) - Math.floor(steps * contribution / 33);
  const spReduction = Math.floor(2 * (steps / 11)) - Math.floor(steps / 11);
  const oldSp = summary.maximumSp + spReduction;
  if (!Number.isSafeInteger(hero.sp) || hero.sp < 0 || hero.sp > oldSp)
    throw new Error("Saved Spell Points are outside this hero's capacity.");
  const maxHp = Math.max(1, survival.maxHp - hpReduction);
  const hp = survival.hp === 0 ? 0 : Math.max(1, Math.floor(survival.hp * maxHp / survival.maxHp));
  hero.sp = Math.floor(hero.sp * summary.maximumSp / oldSp);
  survival.hp = hp;
  survival.maxHp = maxHp;
  hero.vitalGrowthVersion = 2;
}
