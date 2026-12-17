#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
