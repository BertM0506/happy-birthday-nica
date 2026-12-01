/**
 * Konfigurasi Terpusat — Happy Birthday Nica Sayangku
 * ---------------------------------------------------------------------------
 * Edit seluruh teks ucapan, judul lagu, link audio, dan ekstensi foto di sini.
 */

export const SITE_CONFIG = {
  recipientName: 'Nica Sayangku',
  shortName: 'Nica',
  specialDate: '02 Desember 2026',
  editionLabel: 'Edisi Spesial Ulang Tahun',
  footerSignature: 'Dibuat dengan seluruh doa dan kasih sayang untuk Nica.',

  // Pengaturan default ekstensi foto di folder public/images/
  // Aplikasi otomatis memuat .webp terkompresi lebih dulu, lalu fallback ke .jpeg / .jpg / .png
  photoExtension: 'webp',
  fallbackExtensions: ['webp', 'jpeg', 'jpg', 'png'],

  hero: {
    eyebrow: '02 Desember 2026 • Kejutan Kecil Untukmu',
    bowHint: 'Tarik atau Klik Busur untuk Membuka Kejutan Nica',
    bowSubHint: 'Nyalakan suara perangkatmu untuk menikmati alunan musik',
    blowHint: 'Tutup mata sejenak, panjatkan doamu, lalu tiup lilinnya:',
    blowButton: 'Tiup Lilin',
    blowMicButton: 'Tiup via Mikrofon',
    relightButton: 'Nyalakan Lilin Lagi',
    wishGrantedText:
      'Make a wish, Nica Sayangku — semoga setiap doa baikmu di 02 Desember 2026 dikabulkan satu per satu.',
    headlinePrefix: 'Happy Birthday,',
    headlineScript: 'Nica Sayangku',
    subheadline:
      'Untuk setiap senyum yang menenangkan, kebaikan yang tulus, dan langkah-langkah indah yang sedang kamu perjuangkan.',
    ctaButton: 'Lanjut Membuka Kenangan Kita',
  },

  audio: {
    // File audio di public/audio/ atau isi externalUrl jika memakai link online
    localSrc: './audio/Perunggu - Berhasil.mp3',
    externalUrl: '',
    songTitle: 'Berhasil',
    artistLabel: 'Perunggu',
    // Jika file audio belum tersedia, aplikasi otomatis memainkan alunan musik-box lembut (Web Audio)
    enableMusicBoxFallback: true,
  },

  // Bagian 1 — "Tentang Dirimu" (Foto 1 s.d. 4 di public/images/)
  aboutHer: {
    chapter: 'Bagian I',
    title: 'Tentang Dirimu',
    subtitle:
      'Potret-potret kecil tentang bagaimana caramu hadir membawa hangat—lewat senyum, ketulusan, dan pesona yang tak pernah dibuat-buat.',
    photos: [
      {
        id: '1',
        fileBase: '1',
        tag: 'No. 01 • Ketulusan',
        title: 'Senyum yang Menenangkan',
        quote:
          'Di tengah riuhnya hari, caramu tersenyum selalu berhasil membuat segalanya terasa lebih ringan dan hangat.',
        aspectClass: 'aspect-[3/4]',
        focalPoint: '50% 35%',
      },
      {
        id: '2',
        fileBase: '2',
        tag: 'No. 02 • Pesona',
        title: 'Anggun Apa Adanya',
        quote:
          'Kamu tidak perlu berusaha menjadi siapa-siapa—cukup menjadi Nica, dan itu sudah lebih dari cukup untuk membuatku jatuh hati berkali-kali.',
        aspectClass: 'aspect-[3/4]',
        focalPoint: '50% 28%',
      },
      {
        id: '3',
        fileBase: '3',
        tag: 'No. 03 • Keceriaan',
        title: 'Sisi Ceriamu yang Istimewa',
        quote:
          'Aku suka bagaimana kamu tetap bisa tertawa lepas dan membawa energi baik ke mana pun langkahmu pergi.',
        aspectClass: 'aspect-[3/4]',
        focalPoint: '50% 22%',
      },
      {
        id: '4',
        fileBase: '4',
        tag: 'No. 04 • Kehangatan',
        title: 'Cahaya di Setiap Momen',
        quote:
          'Terima kasih sudah selalu menjadi pribadi yang manis, penuh perhatian, dan begitu berharga di hidupku.',
        aspectClass: 'aspect-[4/3]',
        focalPoint: '50% 25%',
      },
    ],
  },

  // Bagian 2 — "Kita & Cerita Kita" (Foto 5 & 6 di public/images/)
  ourStory: {
    chapter: 'Bagian II',
    title: 'Kita & Cerita Kita',
    subtitle:
      'Bukan hanya tentang ke mana kita pergi, tapi tentang rasa syukur karena punya satu sama lain untuk bertumbuh bersama.',
    narrative:
      'Dari momen-momen sederhana hingga tawa kecil yang sering kali tak terencana, setiap detik bersamamu adalah cerita yang ingin selalu kusimpan rapi. Semoga kita terus saling menggenggam, saling menguatkan, dan bertumbuh menjadi versi terbaik bersama.',
    photos: [
      {
        id: '5',
        fileBase: '5',
        tag: 'Kenangan 05',
        title: 'Dekat Tanpa Jarak',
        caption:
          'Hal-hal kecil seperti menatap kamera berdua sambil tertawa pelan selalu jadi pengingat betapa beruntungnya aku memilikimu.',
        aspectClass: 'aspect-square',
        focalPoint: '50% 28%',
      },
      {
        id: '6',
        fileBase: '6',
        tag: 'Kenangan 06',
        title: 'Melangkah Beriringan',
        caption:
          'Selama tanganmu masih ada di genggamanku, aku ingin selalu menemani setiap langkah dan proses yang kamu jalani.',
        aspectClass: 'aspect-[3/4]',
        focalPoint: '50% 42%',
      },
    ],
  },

  // Bagian 3 — Surat Cinta & Harapan 02 Desember 2026
  loveLetter: {
    chapter: 'Bagian III',
    title: 'Surat Cinta & Harapan',
    dateLabel: '02 Desember 2026',
    envelopePrompt: 'Ketuk Segel Lilin untuk Membuka Surat',
    salutation: 'Untuk Nica Sayangku,',
    paragraphs: [
      'Selamat ulang tahun sayangku, cintaku, cantikku. Panjang umur dan sehat selalu ya. Di umur yang baru ini, aku berdoa semoga kamu semakin dewasa, lebih bijak, terbuka pikirannya, dimudahkan segala urusannya, dan dikelilingi hal-hal serta orang-orang baik.',
      'Semangat terus menjalani hari-harimu ya sayang, lawan rasa malasnya, dan lebih percaya sama kemampuan diri kamu sendiri. Sebentar lagi kamu akan menghadapi ujian masuk kuliah—aku doakan setiap usahamu membuahkan kelancaran, ketenangan, dan hasil terbaik hingga diterima di universitas dan jurusan impianmu. Jangan pernah merasa tidak mampu atau terlalu keras pada diri sendiri, ya.',
      'Aku selalu ada di sini untukmu. Tolong libatkan aku dalam setiap prosesmu—bukan hanya saat berhasil, tapi juga saat kamu lelah, berjuang, atau butuh tempat bercerita. Kamu tidak harus menghadapi semuanya sendirian.',
      'Terima kasih sudah hadir dan menjadi bagian dari hariku. Aku bersyukur dan beruntung bisa mengenal, menyayangi, dan tumbuh bersamamu. Sekali lagi, happy birthday sayangku. Jangan lupa bahagia, aku sayang banget sama kamu dan akan selalu mendoakan yang terbaik untukmu. ❤️',
    ],
    closing: 'Selalu bersamamu,',
    signature: 'Orang yang selalu menyayangimu',
  },

  // Bagian 4 — Jar of Wishes / Send Love
  jarOfWishes: {
    chapter: 'Bagian IV',
    title: 'Kapsul Semangat & Cinta',
    subtitle:
      'Setiap kali kamu merasa lelah atau butuh pengingat kecil, ketuk tombol hati di bawah ini untuk membuka pesan dariku.',
    buttonLabel: 'Kirim Cinta & Semangat',
    counterLabel: 'Pelukan & Doa Terkirim',
    wishes: [
      {
        category: 'Ujian Masuk Kuliah',
        text: 'Kamu jauh lebih mampu daripada yang kamu kira, sayang. Tarik napas pelan, percaya proses belajarmu—universitas dan jurusan impianmu menanti usaha terbaikmu.',
      },
      {
        category: 'Pengingat Istirahat',
        text: 'Kalau hari ini terasa berat, tidak apa-apa berhenti sebentar. Minum air putih, istirahat yang cukup, dan jangan pernah terlalu keras pada dirimu sendiri ya.',
      },
      {
        category: 'Selalu Ada Untukmu',
        text: 'Ingat ya, kamu tidak pernah sendirian. Kapan pun kamu lelah atau cuma butuh didengarkan, aku selalu siap jadi tempatmu pulang dan bercerita.',
      },
      {
        category: 'Lawan Rasa Malas',
        text: 'Mulai dari langkah kecil hari ini saja sudah hebat kok, Nica. Konsistensi kecil setiap hari jauh lebih berarti daripada menunggu semuanya sempurna.',
      },
      {
        category: 'Ungkapan Sayang',
        text: 'Aku bangga sekali padamu—bukan cuma saat kamu berhasil, tapi juga setiap kali kamu memilih untuk tetap bangkit dan mencoba lagi. Aku sayang kamu sekali.',
      },
      {
        category: 'Doa 02 Desember',
        text: 'Semoga langkahmu di usia baru ini selalu dilapangkan, hatimu selalu ditenangkan, dan kebahagiaan selalu menemukan jalannya pulang kepadamu.',
      },
    ],
  },
};
