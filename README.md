# AI Text to Speech

> **EN:** Prepare SSML-annotated voiceover scripts with phonetic pronunciation, pauses, and emotion tags | **VI:** Chuẩn hóa kịch bản lồng tiếng với ký hiệu nhấn nhá, ngắt nghỉ và phát âm tự nhiên
> **Target Users / Đối tượng:** Creators, Developers, Podcasters / Nhà sáng tạo, Lập trình viên | **Group:** Global Bilingual | **Categories:** `Video & Audio, Automation`

Prepare SSML-annotated voiceover scripts with phonetic pronunciation, pauses, and emotion tags. Chuẩn hóa kịch bản lồng tiếng với ký hiệu nhấn nhá, ngắt nghỉ và phát âm tự nhiên.

---

## When to Use / Khi nào sử dụng

- Preparing narration scripts for podcasts, audiobooks, IVR systems, e-learning, or product demos.
- Fixing robotic cadence, mispronounced brand names, or awkward number/date readings in TTS engines.
- Generating valid SSML markup (`<speak>`, `<break>`, `<emphasis>`, `<prosody>`, `<say-as>`) for automated API pipelines.
- Adapting written articles into spoken-word scripts with natural breath points and emotional pacing.
- Khi cần chuẩn hóa lời bình video, sách nói, tổng đài tự động hoặc bài giảng e-learning.

## Workflow / Quy trình thực hiện

1. **Spoken-Text Normalization (Chuẩn hóa văn bản nói)**:
2. **Pause & Rhythm Architecture (Kiến trúc ngắt nghỉ & Nhịp điệu)**:
3. **Emphasis & Prosody Tuning (Nhấn nhá & Điều chỉnh ngữ điệu)**:
4. **Phonetic & Bilingual Loanword Handling (Xử lý phát âm & Từ mượn)**:
5. **Engine Voice & Parameter Recommendation (Đề xuất thông số giọng đọc)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-text-to-speech/SKILL.md](./skills/ai-text-to-speech/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-text-to-speech/references/templates.md](./skills/ai-text-to-speech/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-text-to-speech.git
```

### Antigravity (Plugin)
Copy `ai-text-to-speech/` into your plugins directory / Chép thư mục `ai-text-to-speech/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-text-to-speech\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-text-to-speech/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-text-to-speech/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-text-to-speech/SKILL.md` and bilingual templates in `skills/ai-text-to-speech/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Preparing narration scripts for podcasts, audiobooks, IVR systems, e-learning, or product demos"*
- *"Fixing robotic cadence, mispronounced brand names, or awkward number/date readings in TTS engines"*
- *"Generating valid SSML markup (<speak>, <break>, <emphasis>, <prosody>, <say-as>) for automated API pipelines"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
