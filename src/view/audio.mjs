import { GameMusic } from "./music.mjs";
/** Procedural effects and a separately controlled licensed music bus. */
export class GameAudio {
  constructor() {
    this.volume = Number(localStorage.getItem("ddd.volume") ?? 0.65);
    this.muted = localStorage.getItem("ddd.muted") === "true";
    this.effectsVolume = Number(
      localStorage.getItem("ddd.effects.volume") ?? 1,
    );
    this.music = new GameMusic();
    this.lastStep = -1;
    this.nextAmbient = 0;
    this.scene = "title";
    for (const event of ["pointerdown", "keydown"])
      document.addEventListener(
        event,
        () => this.unlock().catch(console.warn),
        { capture: true },
      );
  }
  async unlock() {
    if (!this.context) {
      const c = (this.context = new AudioContext());
      this.master = c.createGain();
      this.analyser = c.createAnalyser();
      this.master.connect(this.analyser).connect(c.destination);
      this.effects = c.createGain();
      this.effects.connect(this.master);
      this.setEffectsVolume(this.effectsVolume);
      this.music.attach(c, this.master);
      this.setVolume(this.volume);
      const noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate),
        samples = noise.getChannelData(0);
      let last = 0;
      for (let i = 0; i < samples.length; i++)
        samples[i] = last = (last + (Math.random() * 2 - 1) * 0.025) / 1.025;
      const source = c.createBufferSource(),
        filter = c.createBiquadFilter(),
        gain = c.createGain();
      source.buffer = noise;
      source.loop = true;
      filter.type = "lowpass";
      filter.frequency.value = 700;
      gain.gain.value = 0;
      this.ambient = gain;
      source.connect(filter).connect(gain).connect(this.effects);
      source.start();
      this.transientNoise = c.createBuffer(
        1,
        Math.ceil(c.sampleRate * 2),
        c.sampleRate,
      );
      const transient = this.transientNoise.getChannelData(0);
      for (let i = 0; i < transient.length; i++)
        transient[i] = Math.random() * 2 - 1;
    }
    await this.context.resume();
    this.music.sync();
    this.setScene(this.scene);
  }
  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, Number(value) || 0));
    localStorage.setItem("ddd.volume", this.volume);
    if (this.master)
      this.master.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.context.currentTime,
        0.02,
      );
  }
  setEffectsVolume(value) {
    this.effectsVolume = Math.max(0, Math.min(1, Number(value) || 0));
    localStorage.setItem("ddd.effects.volume", this.effectsVolume);
    this.effects?.gain.setTargetAtTime(
      this.effectsVolume,
      this.context.currentTime,
      0.02,
    );
  }
  toggle() {
    this.muted = !this.muted;
    localStorage.setItem("ddd.muted", this.muted);
    this.setVolume(this.volume);
  }
  setScene(scene) {
    this.scene = scene;
    this.ambient?.gain.setTargetAtTime(
      scene === "exploration" || scene === "battle"
        ? 0.13
        : scene === "camp"
          ? 0.055
          : 0,
      this.context.currentTime,
      0.6,
    );
  }
  // Discrete foley sources use a shared effects bus and a short stereo field.
  environment({ torch = false, creature = null, water = false } = {}) {
    const c = this.context;
    if (
      !c ||
      c.state !== "running" ||
      this.muted ||
      c.currentTime < this.nextAmbient
    )
      return;
    if (!["exploration", "camp", "town"].includes(this.scene)) return;
    this.nextAmbient = c.currentTime + 2.8 + Math.random() * 5;
    if (this.scene === "town") return;
    if (creature && this.scene === "exploration" && Math.random() < 0.55) {
      this.play(creature.kind, { gain: creature.gain, pan: creature.pan });
    } else if (torch && Math.random() < 0.55) {
      this.play("crackle", { gain: 0.55 });
    } else {
      this.play(water ? "drip" : Math.random() < 0.65 ? "drip" : "stone", {
        gain: 0.45,
        pan: Math.random() * 1.6 - 0.8,
      });
    }
  }
  play(kind, { gain: volume = 1, pan = 0 } = {}) {
    const c = this.context;
    if (!c || c.state !== "running" || this.muted) return;
    const now = c.currentTime;
    if (kind === "step" && now - this.lastStep < 0.22) return;
    if (kind === "step") this.lastStep = now;
    const variation = 0.88 + Math.random() * 0.24;
    const connect = (node, end, filter = null) => {
      const stereo = c.createStereoPanner();
      stereo.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(stereo).connect(this.effects);
      end.onended = () => {
        end.disconnect();
        filter?.disconnect();
        node.disconnect();
        stereo.disconnect();
      };
    };
    const tone = (hz, to, duration, level, delay = 0, type = "sine") => {
      const start = now + delay,
        source = c.createOscillator(),
        envelope = c.createGain();
      source.type = type;
      source.frequency.setValueAtTime(hz * variation, start);
      source.frequency.exponentialRampToValueAtTime(
        to * variation,
        start + duration,
      );
      envelope.gain.setValueAtTime(0.001, start);
      envelope.gain.linearRampToValueAtTime(
        Math.max(0.002, level * volume),
        start + Math.min(0.008, duration / 4),
      );
      envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);
      source.connect(envelope);
      connect(envelope, source);
      source.start(start);
      source.stop(start + duration);
    };
    const noise = (
      hz,
      to,
      duration,
      level,
      delay = 0,
      attack = 0.012,
      type = "bandpass",
    ) => {
      const start = now + delay,
        source = c.createBufferSource(),
        filter = c.createBiquadFilter(),
        envelope = c.createGain();
      source.buffer = this.transientNoise;
      filter.type = type;
      filter.Q.value = 0.85;
      filter.frequency.setValueAtTime(hz * variation, start);
      filter.frequency.exponentialRampToValueAtTime(
        to * variation,
        start + duration,
      );
      envelope.gain.setValueAtTime(0.001, start);
      envelope.gain.linearRampToValueAtTime(
        Math.max(0.002, level * volume),
        start + Math.min(attack, duration / 2),
      );
      envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);
      source.connect(filter).connect(envelope);
      connect(envelope, source, filter);
      source.start(start, Math.random() * 0.25);
      source.stop(start + duration);
    };
    const metal = (level, duration = 0.25) => {
      noise(6500, 1800, 0.065, level, 0, 0.003);
      for (const [hz, weight] of [
        [711, 1],
        [1283, 0.65],
        [2189, 0.4],
        [3593, 0.19],
      ])
        tone(hz, hz * 0.98, duration, level * weight * 0.16);
    };
    switch (kind) {
      case "step":
        noise(900, 260, 0.12, 0.13, 0, 0.006);
        noise(2800, 950, 0.08, 0.07, 0.035);
        tone(95, 45, 0.1, 0.055);
        break;
      case "swing":
        noise(3300, 430, 0.21, 0.19, 0, 0.07);
        break;
      case "bow":
        tone(270, 120, 0.1, 0.12, 0, "triangle");
        noise(3800, 1100, 0.12, 0.12);
        break;
      case "hit":
        noise(1050, 210, 0.16, 0.24, 0, 0.005, "lowpass");
        tone(105, 43, 0.16, 0.16, 0, "triangle");
        break;
      case "arrow-hit":
        noise(2200, 460, 0.11, 0.2, 0, 0.004);
        tone(170, 65, 0.085, 0.1);
        break;
      case "block":
        metal(0.28, 0.38);
        tone(140, 65, 0.13, 0.13);
        break;
      case "defend":
        metal(0.11, 0.2);
        noise(1000, 350, 0.1, 0.13);
        break;
      case "fire":
        noise(800, 4300, 0.35, 0.27, 0, 0.1);
        tone(140, 58, 0.35, 0.12);
        break;
      case "cold":
        noise(5200, 850, 0.42, 0.16, 0, 0.04);
        tone(1220, 930, 0.37, 0.045);
        tone(1840, 1430, 0.29, 0.035, 0.06);
        break;
      case "lightning":
        noise(7000, 800, 0.28, 0.29, 0, 0.004);
        noise(3500, 1300, 0.09, 0.12, 0.12);
        break;
      case "heal":
        tone(392, 490, 0.45, 0.08);
        tone(587, 740, 0.48, 0.055, 0.07);
        noise(2800, 1300, 0.4, 0.045, 0, 0.12);
        break;
      case "spell":
        noise(1100, 4900, 0.4, 0.12, 0, 0.12);
        tone(380, 820, 0.35, 0.08);
        tone(570, 1180, 0.3, 0.045, 0.1);
        break;
      case "bell":
        metal(0.2, 0.65);
        tone(523, 522, 0.85, 0.09);
        tone(1048, 1042, 0.65, 0.06);
        break;
      case "door":
        noise(580, 150, 0.55, 0.18, 0, 0.15);
        tone(120, 55, 0.2, 0.08, 0.28, "triangle");
        break;
      case "trap":
        metal(0.25, 0.13);
        noise(4100, 230, 0.19, 0.22, 0.05, 0.008);
        break;
      case "coffer":
        noise(900, 180, 0.26, 0.17, 0, 0.05);
        tone(220, 90, 0.15, 0.06, 0.15, "triangle");
        metal(0.09, 0.17);
        break;
      case "drip":
        tone(1350, 680, 0.11, 0.08);
        tone(1250, 710, 0.08, 0.026, 0.16);
        break;
      case "crackle":
        for (const delay of [0, 0.09, 0.23, 0.44])
          noise(4900, 1200, 0.055, 0.075, delay, 0.003);
        break;
      case "stone":
        noise(750, 120, 0.48, 0.12, 0, 0.09);
        break;
      case "beast":
        noise(350, 190, 0.6, 0.15, 0, 0.1);
        tone(82, 53, 0.55, 0.065, 0, "triangle");
        break;
      case "undead":
        noise(950, 300, 0.65, 0.12, 0, 0.21);
        tone(155, 85, 0.55, 0.045, 0, "triangle");
        break;
      case "creature":
        noise(1300, 420, 0.3, 0.15, 0, 0.06);
        tone(260, 125, 0.33, 0.065, 0, "triangle");
        break;
      case "stair":
        noise(350, 90, 0.55, 0.16, 0, 0.09);
        tone(70, 38, 0.4, 0.08);
        break;
      case "combat":
        tone(90, 38, 0.7, 0.18, 0, "triangle");
        metal(0.1, 0.45);
        break;
      case "loot":
        metal(0.16, 0.19);
        tone(740, 1080, 0.18, 0.085, 0.08);
        break;
      default:
        tone(440, 660, 0.12, 0.075);
    }
  }
}
