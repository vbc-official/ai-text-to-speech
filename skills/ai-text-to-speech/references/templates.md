# AI Text to Speech - Bilingual Reference Templates

## 1. English Example: SaaS Product Voiceover (ElevenLabs + W3C SSML)

### Voice & Engine Configuration
- **Target Engine**: Azure Neural TTS (`en-US-JennyNeural`) / ElevenLabs (`Rachel`, Stability: `0.50`, Similarity: `0.75`)
- **Tone & Pace**: Warm, confident, base rate `0.98x`

### Clean Spoken Script (For ElevenLabs / OpenAI TTS)
```text
Welcome to NovaCloud... your single workspace for automated backups.
Every day at 2:00 AM, NovaCloud encrypts your database in under ninety seconds.
No manual scripts. No missed snapshots.
Ready to protect your data? Start your fourteen-day free trial today.
```

### SSML-Annotated Script (For Azure / Google Cloud TTS)
```xml
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="98%" pitch="+1%">
    Welcome to <sub alias="No-vah Cloud">NovaCloud</sub>,
    <break time="350ms"/>
    your single workspace for automated backups.
    <break time="600ms"/>
    Every day at <say-as interpret-as="time" format="hms12">2:00 AM</say-as>,
    NovaCloud encrypts your database in under <emphasis level="moderate">ninety seconds</emphasis>.
    <break time="500ms"/>
    No manual scripts. <break time="300ms"/> No missed snapshots.
    <break time="700ms"/>
    <prosody rate="95%">
      Ready to protect your data? <break time="300ms"/>
      Start your <emphasis level="strong">fourteen-day</emphasis> free trial today.
    </prosody>
  </prosody>
</speak>
```

---

## 2. Vietnamese Example: Lời Bình Podcast & Đào Tạo (Azure / Google TTS)

### Cấu hình giọng đọc
- **Nền tảng**: Azure Neural TTS (`vi-VN-HoaiMyNeural` hoặc `vi-VN-NamMinhNeural`) / ElevenLabs Multilingual v2
- **Phong cách**: Truyền cảm, tốc độ `96%`, nhấn rõ các từ khóa chuyên môn

### Kịch bản đọc chuẩn hóa (Cho ElevenLabs / Thu âm trực tiếp)
```text
Chào mừng bạn đến với bản tin công nghệ tuần này...
Trong 5 phút tới, chúng ta sẽ cùng khám phá cách ây-ai đang thay đổi quy trình ma-két-ting cho doanh nghiệp nhỏ.
Thay vì tốn hàng giờ viết nội dung thủ công, bạn có thể tự động hóa tới bảy mươi phần trăm khối lượng công việc lặp lại.
Hãy cùng bắt đầu ngay bây giờ nhé.
```

### Kịch bản gắn thẻ SSML (Cho Azure / Google Cloud TTS)
```xml
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="vi-VN">
  <prosody rate="96%">
    Chào mừng bạn đến với bản tin công nghệ tuần này.
    <break time="600ms"/>
    Trong <say-as interpret-as="cardinal">5</say-as> phút tới,
    <break time="250ms"/>
    chúng ta sẽ cùng khám phá cách <sub alias="ây ai">AI</sub> đang thay đổi quy trình
    <sub alias="ma két ting">marketing</sub> cho doanh nghiệp nhỏ.
    <break time="500ms"/>
    Thay vì tốn hàng giờ viết nội dung thủ công,
    <break time="300ms"/>
    bạn có thể tự động hóa tới <emphasis level="moderate">bảy mươi phần trăm</emphasis> khối lượng công việc lặp lại.
    <break time="650ms"/>
    <prosody pitch="+2%">Hãy cùng bắt đầu ngay bây giờ nhé.</prosody>
  </prosody>
</speak>
```

### Bảng chú giải phát âm (Pronunciation Glossary)
| Written Form | Spoken / Phonetic Mapping | Note |
| :--- | :--- | :--- |
| `NovaCloud` | `No-vah Cloud` | Prevent flat vowel stress |
| `AI` (in VI context) | `ây ai` | Avoid reading as Vietnamese word "ai" |
| `marketing` (in VI) | `ma két ting` | Natural Vietnamese loanword cadence |
