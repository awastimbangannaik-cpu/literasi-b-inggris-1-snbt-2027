const page1Url = '/assets/pdf_pages/page_1.jpg';
const page2Url = '/assets/pdf_pages/page_2.jpg';
const page3Url = '/assets/pdf_pages/page_3.jpg';
const page4Url = '/assets/pdf_pages/page_4.jpg';

export interface StimulusImageCrop {
  imageUrl: string;
  /** Percentage offsets matching the 1275x1800 PDF page dimensions */
  topPercent: number;
  heightPercent: number;
  leftPercent: number;
  widthPercent: number;
  aspectRatio: string;
  alt: string;
}

export interface StimulusPageRef {
  label: string;
  pageNumber: number;
  imageUrl: string;
}

export interface StimulusGroupData {
  id: string;
  slideIndex: number;
  title: string;
  subtitle: string;
  sourceNote: string;
  questionNumbers: number[];
  crop: StimulusImageCrop;
  fullPages: StimulusPageRef[];
  narrationSummary: string;
  paragraphHighlights: Array<{
    paragraph: string;
    focus: string;
  }>;
}

export const STIMULUS_GROUPS: StimulusGroupData[] = [
  {
    id: 'passage-1',
    slideIndex: 0,
    title: 'Teks Bacaan 1 — Soal Nomor 1–12',
    subtitle: 'Pelapukan Batuan oleh Garam di Arid Dale (Halaman 38–39)',
    sourceNote: 'Naskah asli PDF · 3 Paragraf',
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    crop: {
      imageUrl: page1Url,
      topPercent: 5.9,
      heightPercent: 33.2,
      leftPercent: 3.5,
      widthPercent: 93.0,
      aspectRatio: '1185 / 598',
      alt: 'Stimulus Teks Bacaan 1 asli dari PDF halaman 38 mengenai proses pelapukan batuan akibat kristal garam di Arid Dale.',
    },
    fullPages: [
      { label: 'Halaman 1 (Soal 1–5)', pageNumber: 1, imageUrl: page1Url },
      { label: 'Halaman 2 (Soal 6–12)', pageNumber: 2, imageUrl: page2Url },
    ],
    narrationSummary:
      'Ringkasan navigasi teks bacaan satu. Paragraf pertama menjelaskan kerusakan batuan oleh garam di wilayah panas dan kering Arid Dale melalui proses pengangkatan air asin lewat aksi kapiler dari air tanah ke permukaan. Paragraf kedua membahas penguapan dan pertumbuhan kristal garam di celah batuan yang menimbulkan tekanan fisik layaknya akar pohon memecahkan trotoar, ditambah pemuaian termal halite serta hidrasi sulfat. Paragraf ketiga memaparkan jenis garam dominan yaitu halite atau natrium klorida serta garam lain seperti karbonat dan sulfat, dan menegaskan bahwa pelapukan garam merupakan fenomena global di tempat kaya garam.',
    paragraphHighlights: [
      { paragraph: 'Paragraf 1', focus: 'Mekanisme awal: aksi kapiler membawa air asin dari tanah ke bawah batu.' },
      { paragraph: 'Paragraf 2', focus: 'Pertumbuhan kristal, analogi akar pohon, pemuaian termal, dan hidrasi.' },
      { paragraph: 'Paragraf 3', focus: 'Jenis garam (halite/NaCl, karbonat, sulfat) dan persebaran global.' },
    ],
  },
  {
    id: 'passage-2',
    slideIndex: 1,
    title: 'Teks Bacaan 2 — Soal Nomor 13–20',
    subtitle: 'Persepsi Bicara Bayi & Tahap Awal Bahasa (Halaman 40–41)',
    sourceNote: 'Naskah asli PDF · 4 Paragraf',
    questionNumbers: [13, 14, 15, 16, 17, 18, 19, 20],
    crop: {
      imageUrl: page3Url,
      topPercent: 5.8,
      heightPercent: 39.2,
      leftPercent: 3.5,
      widthPercent: 93.0,
      aspectRatio: '1185 / 706',
      alt: 'Stimulus Teks Bacaan 2 asli dari PDF halaman 40 mengenai kepekaan bayi terhadap suara manusia dan perkembangan awal bahasa.',
    },
    fullPages: [
      { label: 'Halaman 3 (Soal 13–15)', pageNumber: 3, imageUrl: page3Url },
      { label: 'Halaman 4 (Soal 16–20)', pageNumber: 4, imageUrl: page4Url },
    ],
    narrationSummary:
      'Ringkasan navigasi teks bacaan dua. Paragraf pertama menjelaskan temuan riset bahwa bayi sejak bulan pertama sudah membedakan suara manusia dari bunyi benda seperti lonceng atau mainan kerincingan, serta pada usia enam hingga tujuh minggu mampu membedakan intonasi naik dan turun. Paragraf kedua menguraikan bagaimana ibu di berbagai budaya mempermudah belajar bahasa dengan kalimat pendek, bunyi sederhana, intonasi tinggi, ekspresi wajah berlebihan, vokal panjang, dan penekanan kata tertentu. Paragraf ketiga menyoroti kemampuan bawaan bayi membedakan bunyi ujaran halus. Paragraf keempat membahas kesenangan sensorik bayi mendengarkan lagu atau cerita.',
    paragraphHighlights: [
      { paragraph: 'Paragraf 1', focus: 'Respons bayi terhadap suara manusia vs bunyi nonmanusia & intonasi.' },
      { paragraph: 'Paragraf 2', focus: 'Modifikasi tuturan ibu di enam budaya berbeda.' },
      { paragraph: 'Paragraf 3', focus: 'Kemampuan bawaan bayi membedakan bunyi ujaran halus.' },
      { paragraph: 'Paragraf 4', focus: 'Kesenangan sensorik bayi saat mendengar lagu dan cerita.' },
    ],
  },
];
