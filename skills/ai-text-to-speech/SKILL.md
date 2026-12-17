---
name: ai-text-to-speech
description: Prepare SSML-annotated voiceover scripts with phonetic pronunciation, pauses, and emotion tags. Chuẩn hóa kịch bản lồng tiếng với ký hiệu nhấn nhá, ngắt nghỉ và phát âm tự nhiên.
metadata:
  title: "AI Text to Speech"
  group: "Global Bilingual"
  target_users: "Creators, Developers, Podcasters / Nhà sáng tạo, Lập trình viên"
  menu_categories:
    - "Video & Audio"
    - "Automation"
  version: "1.0.0"
---

# AI Text to Speech

Transform raw text into expressive, natural-sounding AI voiceover scripts using SSML tags, prosody controls, phonetic hints, and engine-specific tuning for ElevenLabs, Azure Speech, Google Cloud TTS, and OpenAI TTS.
Chuyển đổi văn bản thô thành kịch bản lồng tiếng AI giàu cảm xúc bằng thẻ SSML, điều chỉnh ngữ điệu, phiên âm và tinh chỉnh theo từng nền tảng như ElevenLabs, Azure Speech, Google Cloud TTS và OpenAI TTS.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- Preparing narration scripts for podcasts, audiobooks, IVR systems, e-learning, or product demos.
- Fixing robotic cadence, mispronounced brand names, or awkward number/date readings in TTS engines.
- Generating valid SSML markup (`<speak>`, `<break>`, `<emphasis>`, `<prosody>`, `<say-as>`) for automated API pipelines.
- Adapting written articles into spoken-word scripts with natural breath points and emotional pacing.
- Khi cần chuẩn hóa lời bình video, sách nói, tổng đài tự động hoặc bài giảng e-learning.
- Khi giọng đọc AI bị đều đều, đọc sai từ mượn tiếng Anh, sai dấu thanh tiếng Việt hoặc đọc sai số liệu.
- Khi cần xuất song song bản kịch bản văn bản sạch (cho ElevenLabs/OpenAI) và bản gắn thẻ SSML (cho Azure/Google).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these details before formatting:
- **Source Text & Purpose / Văn bản gốc & Mục đích**: Promo ad, documentary narration, IVR prompt, audiobook chapter, or technical tutorial.
- **Target TTS Engine / Nền tảng TTS**:
  - `ElevenLabs`: Punctuation-driven pacing + `<break time="0.5s"/>` tags (avoid unsupported full W3C tags).
  - `Azure / Google Cloud TTS`: Full W3C SSML (`<speak>`, `<prosody>`, `<emphasis>`, `<say-as>`, `<sub>`, `<phoneme>`).
  - `OpenAI TTS`: Clean punctuation, short clauses, and natural phrasing without XML tags.
  - Default: `W3C SSML + Plain-Text Cue Dual Output`.
- **Voice Profile & Emotion / Chất giọng & Cảm xúc**:
  - Gender/age, warmth, authority, speaking rate (`0.9x-1.1x`), and pitch (`-5%` to `+5%`).
  - Emotional arc: e.g., curious hook -> steady explanation -> encouraging call to action.
- **Language & Mixed Terms / Ngôn ngữ & Từ mượn**:
  - English (`en-US`, `en-GB`), Vietnamese (`vi-VN` Northern or Southern accent preference), or bilingual code-switching terms.
- **Audio Delivery Format / Định dạng đầu ra**:
  - `48kHz / 24-bit WAV` for video post-production and Premiere/DaVinci mixing.
  - `24kHz / 192kbps MP3` for web players, podcasts, or IVR systems.
- **Common Pitfalls to Prevent / Lỗi thường gặp cần tránh**:
  - Unescaped XML characters (`&`, `<`, `>`) inside SSML `<speak>` blocks causing API parse errors.
  - Overusing `<emphasis level="strong">` on every sentence, which creates unnatural pitch spikes.

If the engine is unspecified, provide both a clean punctuation-tuned script (for ElevenLabs/OpenAI) and a standards-compliant SSML block (for Azure/Google).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Spoken-Text Normalization (Chuẩn hóa văn bản nói)**:
   - Expand abbreviations, symbols, URLs, and numbers into unambiguous spoken forms or wrap them in `<say-as interpret-as="...">` (`cardinal`, `ordinal`, `date`, `time`, `telephone`, `characters`).
   - Break run-on sentences into rhythmic clauses of 10-16 words so breathing and pitch reset naturally.
   - Replace visual formatting (bullet symbols, slashes, parentheses) with spoken transitions.

