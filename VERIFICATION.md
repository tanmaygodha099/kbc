# प्रश्न जिनकी पुस्तक से जाँच आवश्यक है — Questions to verify

All 374 questions on the 13 scanned pages were transcribed by hand. Each answer
comes from the PDF's **सही जवाब** column and was not guessed. The entries below
could not be read with full confidence. Fix them in `src/data/questions.json`.
Then remove the `review` field, and the `skip` field if there is one.

## Not played until fixed (`skip: true`) — 3 questions

| Set | Q | Problem |
|---|---|---|
| 16 | 46 | *कर्म के उदय काल आने से पहले… खिरने को क्या कहते हैं?* The options printed on this row (क्षेत्र / जीव / पुद्गल विपाकी) do not fit the question. On page 2, the options for Q41–55 are printed one row below their questions, and this row has no matching set. |
| 18 | 51 | *अहिंसाणुव्रत पालन करने में ___ प्रसिद्ध हुआ?* The answer here is **3 (नीली)**, but the same question in Set 16 (Q15) has **1 (यमपाल चांडाल)**. |
| 21 | 26 | *श्री जिनसहस्रनाम-स्तोत्र का रचनाकाल?* Options 2 and 3 are both printed as "9वीं शती ई.". |

## Played, but please confirm

| Set | Q | What to check |
|---|---|---|
| 16 | 24, 26, 28 | The opening word looks like "पादन". It was read as **पावन** (from the स्तुति). |
| 16 | 42, 43 | On page 2 the options sit one row below their questions. They were matched in order (both हाँ / नहीं, answer 2). Q43: "लोग" looks like "लेण". |
| 17 | 39 | Option 1 is blurred: "सम्पुष्टाग्रहण" or "सम्पृष्टाग्रहण". |
| 17 | 42 | Option 3 is printed "मिमित दोष". It was read as **निमित्त दोष**. |
| 17 | 57–59 | At the bottom of page 4 the answer boxes are slightly offset from their rows. Answers were taken in order: 57 → 2, 58 → 1, 59 → 2. |
| 26 | 43 | *संज्ञा ___ होती है।* The book's answer is 2 (= 5). Four संज्ञाएँ is the more common count. |
| A | 28 | Option 3 looks like "भोपाल वुपाल". It was read as **भूपाल**. |
| A | 33 | Option 1 looks like "विजसुराय". It was read as **विजयराय**. |
| A | 38 | Option 3 looks like "श्रवभूत". It was read as **श्रीभूति**. |
| B | 27 | The question ends in what looks like "रसस्तुति". It was read as **रचना**. |
| C | 24 | *कलह प्रिय…* The answer printed here is 1 (असुर कुमार). A similar question in Set 16 (Q51) has नारद. |

## Chapters added from the 13-Dec-2026 scans

| Set | Source pages | Questions |
|---|---|---|
| **सही जवाब चुनिये** | 34–40 | 100. Options and underlined answers are exactly as printed. |
| **वह कौन थी** | 41–47 | 100 (98 played). |
| **वह कौन सा स्थान है** | 127–130 + one unnumbered page | 68 (67 played). Q57–59 are not in the scans. |

**Important:** in "वह कौन थी" and "वह कौन सा स्थान है" the book prints only the answer.
The correct option is always the book's answer. **The two wrong options were added for the quiz**,
mostly taken from other answers in the same chapter, and chosen so they cannot also be correct.
Please skim these two chapters once to confirm no wrong option is accidentally right.

Not played until fixed: वह कौन थी Q26 (gives the same answer, "मनोवाहिनी", as Q22 for a different
daughter) and Q99 (same question as Q70). वह कौन सा स्थान है Q65 (same question as Q19).

Played, but please confirm:

| Set | Q | What to check |
|---|---|---|
| सही जवाब | 9 | The underline is unclear. It was read as **आर्यखण्ड**. |
| सही जवाब | 15 | **कुन्दकुन्द** is underlined; कषायपाहुड is usually credited to आचार्य गुणधर. |
| सही जवाब | 22 | "मिथ्यात्व" is printed twice. Options taken as क्रोध / आलस्य / मिथ्यात्व. |
| सही जवाब | 87 | **कालिदास** is underlined; the story is usually told of तुलसीदास. |
| वह कौन थी | 13, 56 | Read as **प्रियंगुसुंदरी** (printed "प्रियं गुसंदरी") and **कामसेना** (printed "कामरोना"). |
| वह कौन थी | 16, 81 | Unreadable extra words were left out ("यमराज (आ.क. को)", "इशलया"). |
| वह कौन थी | 80 | "श्रीप्रभा चन्द्र मालिनी": one name or two? |
| कौन सा स्थान | 9 | The answer "सीसबा गाय" doesn't read clearly as a place name. |
| कौन सा स्थान | 50 | Read as **भद्रिलपुर** (printed "भद्रिलपुत्र"). |
| कौन सा स्थान | 70 | **वैभार पर्वत** is printed; the first sermon is usually placed on विपुलाचल. |

## Pages without a contest number

Three pages of the PDF are partial, and their contest number does not appear in the scan.
They are included as extra sets so no content is lost:

- **भाग A**: page 7, Q23–45 (विदेह क्षेत्र के तीर्थंकर). Q1–22 are not in the PDF.
- **भाग B**: page 10, Q23–41 (स्तोत्र एवं रचयिता). Q1–22 are not in the PDF.
- **भाग C**: page 12, Q12–42 (प्रेरक व्यक्तित्व, सतियाँ, सिद्धक्षेत्र). Q1–11 are not in the PDF.

If you know their contest numbers, change `setId` and `title` in `questions.json`.
Set 18 Q47–51 repeat Set 16 Q11–15.
