import type { QuestionItem } from '../types/quiz';

export const QUESTIONS_GROUP_1: QuestionItem[] = [
  {
    id: 'q-1',
    number: 1,
    groupId: 'passage-1',
    category: 'Explicit Information',
    stem: 'By which of the following ways does the salty water reach the surface of the rocks?',
    options: [
      { key: 'A', text: 'By capillary action' },
      { key: 'B', text: 'By restriction' },
      { key: 'C', text: 'By destroying rocks' },
      { key: 'D', text: 'By opening the stones' },
      { key: 'E', text: 'By going down to the bottom' },
    ],
    correctKey: 'A',
    difficultyLabel: 'Mudah',
    irt: { a: 1.05, b: -1.15 },
    explanation: {
      assessedAspect: 'Explicit Information (Informasi Eksplisit)',
      evidenceLocation: 'Paragraf 1, kalimat terakhir',
      evidenceQuote: 'salty water rises from the groundwater by capillary action through tiny spaces in sediment',
      formal:
        'Pertanyaan ini menanyakan cara air asin mencapai permukaan batuan berdasarkan teks. Pada kalimat terakhir paragraf 1 dinyatakan secara eksplisit bahwa air asin naik dari air tanah menuju permukaan melalui "capillary action" (aksi kapiler) melewati celah-celah kecil pada sedimen. Oleh karena itu, pilihan (A) secara langsung sesuai dengan informasi tersurat dalam teks.',
      fastTrack:
        'Cari kata kunci "salty water" dan "reaches the surface" di akhir paragraf 1. Kata yang langsung menjawab "by which way" tepat berada setelah preposisi "by", yaitu "capillary action". Pilih (A) dalam 5 detik.',
    },
  },
  {
    id: 'q-2',
    number: 2,
    groupId: 'passage-1',
    category: 'Main Idea & Emphasis',
    stem: 'What does the author emphasize in the text?',
    options: [
      { key: 'A', text: 'The damaging effects of excessive sugar on your health' },
      { key: 'B', text: 'The destructive effects of salt on rocks.' },
      { key: 'C', text: 'The impressive salt rocks in Arid Dale.' },
      { key: 'D', text: 'The amount of salt produced in Arid Dale.' },
      { key: 'E', text: 'The damaging effects of salt on roads and highways.' },
    ],
    correctKey: 'B',
    difficultyLabel: 'Mudah',
    irt: { a: 1.1, b: -1.0 },
    explanation: {
      assessedAspect: "Main Idea / Author's Emphasis (Fokus Utama Penulis)",
      evidenceLocation: 'Paragraf 1, kalimat 1 & keseluruhan teks',
      evidenceQuote: 'Naturally salt can damage rocks impressively ... crystal prying and wedging',
      formal:
        'Penekanan utama penulis dapat diamati dari kalimat pembuka hingga penutup teks. Paragraf 1 membuka pembahasan mengenai bagaimana garam merusak batuan, lalu menjelaskan mekanisme utamanya yaitu "crystal prying and wedging". Paragraf 2 menguraikan pertumbuhan kristal dan tekanan tambahan dari pemuaian serta hidrasi. Paragraf 3 menutup dengan berbagai jenis garam yang juga menyebabkan pelapukan batuan di seluruh dunia. Pilihan (A) sama sekali tidak relevan, (C) dan (D) terlalu sempit/melenceng, sedangkan (E) hanya contoh pembanding sifat korosif garam pada mobil di jalan raya.',
      fastTrack:
        'Cek kalimat pertama paragraf 1 dan ide besar paragraf 2–3: semuanya membahas "salt destroying/damaging rocks". Eliminasi opsi ekstrem/tidak relevan (sugar, production). Kunci langsung (B).',
    },
  },
  {
    id: 'q-3',
    number: 3,
    groupId: 'passage-1',
    category: 'Reference Words',
    stem: 'The word "it" in the last line of paragraph 1 refers to ____',
    options: [
      { key: 'A', text: 'sediment' },
      { key: 'B', text: 'action' },
      { key: 'C', text: 'capillary' },
      { key: 'D', text: 'salty water' },
      { key: 'E', text: 'Arid Dale' },
    ],
    correctKey: 'D',
    difficultyLabel: 'Mudah',
    irt: { a: 1.0, b: -0.9 },
    explanation: {
      assessedAspect: 'Reference Words (Rujukan Kata Ganti)',
      evidenceLocation: 'Paragraf 1, kalimat terakhir',
      evidenceQuote: 'There, salty water rises from the groundwater ... until it reaches the surface.',
      formal:
        'Kata ganti tunggal "it" pada klausa "until it reaches the surface" merujuk pada subjek utama yang sedang bergerak naik dari air tanah menuju permukaan. Dalam kalimat tersebut, frasa benda yang melakukan aksi "rises from the groundwater" adalah "salty water". Sediment adalah media yang dilewati, capillary action adalah mekanismenya, dan Arid Dale adalah lokasi geografisnya.',
      fastTrack:
        'Substitusikan setiap opsi ke dalam kalimat "until [___] reaches the surface". Yang paling logis naik mencapai permukaan dari air tanah hanyalah "salty water" (D).',
    },
  },
  {
    id: 'q-4',
    number: 4,
    groupId: 'passage-1',
    category: "Author's Purpose & Comparison",
    stem: 'In the italicised sentence of paragraph 2, why does the author compare tree roots with growing salt crystals?',
    stemSpans: [
      { text: 'In the ' },
      { text: 'italicised', italic: true },
      { text: ' sentence of paragraph 2, why does the author compare tree roots with growing salt crystals?' },
    ],
    options: [
      { key: 'A', text: 'They both react quickly to a rise in temperature.' },
      { key: 'B', text: 'They both cause salty water to rise from the groundwater table.' },
      { key: 'C', text: 'they both have chemicals' },
      { key: 'D', text: 'They both force hard surfaces to crack.' },
      { key: 'E', text: 'They both grow as long as water is available.' },
    ],
    correctKey: 'D',
    difficultyLabel: 'Sedang',
    irt: { a: 1.25, b: 0.15 },
    explanation: {
      assessedAspect: "Author's Purpose / Analogy (Tujuan Perbandingan Penulis)",
      evidenceLocation: 'Paragraf 2, kalimat miring (kalimat 4)',
      evidenceQuote: 'Like tree roots breaking up a sidewalk, the growing crystals exert pressure on the rock',
      formal:
        'Analogi pada kalimat miring tersebut membandingkan akar pohon yang memecahkan trotoar keras ("breaking up a sidewalk") dengan kristal garam yang menekan batuan hingga retak dan terbelah ("exert pressure on the rock and eventually pry the rock apart"). Kesamaan fungsional yang ingin ditekankan penulis adalah kemampuan keduanya memberikan tekanan fisik sehingga permukaan keras retak atau pecah.',
      fastTrack:
        'Perhatikan kata kerja utama dalam analogi: "breaking up a sidewalk" vs "pry the rock apart". Keduanya bermakna memaksa permukaan keras (trotoar/batu) retak dan pecah. Pilih (D).',
    },
  },
  {
    id: 'q-5',
    number: 5,
    groupId: 'passage-1',
    category: 'Tone & Attitude',
    stem: 'Tone of the passage is ____',
    options: [
      { key: 'A', text: 'empathetic' },
      { key: 'B', text: 'statutory' },
      { key: 'C', text: 'patronizing' },
      { key: 'D', text: 'condescending' },
      { key: 'E', text: 'explanatory' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Sedang',
    irt: { a: 1.2, b: -0.2 },
    explanation: {
      assessedAspect: 'Tone of the Passage (Nada Penulis)',
      evidenceLocation: 'Keseluruhan Paragraf 1–3',
      evidenceQuote: 'Salt breaks rocks apart principally by a process called crystal prying and wedging.',
      formal:
        'Sepanjang tiga paragraf, penulis menggunakan gaya bahasa ilmiah yang netral, objektif, dan sistematis untuk menjelaskan proses alamiah pelapukan batuan oleh garam beserta contoh dan jenis senyawanya. Tidak ada nuansa belas kasihan ("empathetic"), hukum/peraturan ("statutory"), maupun sikap menggurui/merendahkan pembaca ("patronizing" / "condescending"). Oleh karena itu, nada teks paling tepat disebut "explanatory" (menjelaskan).',
      fastTrack:
        'Teks sains faktual yang menguraikan proses "bagaimana" dan "mengapa" tanpa emosi hampir selalu bernada informatif atau "explanatory". Langsung eliminasi nada negatif (C, D) dan emosional (A).',
    },
  },
  {
    id: 'q-6',
    number: 6,
    groupId: 'passage-1',
    category: 'True / False Verification',
    stem: 'Which is TRUE about the effects of salts on rocks?',
    options: [
      { key: 'A', text: 'Salt damage at the seashore is more severe than salt damage in Arid Dale.' },
      { key: 'B', text: 'Arid Dale is more severe than the seashore floods' },
      { key: 'C', text: 'Only two types of salts cause prying and wedging.' },
      { key: 'D', text: 'Salts usually cause damage only in combination with ice.' },
      { key: 'E', text: 'A variety of salts can damage rocks' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Sedang',
    irt: { a: 1.15, b: -0.35 },
    explanation: {
      assessedAspect: 'True/False Verification (Verifikasi Pernyataan Benar)',
      evidenceLocation: 'Paragraf 3, kalimat 1–2',
      evidenceQuote: 'Weathering by a variety of salts, though often subtle, is a worldwide phenomenon.',
      formal:
        'Pernyataan (A) dan (B) tidak pernah dibahas karena teks tidak membandingkan pantai (seashore) dengan Arid Dale. Pernyataan (C) keliru karena selain halite (natrium klorida), karbonat dan sulfat juga menyebabkan prying and wedging (lebih dari dua jenis). Pernyataan (D) keliru karena garam pada jalan ber-es hanya disebutkan sebagai contoh korosi kimia pada mobil, bukan syarat merusak batu. Pernyataan (E) sesuai langsung dengan kalimat kedua paragraf 3 yang menyatakan pelapukan oleh beragam jenis garam ("a variety of salts").',
      fastTrack:
        'Waspadai kata mutlak "Only" di (C) dan (D) serta informasi asing "seashore" di (A) dan (B). Frasa "a variety of salts" langsung terlihat jelas di paragraf 3, jadi pilih (E).',
    },
  },
  {
    id: 'q-7',
    number: 7,
    groupId: 'passage-1',
    category: 'Vocabulary in Context',
    stem: 'Which of the following is closest in meaning to the underlined word in paragraph 3?',
    options: [
      { key: 'A', text: 'Not emulated' },
      { key: 'B', text: 'Not restricted' },
      { key: 'C', text: 'Not opaque' },
      { key: 'D', text: 'Not consigned' },
      { key: 'E', text: 'Not scripted' },
    ],
    correctKey: 'B',
    difficultyLabel: 'Mudah',
    irt: { a: 1.05, b: -0.75 },
    explanation: {
      assessedAspect: 'Vocabulary in Context (Sinonim Kontekstual)',
      evidenceLocation: 'Paragraf 3, kalimat terakhir (frasa bergaris bawah)',
      evidenceQuote: 'Not limited to arid regions, intense salt weathering occurs mostly in salt-rich places.',
      formal:
        'Frasa yang digarisbawahi pada paragraf 3 adalah "Not limited" yang berarti "tidak terbatas (hanya pada)". Dalam konteks kalimatnya, fenomena pelapukan garam yang kuat tidak hanya terbatas di daerah gersang, melainkan juga terjadi di berbagai lokasi kaya garam lainnya. Sinonim terdekat dari "limited" adalah "restricted" (dibatasi).',
      fastTrack:
        'Padanan langsung: limited = restricted (terbatas/dibatasi). Opsi lain berarti ditiru (emulated), buram (opaque), dikirim/dititipkan (consigned), dan diatur naskahnya (scripted). Pilih (B).',
    },
  },
  {
    id: 'q-8',
    number: 8,
    groupId: 'passage-1',
    category: 'Text Structure & Prediction',
    stem: 'What will the paragraph following the passage most probably discuss?',
    stemSpans: [
      { text: 'What will ' },
      { text: 'the paragraph following', italic: true },
      { text: ' the passage most probably discuss?' },
    ],
    options: [
      { key: 'A', text: 'The use of salts to control ice' },
      { key: 'B', text: 'Salt, the elements of rocks' },
      { key: 'C', text: 'Other places, excessive of salts' },
      { key: 'D', text: 'Salts that influence the weather of the regions' },
      { key: 'E', text: 'Other areas where salt weathering takes place' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Sulit',
    irt: { a: 1.35, b: 0.85 },
    explanation: {
      assessedAspect: 'Preceding / Following Paragraph (Prediksi Paragraf Lanjutan)',
      evidenceLocation: 'Paragraf 3, kalimat terakhir',
      evidenceQuote: 'Not limited to arid regions, intense salt weathering occurs mostly in salt-rich places.',
      formal:
        'Prediksi paragraf berikutnya harus menyambung topik baru yang diperkenalkan pada kalimat terakhir paragraf penutup. Kalimat terakhir paragraf 3 menyebutkan bahwa pelapukan garam tidak terbatas pada wilayah gersang saja, melainkan paling intens terjadi di tempat-tempat kaya garam di berbagai penjuru dunia. Oleh karena itu, kelanjutan paling koheren dan gramatikal adalah pembahasan tentang wilayah atau area lain tempat pelapukan garam terjadi (E). Opsi (C) memiliki struktur kalimat yang tidak baku dan tidak menyebut proses pelapukannya.',
      fastTrack:
        'Baca kalimat paling akhir teks! Ada petunjuk transisi "Not limited to arid regions ... salt-rich places". Maka paragraf berikutnya pasti mencontohkan "other areas where salt weathering takes place" (E).',
    },
  },
  {
    id: 'q-9',
    number: 9,
    groupId: 'passage-1',
    category: 'Inference & Evaluation',
    stem: 'Based on the passage, which do you think should be extremely high in their amounts in order for them to be able to pry rocks apart?',
    options: [
      { key: 'A', text: 'Meteorites' },
      { key: 'B', text: 'Carbonites' },
      { key: 'C', text: 'Dusts' },
      { key: 'D', text: 'Sullen' },
      { key: 'E', text: 'Salts' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Mudah',
    irt: { a: 0.95, b: -1.35 },
    explanation: {
      assessedAspect: 'Inference (Kesimpulan Logis)',
      evidenceLocation: 'Paragraf 1 kalimat 2 & Paragraf 3 kalimat 3',
      evidenceQuote: 'there is much salt ... intense salt weathering occurs mostly in salt-rich places.',
      formal:
        'Dari keseluruhan bacaan ditegaskan bahwa syarat utama terjadinya pelapukan kuat yang sanggup membelah batuan adalah konsentrasi garam yang sangat melimpah ("much salt", "salt-rich places"). Meteorit, debu, "carbonites" (bukan carbonates), dan "sullen" (kata sifat murung) tidak berperan dalam mekanisme pelapukan kristal pada teks.',
      fastTrack:
        'Ini soal bonus! Subjek tunggal yang terus dibahas sebagai pelaku pemecah batu di seluruh bacaan adalah "Salts" (E).',
    },
  },
  {
    id: 'q-10',
    number: 10,
    groupId: 'passage-1',
    category: 'True / False Verification',
    stem: 'Which of the following is FALSE according to the passage?',
    options: [
      { key: 'A', text: 'Slight pressure causes rock to pry apart' },
      { key: 'B', text: 'Rocks suck water through capillary passages' },
      { key: 'C', text: 'Arid Dale has so much salt' },
      { key: 'D', text: 'Salt can damage rocks' },
      { key: 'E', text: 'Growing crystal puts pressure on the rock' },
    ],
    correctKey: 'A',
    difficultyLabel: 'Sulit',
    irt: { a: 1.4, b: 0.95 },
    explanation: {
      assessedAspect: 'False Statement Identification (Pernyataan Tidak Sesuai)',
      evidenceLocation: 'Paragraf 2, kalimat 4–5',
      evidenceQuote: 'exert pressure on the rock and eventually pry the rock apart ... additional stresses',
      formal:
        'Mari verifikasi setiap opsi: (B) benar menurut kalimat 1 paragraf 2 bahwa saluran kapiler dalam batu menyerap air garam; (C) benar menurut kalimat 2 paragraf 1 ("there is much salt"); (D) benar menurut kalimat 1 paragraf 1 ("salt can damage rocks impressively"); (E) benar menurut kalimat 4 paragraf 2 ("growing crystals exert pressure"). Sebaliknya, (A) keliru karena teks menyatakan kristal harus terus tumbuh dan diperkuat pemuaian termal/hidrasi yang memberi tekanan tambahan sebelum batuan akhirnya terbelah, bukan sekadar tekanan ringan ("slight pressure").',
      fastTrack:
        'Gunakan teknik eliminasi pernyataan benar! B, C, D, dan E semuanya tertera gamblang hampir sama persis di teks. Tersisa (A) dengan kata pelemah "slight pressure" yang menyimpang dari fakta teks.',
    },
  },
  {
    id: 'q-11',
    number: 11,
    groupId: 'passage-1',
    category: 'Main Idea & Emphasis',
    stem: 'The main idea of the text is ____.',
    options: [
      { key: 'A', text: 'Most stones have huge passages to exert pressure' },
      { key: 'B', text: 'Prying and wedging happens by soaking the rocks in salt water' },
      { key: 'C', text: 'Crystal prying and wedging usually takes place in fresh water' },
      { key: 'D', text: 'Limited amount of salt in Arid Dale directly relates to weathering' },
      { key: 'E', text: 'Crystal prying or wedging is due to the salt pressure along the cracks and in the openings in the rocks' },
    ],
    correctKey: 'E',
    difficultyLabel: 'Sedang',
    irt: { a: 1.3, b: 0.25 },
    explanation: {
      assessedAspect: 'Main Idea (Gagasan Utama Bacaan)',
      evidenceLocation: 'Paragraf 1 & 2 (keseluruhan mekanisme utama)',
      evidenceQuote: 'formation of salt crystals along the cracks or in the other openings within stones ... exert pressure',
      formal:
        'Empat opsi pertama secara eksplisit bertentangan dengan isi teks: (A) celahnya sangat kecil ("tiny spaces"), bukan besar ("huge"); (B) terjadi lewat pembasahan dasar batu, bukan merendam ("not by soaking"); (C) terjadi di air asin ("salt water"), bukan air tawar; (D) Arid Dale memiliki sangat banyak garam, bukan sedikit ("limited"). Pilihan (E) merangkum inti mekanisme utama secara tepat, yakni pemecahan/pengungkitan batuan akibat tekanan garam di sepanjang retakan dan celah batu.',
      fastTrack:
        'Deteksi kata jebakan kontradiktif: huge (salah), soaking (salah), fresh water (salah), limited (salah). Hanya (E) yang bebas kontradiksi dan merangkum inti paragraf 1–2.',
    },
  },
  {
    id: 'q-12',
    number: 12,
    groupId: 'passage-1',
    category: 'Explicit Information',
    stem: 'What can be indicated from Sentence 1, Paragraph 3?',
    options: [
      { key: 'A', text: 'The dominant salt in Arid Dale is neither halite nor sodium' },
      { key: 'B', text: 'Either halite or sodium chloride is the dominant salt in Arid Dale' },
      { key: 'C', text: 'Only carbonate can cause prying' },
      { key: 'D', text: "Sulphates can't cause wedging" },
      { key: 'E', text: 'There is no salt in Arid Dale' },
    ],
    correctKey: 'B',
    difficultyLabel: 'Sedang',
    irt: { a: 1.2, b: -0.1 },
    explanation: {
      assessedAspect: 'Sentence Comprehension (Pemahaman Kalimat Spesifik)',
      evidenceLocation: 'Paragraf 3, kalimat 1',
      evidenceQuote: 'The dominant salt in Arid Dale is halite, or sodium chloride',
      formal:
        'Kalimat 1 paragraf 3 menyatakan bahwa garam dominan di Arid Dale adalah "halite, or sodium chloride" (halit atau nama kimianya natrium klorida), sementara karbonat dan sulfat juga ikut menyebabkan prying dan wedging. Dengan demikian, (A), (C), (D), dan (E) bertentangan langsung dengan kalimat tersebut. Pilihan (B) benar karena menyatakan bahwa halite atau sodium chloride merupakan garam dominan di Arid Dale.',
      fastTrack:
        'Soal menunjuk kalimat spesifik: langsung lompat ke kalimat 1 paragraf 3. Pola "halite, or sodium chloride" langsung selaras dengan (B). Eliminasi opsi negatif (neither, only, can\'t, no).',
    },
  },
];