2. **Pause & Rhythm Architecture (Kiến trúc ngắt nghỉ & Nhịp điệu)**:
   - Insert `<break time="250ms"/>` for micro-pauses, `<break time="500ms"/>` between ideas, and `<break time="800ms"/>` to `<break time="1000ms"/>` at section transitions.
   - For ElevenLabs or OpenAI TTS where full SSML is unsupported, use ellipses (`...`), commas, em-free hyphens (`-` sparingly), and paragraph breaks intentionally to shape cadence.

3. **Emphasis & Prosody Tuning (Nhấn nhá & Điều chỉnh ngữ điệu)**:
   - Apply `<emphasis level="moderate">` or `<emphasis level="strong">` only on 1-2 key words per sentence to avoid over-acting.
   - Use `<prosody rate="95%" pitch="+2%">` for uplifting hooks or `<prosody rate="90%" pitch="-2%">` for serious, authoritative conclusions.
   - Keep rate adjustments within `85%-115%` to prevent synthetic artifacts or robotic pitch warping.

4. **Phonetic & Bilingual Loanword Handling (Xử lý phát âm & Từ mượn)**:
   - For Azure/Google SSML, add `<phoneme alphabet="ipa" ph="...">` or `<sub alias="...">` for tricky brand names, product names, and acronyms.
   - For Vietnamese TTS reading English loanwords (e.g., `Marketing`, `Workflow`, `AI`, `SEO`), provide phonetic Vietnamese respelling options (`ma-két-ting`, `ây-ai`, `ét-ô`) or `<lang xml:lang="en-US">` tags when the engine supports multilingual switching.

5. **Engine Voice & Parameter Recommendation (Đề xuất thông số giọng đọc)**:
   - Specify recommended stability/similarity (for ElevenLabs, e.g., Stability `0.45-0.60` for expressive narration, `0.70` for steady news/IVR) or Azure `mstts:express-as` style (`cheerful`, `newscast`, `empathetic`).
   - Note chunking limits: split scripts longer than 2,500 characters into logical paragraph chunks to preserve consistent prosody and avoid API timeouts.
   - Recommend exporting lossless WAV (`48kHz / 24-bit`) for video editing or MP3 (`192kbps+`) for web/podcast distribution.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the final response in these sections:
1. **Voice & Engine Configuration (Cấu hình giọng đọc)**:
   - Recommended engine (`ElevenLabs`, `Azure Speech`, `Google Cloud TTS`, or `OpenAI TTS`), voice persona, base rate, and stability/style settings.
   - Accent and regional note (e.g., `vi-VN` Northern vs Southern, `en-US` vs `en-GB`).
2. **Clean Spoken Script (Kịch bản đọc chuẩn hóa)**:
   - Punctuation-optimized version ready for ElevenLabs / OpenAI TTS or human voiceover.
   - Includes natural paragraph breaks and ellipses/commas for pacing.
3. **SSML-Annotated Script (Kịch bản gắn thẻ SSML)**:
   - Valid `<speak>...</speak>` XML block with `<break>`, `<emphasis>`, `<prosody>`, `<say-as>`, and `<sub>`/`<phoneme>` tags.
4. **Pronunciation Glossary (Bảng chú giải phát âm)**:
   - Table of loanwords, acronyms, URLs, and numbers with their phonetic mappings.
5. **Reference Examples**: Align with [references/templates.md](./references/templates.md).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] All XML/SSML tags are properly opened, closed, and valid (`<speak>`, `<break/>`, `<prosody>`, `<emphasis>`, `<say-as>`).
- [ ] Numbers, dates, currencies, and acronyms are normalized or tagged with `<say-as>` / `<sub>`.
- [ ] Emphasis is used selectively (1-2 focal words per sentence) and pauses match natural breathing.
- [ ] Vietnamese tone marks and English loanword pronunciations are explicitly addressed.
- [ ] Engine-specific guidance is provided so the user can paste directly into ElevenLabs, Azure, Google, or OpenAI TTS.
- [ ] Long scripts are chunked cleanly at paragraph boundaries to prevent voice drift.
- [ ] Both English and Vietnamese standards match [references/templates.md](./references/templates.md) with ASCII hyphens (`-`) only.
