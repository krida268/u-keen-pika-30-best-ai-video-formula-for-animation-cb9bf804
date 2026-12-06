import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const lockThreeFormula = [
  "LOCK-3 FORMULA - same Milo, every scene.",
  "TOOLS: Midjourney v6.1 -> Kling 2.1 i2v -> ElevenLabs -> Suno -> CapCut.",
  'CHARACTER LOCK: sheet "Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar 3D turnaround", seed 4217, --cref [sheet] --cw 100; paste verbatim every scene, never re-describe.',
  'SOUND LOCK: ElevenLabs Milo-soft (stability .75, similarity .85) for all meows; one rain loop -18dB throughout; Suno "rain-lantern piano, 72bpm C major" reused, swell only.',
  'QUALITY LOCK: 1080x1920 9:16, 24fps, 5s/clip, CFG 7, motion .35; negative: morphing, extra limbs, text. Style: "Pixar 3D, soft warm light, rain bokeh."',
  "TEMPLATE: [string+seed 4217+--cref] + [action] + [style] + [10% push-in].",
  "S1: Milo walks alone in rain, lantern unlit, ears low.",
  "S2: lantern glows warm gold, rain becomes sparkles, Milo meows.",
  "S3: Milo shares light with friends under one umbrella, motif swells.",
  "CARRY: last frame of N = start frame of N+1; same seed/cref/voice/rain; check scarf+eyes on frame 1 first.",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lockThreeFormula, "utf8");
