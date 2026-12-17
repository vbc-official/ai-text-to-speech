import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-text-to-speech",
  "title": "AI Text to Speech - Prepare SSML-annotated voiceover scripts with phonetic pronunciation, pauses, and emotion tags | Chuẩn hóa kịch bản lồng tiếng với ký hiệu nhấn nhá, ngắt nghỉ và phát âm tự nhiên",
  "description": "Prepare SSML-annotated voiceover scripts with phonetic pronunciation, pauses, and emotion tags. Chuẩn hóa kịch bản lồng tiếng với ký hiệu nhấn nhá, ngắt nghỉ và phát âm tự nhiên. Target: Creators, Developers, Podcasters / Nhà sáng tạo, Lập trình viên.",
  "prompts": [
    "Preparing narration scripts for podcasts, audiobooks, IVR systems, e-learning, or product demos",
    "Fixing robotic cadence, mispronounced brand names, or awkward number/date readings in TTS engines",
    "Generating valid SSML markup (<speak>, <break>, <emphasis>, <prosody>, <say-as>) for automated API pipelines"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
