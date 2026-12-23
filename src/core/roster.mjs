import {missingSignatures} from "./forge.mjs";
import { linearHero } from "./deeds-development.mjs";
import { previousDigitalXPForLevel, previousDigitalLevel, effectiveXP, heroThreshold, xpForLevel, levelForXP, legacyXPForLevel } from "./experience.mjs";

export function storedHero(hero) {
  const { preview, ...record } = hero;
  return structuredClone(record);
}
export function prepareRoster(campaign) {
  campaign.reserve ??= [];
  campaign.fallenHeroes ??= [];
  campaign.pendingTreasureXP ??= 0;
  if (
    !Array.isArray(campaign.reserve) ||
    !Array.isArray(campaign.fallenHeroes) ||
    !Number.isSafeInteger(campaign.pendingTreasureXP) ||
    campaign.pendingTreasureXP < 0
  )
    throw new Error("Invalid saved hero repository.");
  const oldCurve=(campaign.xpCurve ?? 1)<3;
  const oldAtlasCurve = campaign.xpCurve === 3;
  const heroes=[...campaign.party,...campaign.reserve,...campaign.fallenHeroes.map(f=>f.hero)];
  for(const h of heroes) {
    h.heroId ??= crypto.randomUUID();
    const earned=h.earnedLevel ?? h.draft.progression?.level ?? 1;
    h.xp ??= (oldCurve?legacyXPForLevel:heroThreshold(h.draft))(earned);
    h.xpHistory ??=[];
    if (oldAtlasCurve && linearHero(h.draft)) {
      const oldXP = effectiveXP(h);
      if (oldXP < previousDigitalXPForLevel(earned) ||
          previousDigitalLevel(oldXP) !== earned)
        throw new Error("Invalid Atlas experience.");
      // Keep earned levels, lifetime XP and progress toward the next level.
      const threshold = heroThreshold(h.draft);
      const oldFloor = previousDigitalXPForLevel(earned);
      const fraction = earned === 100 ? 0 : (oldXP - oldFloor) /
        (previousDigitalXPForLevel(earned + 1) - oldFloor);
      const gap = earned === 100 ? 0 : threshold(earned + 1) - threshold(earned);
      h.xpOffset = h.xp - threshold(earned) - Math.floor(fraction * gap);
    }
    if(oldCurve && Number.isSafeInteger(h.xp) && h.xp>=0) {
      const oldLevel=levelForXP(h.xp,legacyXPForLevel);
      if(campaign.xpCurve===2 && (oldLevel!==earned || h.xp<legacyXPForLevel(earned)))
        throw new Error("Invalid hero identity or experience.");
      const level=Math.max(earned,oldLevel);
      const fraction=level>=30?0:Math.max(0,Math.min(0.999999,(h.xp-legacyXPForLevel(level))/(legacyXPForLevel(level+1)-legacyXPForLevel(level))));
      h.earnedLevel=level;
      h.xp=xpForLevel(level)+(level<30?Math.floor(fraction*(xpForLevel(level+1)-xpForLevel(level))):0);
    }
  }
  campaign.xpCurve=4;

}
export function validateRoster(campaign) {
  const heroes = [...campaign.party, ...campaign.reserve];
  if (new Set(heroes.map((h) => h.heroId)).size !== heroes.length)
    throw new Error("A hero cannot occupy more than one roster position.");
  const fallen = new Set(), memorialIds = new Set();
  for (const entry of campaign.fallenHeroes) {
    if (
      !entry?.hero ||
      entry.heroId !== entry.hero.heroId ||
      entry.hero.survival.status !== "dead" ||
      memorialIds.has(entry.heroId) ||
      !Number.isSafeInteger(entry.depth) ||
      entry.depth < 1 ||
      !Number.isSafeInteger(entry.expedition) ||
      entry.expedition < 0
    )
      throw new Error("Invalid fallen hero record.");
    memorialIds.add(entry.heroId);
    if (entry.returnedAt == null) fallen.add(entry.heroId);
  }
  for (const h of [...heroes, ...campaign.fallenHeroes.map((e) => e.hero)]) {
    if (
      typeof h.heroId !== "string" ||
      !h.heroId ||
      !Number.isSafeInteger(h.xp) ||
      !Number.isSafeInteger(h.xpOffset ?? 0) || h.xp < 0 ||
      effectiveXP(h) < heroThreshold(h.draft)(h.earnedLevel) ||
      levelForXP(effectiveXP(h), heroThreshold(h.draft)) !== h.earnedLevel ||
      !Array.isArray(h.xpHistory) ||
      h.xpHistory.some(
        (e) =>
          !Number.isSafeInteger(e.amount) ||
          e.amount < 0 ||
          typeof e.reason !== "string",
      ) ||
      (fallen.has(h.heroId) && h.survival.status !== "dead")
    )
      throw new Error("Invalid hero identity or experience.");
  }
}
export const rosterMethods = {
  livingRoster() {
    return [...this.party, ...this.campaign.reserve].filter(
      (h) => h.survival.status !== "dead",
    );
  },
  recordFallen() {
    if (!this.campaign?.fallenHeroes) return;
    for (const h of [...this.party, ...this.campaign.reserve]) {
      if (
        h.survival.status !== "dead" ||
        this.campaign.fallenHeroes.some((e) => e.heroId === h.heroId && e.returnedAt == null)
      )
        continue;
      const earlier = this.campaign.fallenHeroes.find(e => e.heroId === h.heroId);
      if (earlier) {
        earlier.previousDeath = { depth: earlier.depth, expedition: earlier.expedition, cause: earlier.cause, returnedAt: earlier.returnedAt };
        this.campaign.fallenHeroes.splice(this.campaign.fallenHeroes.indexOf(earlier), 1);
      }
      this.campaign.fallenHeroes.push({
        ...(earlier ? { previousDeath: earlier.previousDeath } : {}),
        heroId: h.heroId,
        hero: storedHero(h),
        name: h.name,
        depth: this.campaign.depth,
        expedition: this.campaign.expeditions,
        cause: h.lastHarm ?? "Final death after the survival procedure",
        hours: this.campaign.hours,
      });
    }
    this.campaign.reserve = this.campaign.reserve.filter(
      (h) => h.survival.status !== "dead",
    );
  },
  returnRite(heroId, perform = false) {
    const entry = this.campaign.fallenHeroes.find(e => e.heroId === heroId);
    if (this.mode !== "town") return "Visit the Shrine in Greyhaven.";
    if (!entry || entry.returnedAt != null || entry.hero.returnedOnce) return "This hero has already returned once.";
    const ingredients = ["pearl", "revenant"].map(key => {
      for (const hero of this.livingRoster()) {
        const item = hero.treasure?.find(i => i.carried && i.find === key);
        if (item) return { hero, item };
      }
    });
    if (ingredients.some(i => !i)) return "Requires a Grave pearl and Ash of the Last Witness.";
    if (!perform) return "";
    const position = this.party.findIndex(h => h.heroId === heroId);
    const h = structuredClone(position >= 0 ? this.party[position] : entry.hero);
    h.returnedOnce = true;
    h.survival = this.R.survivalState({ hp: 1, maxHp: h.survival.maxHp, gritAvailable: h.survival.gritAvailable, wounds: h.survival.wounds });
    h.conditions = [];
    h.buffs = {};
    h.powerEffects = [];
    h.sp = h.draft.forge?.version >= 2 ? 0 : h.sp;
    this.refreshHero(h);
    for (const {hero,item} of ingredients) {
      this.removePortableItem(hero, item.instanceId);
      this.refreshHero(hero);
    }
    entry.returnedAt = this.clock().seconds;
    if (position >= 0) this.party[position] = h;
    else {
      h.id = "reserve-" + h.heroId;
      h.selected = false;
      this.campaign.reserve.push(h);
    }
    this.note(h.name + " returns from the Hall at 1 HP. Both offerings are consumed.");
    this.emit("party");
    this.emit("change");
    return "";
  },
  createRecruit(draft) {
    if (missingSignatures(draft).length) throw new Error("Choose a class signature before registering this hero.");
    if (!["town", "defeat"].includes(this.mode))
      throw new Error("Create heroes in Greyhaven.");
    if ((draft.progression?.level ?? 1) !== 1)
      throw new Error(
        "New recruits start at level 1. Use development for earned levels.",
      );
    const h = this.hero(draft, `reserve-${crypto.randomUUID()}`);
    this.campaign.reserve.push(h);
    this.note(
      `${h.name} entered the company register. Choose a party slot when ready.`,
    );
    this.emit("change");
    return h;
  },
  assignHero(index, heroId) {
    if (!["town", "defeat"].includes(this.mode))
      throw new Error("Choose companions in Greyhaven.");
    if (!Number.isInteger(index) || !this.party[index])
      throw new Error("Choose one of the four party slots.");
    const h = this.livingRoster().find((hero) => hero.heroId === heroId);
    if (!h || this.campaign.fallenHeroes.some((e) => e.heroId === heroId && e.returnedAt == null))
      throw new Error("That hero is no longer available.");
    this.recordFallen();
    const previous = this.party[index],
      other = this.party.indexOf(h);
    if (other === index) return;
    const position = { x: previous.x, z: previous.z };
    if (other >= 0) {
      Object.assign(previous, {
        id: `hero-${other}`,
        x: h.x,
        z: h.z,
        selected: this.selected === other,
      });
      this.party[other] = previous;
    } else {
      this.campaign.reserve = this.campaign.reserve.filter(
        (hero) => hero !== h,
      );
      if (previous.survival.status !== "dead") {
        previous.id = `reserve-${previous.heroId}`;
        previous.selected = false;
        this.campaign.reserve.push(previous);
      }
    }
    Object.assign(h, position, {
      id: `hero-${index}`,
      selected: this.selected === index,
    });
    this.party[index] = h;
    this.emit("party");
    this.emit("change");
  },
  returnAfterDefeat() {
    if (this.mode !== "defeat") return;
    this.recordFallen();
    this.mode = "town";
    this.busy = false;
    this.pendingDefense = null;
    this.woundNotices = [];
    this.campaign.depth = 1;
    this.newFloor();
    this.note(
      "The survivors return to Greyhaven. Choose the next company from the register.",
    );
    this.emit("change");
  },
};
