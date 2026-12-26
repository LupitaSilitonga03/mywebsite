/**
 * ============================================================
 *  PENGATURAN KONTEN — WEBSITE UNTUK MAMI & PAPI
 * ============================================================
 *  Semua tulisan, nama, tanggal, kenangan, dan foto
 *  bisa diubah langsung di file ini tanpa perlu mengutak-atik
 *  kode tampilan.
 *
 *  Cara menambah foto asli:
 *  1. Masukkan file foto ke dalam folder "assets/photos/"
 *     (contoh: assets/photos/mami-1.jpg)
 *  2. Isi properti `photo` di bawah dengan nama file tersebut:
 *     photo: "assets/photos/mami-1.jpg"
 *  3. Selama `photo` masih kosong (""), tampilan akan memakai
 *     bingkai artistik bernuansa hangat secara otomatis.
 */

window.SITE_CONTENT = {
  // Pengaturan umum (halaman awal / pilih Mami atau Papi)
  general: {
    siteTitle: "Untuk Mami & Papi",
    eyebrow: "Ruang Kecil Keluarga",
    headline: "Untuk Mami\n& Papi",
    subtitle:
      "Bagi kami, Hari Ayah dan Hari Ibu bukan hanya satu hari dalam setahun—tapi setiap hari. Dua ruang kecil ini dibuat khusus untuk dua orang paling berharga dalam hidup kami. Pilih salah satu untuk masuk.",
    senderName: "Anak-anakmu", // Ganti dengan nama panggilan bersama jika mau
    video: {
      url: "https://drive.google.com/file/d/1iTrlCFFLi1O5mOX-dLgF95CBZZFts35C/view?usp=drivesdk",
      portalLabel: "Tonton Video Spesial dari Kami",
      buttonLabel: "Tonton Video untuk Mami & Papi",
    },
    footerNote: "Dibuat pribadi dengan penuh cinta, hanya untuk Mami & Papi.",
  },

  // ============================================================
  //  KONTEN KHUSUS MAMI (HARI IBU)
  // ============================================================
  mami: {
    label: "Mami",
    badge: "Hari Ibu",
    dateLabel: "22 Desember",
    portalTagline: "Untuk pelukan terhangat, doa yang tak pernah putus, dan rumah yang selalu terasa pulang.",
    portalCta: "Buka untuk Mami",
    heroArt: "assets/photos/mami-hero.jpg",
    heroGreeting: "Selamat Hari Ibu,",
    heroName: "Mami",
    heroSubtitle:
      "Terima kasih sudah menjadi rumah paling tenang, pendengar paling sabar, dan doa paling tulus yang selalu menyertai setiap langkah kami.",
    heroPhoto: "assets/photos/mami-hero.jpg",

    letter: {
      eyebrow: "Sepucuk Surat Kecil",
      title: "Terima Kasih, Mami",
      salutation: "Untuk Mami tersayang,",
      paragraphs: [
        "Mungkin kami tidak selalu pandai mengucapkannya setiap hari, tapi kami ingin Mami tahu bahwa hampir semua hal baik dalam hidup kami dimulai dari kasih sayang dan kesabaran Mami.",
        "Dari hal-hal sederhana seperti menanyakan sudah makan atau belum, memastikan kami baik-baik saja meski kita sedang berjauhan, sampai doa-doa diam yang Mami bisikkan setiap malam—semuanya terasa sangat besar bagi kami.",
        "Di hari yang spesial ini, kami hanya ingin Mami lebih sering tertawa dan tahu bahwa semua lelah Mami selama ini selalu kami lihat dan selalu kami syukuri.",
      ],
      closing: "Dengan sayang yang tak pernah berkurang,",
      signature: "Anak-anakmu",
    },

    memories: {
      eyebrow: "Hal-Hal Kecil yang Selalu Kami Ingat",
      title: "Tentang Mami",
      subtitle: "Beberapa hal sederhana yang selalu membuat kami tersenyum setiap kali teringat Mami.",
      items: [
        {
          icon: "tea",
          title: "Perhatian yang Tak Pernah Absen",
          text: "Pertanyaan sederhana seperti \"sudah makan?\" atau \"hati-hati di jalan\" selalu jadi cara Mami membuat dunia terasa aman.",
        },
        {
          icon: "home",
          title: "Rumah yang Selalu Hangat",
          text: "Di mana pun kami pergi, pulang selalu terasa berbeda saat Mami ada di sana menyambut dengan senyum paling teduh.",
        },
        {
          icon: "spark",
          title: "Doa yang Tak Pernah Putus",
          text: "Banyak hal baik yang terjadi dalam hidup kami, dan kami yakin sebagian besar datang dari doa-doa Mami yang tak pernah lelah.",
        },
        {
          icon: "heart",
          title: "Pendengar Terbaik",
          text: "Apa pun yang kami ceritakan, Mami selalu tahu bagaimana harus bereaksi. Selalu mendengarkan, menguatkan, ikut bahagia, bahkan ikut salting saat kami bercerita tentang gebetan. Bersama Mami, cerita sekecil apa pun selalu terasa berarti.",
        },
      ],
    },

    gallery: {
      eyebrow: "Lembar Kenangan",
      title: "Momen Bersama Mami",
      subtitle: "Klik foto mana saja untuk melihat lebih dekat kenangan manis bersama Mami.",
      items: [
        {
          photo: "assets/photos/mami-1.jpg",
          caption: "Suapan manis penuh tawa untuk Mami tersayang.",
          date: "Kenangan 01",
          palette: ["#E8C7BF", "#C98B83"],
        },
        {
          photo: "assets/photos/mami-2.jpg",
          caption: "Momen hangat yang selalu bikin senyum sendiri.",
          date: "Kenangan 02",
          palette: ["#D7DFD2", "#8FA18C"],
        },
        {
          photo: "assets/photos/mami-3.jpg",
          caption: "Kebersamaan sederhana yang paling berharga.",
          date: "Kenangan 03",
          palette: ["#F0DFC8", "#C89C74"],
        },
        {
          photo: "assets/photos/mami-4.jpg",
          caption: "Giliran si kecil ikut menyuapi Mami penuh sayang.",
          date: "Kenangan 04",
          palette: ["#E4CFD8", "#AE8191"],
        },
      ],
    },

    surprise: {
      eyebrow: "Pesan Penutup",
      title: "Pesan Kecil untuk Mami",
      subtitle: "Tekan tombol di bawah untuk membuka pesan penutup khusus untuk Mami.",
      buttonLabel: "Buka Pesan untuk Mami",
      openedLabel: "Pesan Terbuka",
      secretNote:
        "Sehat-sehat terus ya, Mami. Semoga tahun-tahun ke depan membawa banyak tawa, ketenangan, dan waktu untuk Mami menikmati hal-hal yang Mami suka.",
    },

    footerQuote: "Kasih seorang ibu adalah bahasa pertama yang selalu dimengerti oleh hati.",
  },

  // ============================================================
  //  KONTEN KHUSUS PAPI (HARI AYAH)
  // ============================================================
  papi: {
    label: "Papi",
    badge: "Hari Ayah",
    dateLabel: "12 November",
    portalTagline: "Untuk keteguhan yang tenang, teladan tanpa banyak kata, dan bahu yang selalu bisa diandalkan.",
    portalCta: "Buka untuk Papi",
    heroArt: "assets/photos/papi-hero.jpg",
    heroGreeting: "Selamat Hari Ayah,",
    heroName: "Papi",
    heroSubtitle:
      "Terima kasih sudah menjadi kompas yang tenang, pekerja keras yang jarang mengeluh, dan tempat belajar tentang arti tanggung jawab.",
    heroPhoto: "assets/photos/papi-hero.jpg",

    letter: {
      eyebrow: "Catatan Penghargaan",
      title: "Untuk Papi, Panutan Kami",
      salutation: "Untuk Papi tercinta,",
      paragraphs: [
        "Papi mungkin bukan orang yang paling sering bercerita panjang tentang rasa lelahnya. Justru dari diamnya Papi, kami belajar betapa besarnya pengorbanan yang dilakukan setiap hari demi keluarga.",
        "Kami selalu menghargai cara Papi berdiri tenang saat keadaan sulit, cara Papi memberi saran tanpa menggurui, dan bahkan candaan-candaan sederhana Papi yang diam-diam selalu berhasil mencairkan suasana.",
        "Semoga di hari ini Papi tahu bahwa setiap kerja keras dan pelajaran yang Papi tanamkan tidak pernah sia-sia. Kami bangga bisa tumbuh menjadi anak-anak Papi.",
      ],
      closing: "Dengan hormat dan penuh rasa sayang,",
      signature: "Anak-anakmu",
    },

    lessons: {
      eyebrow: "Empat Bab yang Mengajarkan Kami",
      title: "Pelajaran dari Papi",
      subtitle: "Nilai-nilai sederhana yang Papi contohkan langsung tanpa perlu banyak pidato.",
      items: [
        {
          number: "01",
          title: "Kerja Keras Tanpa Banyak Mengeluh",
          text: "Papi selalu membuktikan bahwa kesetiaan pada keluarga diwujudkan lewat tindakan nyata yang konsisten setiap hari.",
        },
        {
          number: "02",
          title: "Tenang di Tengah Keadaan Sulit",
          text: "Saat masalah datang, Papi selalu mengajarkan kami untuk tetap tenang dan berpikir jernih. Dengan sederhana, Papi selalu bilang, “Gapapa itu,” seolah mengingatkan bahwa semua masalah pasti bisa dilewati. Kata-kata sederhana itu selalu berhasil membuat kami merasa lebih tenang dan kuat.",
        },
        {
          number: "03",
          title: "Menepati Janji dan Tanggung Jawab",
          text: "Dari Papi kami belajar bahwa kata-kata seseorang bernilai ketika ia benar-benar menjaganya sampai tuntas.",
        },
        {
          number: "04",
          title: "Selalu Siap Siaga",
          text: "Dalam keadaan apa pun, Papi selalu siap siaga saat kami membutuhkan. Tidak peduli sesibuk apa pun, Papi selalu berusaha ada, memastikan kami baik-baik saja dan tidak merasa sendirian.",
        },
      ],
    },

    gallery: {
      eyebrow: "Arsip Kenangan",
      title: "Jejak Bersama Papi",
      subtitle: "Klik foto untuk melihat lebih dekat kenangan hangat bersama Papi.",
      items: [
        {
          photo: "assets/photos/papi-1.jpg",
          caption: "Tawa hangat dan pose andalan bersama Papi di rumah.",
          date: "Arsip 01",
          palette: ["#273440", "#495C6E"],
        },
        {
          photo: "assets/photos/papi-2.jpg",
          caption: "Malam penuh senyum dan cerita seru bareng Papi.",
          date: "Arsip 02",
          palette: ["#3B332A", "#6D5A46"],
        },
        {
          photo: "assets/photos/papi-3.jpg",
          caption: "Momen kebersamaan sederhana yang selalu bikin rindu.",
          date: "Arsip 03",
          palette: ["#253532", "#47615C"],
        },
        {
          photo: "assets/photos/papi-4.jpg",
          caption: "Finger heart kompak penuh sayang bareng Papi.",
          date: "Arsip 04",
          palette: ["#343038", "#5B5364"],
        },
      ],
    },

    surprise: {
      eyebrow: "Pesan Penutup",
      title: "Pesan Khusus untuk Papi",
      subtitle: "Buka segel emas di bawah untuk membaca catatan penutup khusus untuk Papi.",
      buttonLabel: "Buka Pesan untuk Papi",
      openedLabel: "Pesan Terbuka",
      secretNote:
        "Jaga kesehatan selalu ya, Papi. Jangan terlalu memforsir diri—sudah waktunya Papi juga lebih banyak menikmati waktu istirahat dan hari-hari yang ringan.",
    },

    footerQuote: "Pahlawan pertama yang tidak pernah memakai jubah, hanya diam-diam menjaga segalanya tetap utuh.",
  },
};
