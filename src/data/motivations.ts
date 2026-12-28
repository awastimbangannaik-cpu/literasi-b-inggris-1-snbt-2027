export interface SlideMotivation {
  header: string;
  footer: string;
}

export const HEADER_MOTIVATIONS: string[] = [
  'Bacaan boleh panjang, semangat jangan pendek!',
  'Reading is hard, but giving up is harder!',
  'Otak boleh loading, tetapi jangan sampai timeout!',
  'Keep calm, read carefully, and conquer the test!',
  'Jangan takut teks panjang, masa depanmu lebih panjang!',
];

export const FOOTER_MOTIVATIONS: string[] = [
  'Satu soal lebih dekat menuju kampus impian!',
  'Jangan asal memilih, mantan saja perlu pertimbangan!',
  'Fokus membaca, bukan fokus mencari alasan!',
  'Eliminasi yang jelas salah, kunci yang terbukti benar di teks!',
  'Tarik napas, cerna konteks, eksekusi jawaban terbaikmu!',
];

export function getMotivationForSlide(slideIndex: number): SlideMotivation {
  const safeIndex = Math.abs(Math.floor(slideIndex));
  const header = HEADER_MOTIVATIONS[safeIndex % HEADER_MOTIVATIONS.length];
  const footer = FOOTER_MOTIVATIONS[(safeIndex + 1) % FOOTER_MOTIVATIONS.length];
  return { header, footer };
}

export function getResultMotivation(scaledScore: number): string {
  if (scaledScore >= 700) {
    return 'Performa luar biasa! Pertahankan ketajaman membaca dan akurasi bukti teksmu menuju SNBT 2027.';
  }
  if (scaledScore >= 600) {
    return 'Sudah sangat solid! Tinggal poles ketelitian pada soal inferensi dan pengecualian agar tembus skor elit.';
  }
  if (scaledScore >= 500) {
    return 'Fondasi sudah bagus! Fokus baca pembahasan cara cepat pada kategori yang masih rawan keliru.';
  }
  return 'Setiap skor awal adalah bahan bakar! Ulangi teks, pelajari bukti kalimatnya, dan tingkatkan bertahap.';
}
