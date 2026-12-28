import type { QuestionItem } from '../types/quiz';

export const QUESTIONS_GROUP_2: QuestionItem[] = [
  {
    id: 'q-13',
    number: 13,
    groupId: 'passage-2',
    category: "Author's Purpose & Comparison",
    stem: 'Why does the author mention “syllables pronounced with rising and falling inflections” in line 8 - 9 of paragraph 1?',
    stemSpans: [
      { text: 'Why does the author mention “' },
      { text: 'syllables pronounced with rising and falling inflections', italic: true },
      { text: '” in line 8 - 9 of paragraph 1?' },
    ],
    options: [
      { key: 'A', text: 'To provide an example of ways adults speak to babies' },
      { key: 'B', text: 'To give a reason for babies’ difficulty in distinguishing one adult from another' },
      { key: 'C', text: 'To illustrate the curiosity of babies to be able to communicate easily' },
      { key: 'D', text: 'To demonstrate how difficult it is for babies to interpret emotions' },
      { key: 'E', text: 'To illustrate that a six-week-old baby can already distinguish some language differences' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Sedang',
    irt: { a: 1.25, b: 0.2 },
    explanation: {
      assessedAspect: "Author's Purpose / Detail Function (Fungsi Penyebutan Detail)",
      evidenceLocation: 'Paragraf 1, kalimat 6',
      evidenceQuote: 'By the time they are six or seven weeks old, babies can detect the difference between',
      formal:
        'Frasa tersebut muncul langsung dalam klausa "By the time they are six or seven weeks old, babies can detect the difference between syllables pronounced with rising and falling inflections." Penulis menyebutkannya bukan untuk menyoroti kesulitan bayi, melainkan sebagai bukti konkret bahwa bayi berusia sekitar enam minggu sudah mampu mengenali perbedaan intonasi dalam bahasa yang didengarnya.',
      fastTrack:
        'Tarik sedikit ke kiri dari frasa yang ditanyakan: subjek utamanya adalah "six or seven weeks old, babies can detect the difference". Padanan langsungnya ada di (E).',
    },
  },
  {
    id: 'q-14',
    number: 14,
    groupId: 'passage-2',
    category: 'Reference Words',
    stem: 'The pronoun “They” in the Last Sentence of Paragraph 2 refers to ____',
    options: [
      { key: 'A', text: 'their words' },
      { key: 'B', text: 'a few months old' },
      { key: 'C', text: 'mothers' },
      { key: 'D', text: 'investigators' },
      { key: 'E', text: 'babies' },
    ],
    correctKey: 'C',
    difficultyLabel: 'Mudah',
    irt: { a: 1.1, b: -0.65 },
    explanation: {
      assessedAspect: 'Reference Words (Rujukan Kata Ganti)',
      evidenceLocation: 'Paragraf 2, dua kalimat terakhir',
      evidenceQuote: 'when mothers talk to babies ... they exaggerate the pitch ... They also exaggerate their facial expressions',
      formal:
        'Kalimat sebelumnya menyatakan bahwa ketika para ibu ("mothers") berbicara kepada bayi berusia beberapa bulan, mereka membesar-besarkan nada, volume, dan intensitas kata-katanya. Kalimat terakhir melanjutkan dengan kata "also" ("They also exaggerate their facial expressions, hold vowels longer, and emphasize certain words"). Karena pelakunya sama dengan yang melebih-lebihkan nada dan ekspresi wajah saat berbicara, kata "They" merujuk pada "mothers" (para ibu).',
      fastTrack:
        'Perhatikan pola paralel "they exaggerate..." diikuti "They also exaggerate...". Subjek pelaku yang aktif berbicara dan berekspresi dalam kalimat sebelumnya adalah "mothers" (C).',
    },
  },
  {
    id: 'q-15',
    number: 15,
    groupId: 'passage-2',
    category: 'Explicit Information',
    stem: 'What makes babies like to listen to songs and stories, even though they cannot understand them?',
    options: [
      { key: 'A', text: 'The sounds of the babies’ intensity' },
      { key: 'B', text: 'The babies’ understanding of the stories' },
      { key: 'C', text: 'The babies’ comprehension of the songs' },
      { key: 'D', text: 'The babies’ delight of the sounds' },
      { key: 'E', text: 'The babies’ remembrance of the chords of the songs' },
    ],
    correctKey: 'D',
    difficultyLabel: 'Mudah',
    irt: { a: 1.05, b: -0.85 },
    explanation: {
      assessedAspect: 'Explicit Information / Paraphrasing (Parafrasa Informasi)',
      evidenceLocation: 'Paragraf 4, kalimat 1–2',
      evidenceQuote: 'Babies obviously derive pleasure from sound input ... a sensory-motor pleasure',
      formal:
        'Pada paragraf 4 dijelaskan bahwa bayi menikmati bunyi yang masuk ("derive pleasure from sound input") bahkan pada usia sembilan bulan meskipun arti kata-katanya belum mereka pahami. Bagi bayi, bahasa memberikan kenikmatan sensorimotor ("sensory-motor pleasure"). Kata "pleasure" diparafrasakan secara tepat menjadi "delight" dalam pilihan (D).',
      fastTrack:
        'Eliminasi (B) dan (C) karena pertanyaan sendiri sudah bilang "cannot understand them"! Cari sinonim "pleasure from sound input" → "delight of the sounds" (D).',
    },
  },
  {
    id: 'q-16',
    number: 16,
    groupId: 'passage-2',
    category: 'True / False Verification',
    stem: 'Which of the following is NOT used by adults to modify their speech when talking to babies?',
    options: [
      { key: 'A', text: 'using meaningless sounds' },
      { key: 'B', text: 'exaggerating facial expressions' },
      { key: 'C', text: 'giving all words equal emphasis' },
      { key: 'D', text: 'speaking with shorter sentences' },
      { key: 'E', text: 'speaking more loudly than normal' },
    ],
    correctKey: 'C',
    difficultyLabel: 'Sedang',
    irt: { a: 1.3, b: 0.35 },
    explanation: {
      assessedAspect: 'Except / NOT Verification (Identifikasi Pengecualian)',
      evidenceLocation: 'Paragraf 2, kalimat 2–4',
      evidenceQuote: 'nonsense sounds ... short utterances ... loudness ... facial expressions ... emphasize certain words',
      formal:
        'Mari cocokkan setiap pilihan dengan paragraf 2: (A) "nonsense sounds" = menggunakan bunyi tak bermakna; (B) "exaggerate their facial expressions" = melebih-lebihkan ekspresi wajah; (D) "short utterances" = kalimat/ujaran pendek; (E) "exaggerate the pitch, loudness" = berbicara lebih keras. Sebaliknya, teks menyatakan orang dewasa menekankan kata-kata tertentu ("emphasize certain words"), bukan memberi penekanan yang sama pada semua kata ("giving all words equal emphasis"). Jadi (C) tidak digunakan.',
      fastTrack:
        'Cari kata ekstrem "all words equal". Di akhir paragraf 2 tertulis "emphasize certain words" (hanya kata tertentu!). Langsung pilih (C).',
    },
  },
  {
    id: 'q-17',
    number: 17,
    groupId: 'passage-2',
    category: 'Inference & Evaluation',
    stem: 'What inference can you draw from the research stated in paragraph 2?',
    options: [
      { key: 'A', text: 'Babies ignore facial expressions in comprehending aural language.' },
      { key: 'B', text: 'Moms of all cultures want to look trendy.' },
      { key: 'C', text: 'Mothers from different cultures speak to their babies in similar ways.' },
      { key: 'D', text: 'Babies who are exposed to more than a thousand languages can speak earlier than babies exposed to a single language.' },
      { key: 'E', text: 'The mothers observed by the researchers were consciously teaching their babies to sing' },
    ],
    correctKey: 'C',
    difficultyLabel: 'Sedang',
    irt: { a: 1.2, b: -0.05 },
    explanation: {
      assessedAspect: 'Inference (Penarikan Kesimpulan Tersirat)',
      evidenceLocation: 'Paragraf 2, kalimat 2',
      evidenceQuote: 'in six diverse cultures and found that, in all six languages, the mothers used simplified syntax',
      formal:
        'Peneliti mengamati ibu dan bayi di enam budaya berbeda dan menemukan bahwa di keenam bahasa tersebut, seluruh ibu menerapkan pola modifikasi yang sama: sintaksis disederhanakan, ujaran pendek, dan bunyi sederhana. Dari pola konsisten lintas budaya ini, kesimpulan logis yang sahih adalah ibu dari budaya yang berbeda berbicara kepada bayi mereka dengan cara yang serupa (C).',
      fastTrack:
        'Riset menemukan kesamaan di "six diverse cultures ... in all six languages". Opsi yang menyimpulkan kesamaan lintas budaya hanya (C). Opsi lain (trendy, thousand languages, sing) mengada-ada.',
    },
  },
  {
    id: 'q-18',
    number: 18,
    groupId: 'passage-2',
    category: 'Explicit Information',
    stem: 'What point does the author make to illustrate that babies are born with the ability to acquire language?',
    options: [
      { key: 'A', text: 'Babies are more sensitive to writings than are adults.' },
      { key: 'B', text: 'Babies notice even minor differences between speech sounds.' },
      { key: 'C', text: 'Babies are very critical towards what they hear' },
      { key: 'D', text: 'Babies begin to understand words in songs.' },
      { key: 'E', text: 'Babies exaggerate their own sounds and expressions.' },
    ],
    correctKey: 'B',
    difficultyLabel: 'Sulit',
    irt: { a: 1.35, b: 0.7 },
    explanation: {
      assessedAspect: 'Supporting Details / Evidence (Bukti Pendukung Argumen)',
      evidenceLocation: 'Paragraf 3, kalimat 1–2',
      evidenceQuote: 'tiny babies can make relatively fine distinctions between speech sounds ... necessary if they are to acquire aural language',
      formal:
        'Pada paragraf 3 penulis secara eksplisit menegaskan bukti bahwa bayi terlahir dengan kesiapan memperoleh bahasa lisan ("enter the world with the ability"): bayi kecil mampu membuat pembedaan yang relatif halus antarbunyi ujaran ("relatively fine distinctions between speech sounds"). Ungkapan "relatively fine distinctions" setara dengan "notice even minor differences" pada pilihan (B).',
      fastTrack:
        'Cari frasa "enter the world with the ability" di paragraf 3. Kalimat tepat sebelumnya menyebut "fine distinctions between speech sounds" = "minor differences between speech sounds" (B).',
    },
  },
  {
    id: 'q-19',
    number: 19,
    groupId: 'passage-2',
    category: 'Main Idea & Emphasis',
    stem: 'The text is primarily about ____',
    options: [
      { key: 'A', text: 'The response of babies to sounds other than the inaudible voice' },
      { key: 'B', text: 'Why babies prefer toys to work in undersea vessels' },
      { key: 'C', text: 'Why babies prefer toys to food' },
      { key: 'D', text: 'The differences between a baby’s and an adult’s ability to comprehend language' },
      { key: 'E', text: 'How babies perceive and respond to the human voice in their earliest stages of language development' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Mudah',
    irt: { a: 1.15, b: -0.5 },
    explanation: {
      assessedAspect: 'Main Topic (Topik Utama Bacaan)',
      evidenceLocation: 'Keseluruhan Paragraf 1–4',
      evidenceQuote: 'pay special attention to the speech ... human voice ... acquire aural language',
      formal:
        'Seluruh teks membahas kepekaan awal bayi terhadap suara manusia (paragraf 1), bagaimana orang dewasa membantu proses tersebut lewat modifikasi bicara (paragraf 2), kemampuan bawaan bayi membedakan bunyi ujaran (paragraf 3), dan kesenangan sensorik bayi pada bunyi bahasa (paragraf 4). Pilihan (A) mengandung istilah salah "inaudible voice", (B) dan (C) tidak relevan, sedangkan (D) terlalu sempit karena tidak mencakup respons bayi dan fasilitasi orang dewasa. Pilihan (E) merangkum keempat paragraf secara utuh.',
      fastTrack:
        'Buang opsi absurd (B, C) dan kontradiktif (A: inaudible). Bandingkan (D) vs (E): seluruh teks fokus pada *bagaimana bayi menangkap dan merespons suara manusia di tahap awal* → pilih (E).',
    },
  },
  {
    id: 'q-20',
    number: 20,
    groupId: 'passage-2',
    category: "Author's Purpose & Comparison",
    stem: 'Why does the author mention “a bell” and “a rattle” in line 5-6 of paragraph 1?',
    stemSpans: [
      { text: 'Why does the author mention “' },
      { text: 'a bell', italic: true },
      { text: '” and “' },
      { text: 'a rattle', italic: true },
      { text: '” in line 5-6 of paragraph 1?' },
    ],
    options: [
      { key: 'A', text: 'To give examples of sounds that will cause baby to cry' },
      { key: 'B', text: 'To inform that babies are scared of tinkling sound' },
      { key: 'C', text: 'To contrast the reactions of babies to human and nonhuman sounds' },
      { key: 'D', text: 'To give examples of typical toys that babies do not like' },
      { key: 'E', text: 'To explain how babies distinguish between different nonhuman sounds' },
    ],
    correctKey: 'C',
    difficultyLabel: 'Sulit',
    irt: { a: 1.4, b: 0.8 },
    explanation: {
      assessedAspect: "Author's Purpose / Contrast (Tujuan Kontras Penulis)",
      evidenceLocation: 'Paragraf 1, kalimat 4–5',
      evidenceQuote: 'stop crying when they hear a person talking, but not if they hear a bell or the sound of a rattle',
      formal:
        'Penulis menyatakan bahwa bayi merespons suara manusia secara berbeda dari rangsangan bunyi lainnya: mereka berhenti menangis saat mendengar orang berbicara, tetapi tidak demikian ketika mendengar bunyi lonceng ("a bell") atau kerincingan ("a rattle"). Penyebutan kedua contoh bunyi benda ini secara khusus bertujuan mengontraskan reaksi bayi terhadap suara manusia dan suara nonmanusia (C).',
      fastTrack:
        'Ada kata penghubung kontras "but not" antara "a person talking" (human sound) dengan "a bell / a rattle" (nonhuman sounds). Pilih opsi yang mengandung kata "contrast" → (C).',
    },
  },
];
