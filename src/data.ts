// Ganti seluruh konten di file ini dengan karyamu sendiri.
export type Film = { id: string; title: string; tagline: string; year: number; dur: string; cat: string; seed: string; tint: string; synopsis: string; video?: string }
export const films: Film[] = [
  { id: 'pasang', title: 'Pasang Surut', tagline: 'Laut tak pernah menunggu siapa pun.', year: 2025, dur: '42 mnt', cat: 'Sosial', seed: 'sea1', tint: '#2b0d13', synopsis: 'Setahun mengikuti keluarga nelayan di pesisir utara Jawa yang menghadapi abrasi dan pergantian generasi.' },
  { id: 'kopi', title: 'Kopi Terakhir Pak Darman', tagline: 'Ada yang pulang, ada yang bertahan.', year: 2024, dur: '27 mnt', cat: 'Potret', seed: 'coffee2', tint: '#4a2410', synopsis: 'Potret petani kopi berusia 78 tahun yang menolak menjual kebunnya kepada pengembang.' },
  { id: 'rel', title: 'Stasiun yang Terlupa', tagline: 'Waktu berhenti di peron yang sama.', year: 2024, dur: '18 mnt', cat: 'Sosial', seed: 'train3', tint: '#0f3033', synopsis: 'Jalur kereta tua dan orang-orang yang masih menunggu di stasiun kecil yang nyaris ditutup.' },
  { id: 'hutan', title: 'Senyap di Kaki Gunung', tagline: 'Hutan mendengar lebih banyak dari kita.', year: 2023, dur: '35 mnt', cat: 'Alam', seed: 'forest4', tint: '#13302a', synopsis: 'Tiga musim bersama penjaga hutan adat yang merawat mata air desanya.' },
  { id: 'dapur', title: 'Dapur Ibu Rukmini', tagline: 'Resep yang tak pernah ditulis.', year: 2023, dur: '14 mnt', cat: 'Potret', seed: 'kitchen5', tint: '#4a1a12', synopsis: 'Film pendek tentang warung kecil, antrean subuh, dan ingatan yang diwariskan lewat rasa.' },
  { id: 'kabut', title: 'Kabut Dieng', tagline: 'Di sini, pagi datang lebih lambat.', year: 2022, dur: '31 mnt', cat: 'Alam', seed: 'mist6', tint: '#1e2b3a', synopsis: 'Petani kentang dataran tinggi menghadapi embun beku dan harga yang tak menentu.' },
]
export const cats = ['Semua', 'Sosial', 'Potret', 'Alam']
export const bts = [
  { seed: 'bts1', note: 'subuh, 04.40 — menunggu cahaya pertama', rot: -2 },
  { seed: 'bts2', note: 'baterai tinggal 9%. lanjut.', rot: 1.5 },
  { seed: 'bts3', note: 'wawancara di dapur, suara kompor ikut masuk', rot: -1 },
  { seed: 'bts4', note: 'perahu bocor, kamera selamat', rot: 2 },
  { seed: 'bts5', note: 'rapat kecil sebelum take terakhir', rot: -1.5 },
  { seed: 'bts6', note: 'mengedit sampai listrik padam', rot: 1 },
  { seed: 'bts7', note: 'hujan datang. kami tetap merekam.', rot: -2 },
]
export const posts = [
  { id: 1, title: 'Belajar diam di depan kamera orang lain', date: '12 Nov 2026', read: '6 mnt', body: 'Tiga bulan pertama di pesisir, kami hampir tidak menyalakan kamera. Kami ikut melaut, ikut menjemur ikan, ikut diam. Baru di bulan keempat, seorang nelayan berkata: "Sekarang boleh." Dokumenter dimulai dari izin, bukan dari rekaman.' },
  { id: 2, title: 'Mengapa kami memilih hitam putih untuk satu bab', date: '30 Okt 2026', read: '4 mnt', body: 'Warna kadang terlalu ramai untuk kesedihan. Di bab tentang rumah yang ditinggalkan, kami melepas warna supaya penonton melihat bentuk, cahaya, dan jeda.' },
  { id: 3, title: 'Catatan suara: merekam sunyi', date: '2 Okt 2026', read: '5 mnt', body: 'Sunyi tidak pernah benar-benar kosong. Kami merekam lima menit ruang kosong di setiap lokasi — "room tone" — dan sering kali justru itulah yang paling jujur di ruang penyuntingan.' },
  { id: 4, title: 'Anggaran kecil, kru kecil, cerita besar', date: '14 Sep 2026', read: '7 mnt', body: 'Kru empat orang, satu mobil, dua lensa. Keterbatasan memaksa kami memilih: apa yang benar-benar perlu dilihat penonton? Itu pertanyaan yang kami bawa ke setiap proyek.' },
]
