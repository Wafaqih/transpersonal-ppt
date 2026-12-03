export interface SpeakerInfo {
  id: number;
  name: string;
  slideRange: string;
  focus: string;
}

export interface SlideMeta {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  citation?: string;
  speaker: SpeakerInfo;
  isSpeakerStart: boolean;
  presenterNotes: string[];
}

export const COURSE_INFO = {
  course: 'Psikologi Transpersonal',
  group: 'Kelompok 5',
  title: 'Konsep Psikologi Transpersonal Menurut William James dan Ken Wilber',
  subtitle: 'Dari pengalaman langsung individu menuju peta spektrum kesadaran dan kerangka integral',
};

export const SPEAKERS: SpeakerInfo[] = [
  {
    id: 1,
    name: 'Muhammad Abdu Wafaqih',
    slideRange: 'Slide 1–2',
    focus: 'Pembuka, tujuan, dan definisi psikologi transpersonal',
  },
  {
    id: 2,
    name: 'Dinda Arum Lestari',
    slideRange: 'Slide 3–4',
    focus: 'William James dan empat ciri pengalaman mistik',
  },
  {
    id: 3,
    name: 'Muhpid Hisamuddin',
    slideRange: 'Slide 5–6',
    focus: 'Perubahan diri dan pengantar Ken Wilber',
  },
  {
    id: 4,
    name: 'Maritza Salsabila',
    slideRange: 'Slide 7–8',
    focus: 'Prepersonal–personal–transpersonal dan empat wilayah transpersonal',
  },
  {
    id: 5,
    name: 'Jauza Dalilah',
    slideRange: 'Slide 9–10',
    focus: 'AQAL, states/stages, dan Pre/Trans Fallacy',
  },
  {
    id: 6,
    name: 'Sabrina Silmi Rahmawati',
    slideRange: 'Slide 11–14',
    focus: 'Perbandingan, studi kasus, diskusi, kesimpulan, dan referensi',
  },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    kicker: 'Pembuka',
    title: 'Konsep Psikologi Transpersonal Menurut William James dan Ken Wilber',
    subtitle: 'Mata Kuliah Psikologi Transpersonal · Kelompok 5',
    speaker: SPEAKERS[0],
    isSpeakerStart: true,
    presenterNotes: [
      'Selamat pagi/siang rekan-rekan dan dosen pengampu. Kami dari Kelompok 5 akan memaparkan konsep psikologi transpersonal melalui pemikiran dua tokoh penting: William James dan Ken Wilber.',
      'Presentasi ini terbagi ke dalam enam bagian yang akan dibawakan secara berurutan oleh keenam anggota kelompok kami.',
      'Fokus utama kita hari ini adalah memahami bagaimana pengalaman batin yang melampaui batas diri dikaji secara ilmiah tanpa kehilangan ketelitian konseptual.',
    ],
  },
  {
    id: 2,
    kicker: 'Pengantar Konsep',
    title: 'Apa yang Dikaji Psikologi Transpersonal?',
    subtitle: 'Mengkaji pengalaman manusia secara menyeluruh: kesadaran, pengalaman batin, dan makna hidup.',
    citation: 'Kasprow & Scotton (1999)',
    speaker: SPEAKERS[0],
    isSpeakerStart: false,
    presenterNotes: [
      'Psikologi transpersonal tidak membatasi kajiannya pada perilaku yang tampak atau struktur kepribadian semata.',
      'Bidang ini menaruh perhatian pada kesadaran, spiritualitas, pengalaman batin, serta pengalaman yang melampaui batas ego pribadi.',
      'Pertanyaan kunci yang memandu kita adalah bagaimana pengalaman batin dan perluasan kesadaran membentuk cara manusia memahami dirinya dan memaknai hidup.',
      'Silakan klik tiga istilah kunci di layar untuk melihat rincian fokus kajiannya.',
    ],
  },
  {
    id: 3,
    kicker: 'Perspektif William James',
    title: 'William James: Pengalaman sebagai Pintu Masuk',
    subtitle: 'Menelaah pengalaman keagamaan dan mistik sebagaimana dialami langsung oleh individu.',
    citation: 'James (1902)',
    speaker: SPEAKERS[1],
    isSpeakerStart: true,
    presenterNotes: [
      'Memasuki bagian kedua, kita melihat pemikiran William James (1842–1910), tokoh pendahulu penting yang pemikirannya menjadi pijakan bagi kajian pengalaman keagamaan dan spiritual.',
      'Perlu dicatat secara akurat bahwa James adalah tokoh pendahulu yang berpengaruh, bukan pendiri resmi disiplin psikologi transpersonal modern.',
      'Bagi James, pengalaman keagamaan tidak cukup dipahami hanya dari ajaran doktrinal atau institusi formal; perasaan dan pengalaman batin individu merupakan pintu masuk utama.',
      'Gagasan intinya dapat dilihat pada alur diagram: pengalaman langsung memicu pemaknaan pribadi, yang kemudian berdampak nyata pada perubahan hidup seseorang.',
    ],
  },
  {
    id: 4,
    kicker: 'Karakteristik Pengalaman Mistik',
    title: 'Empat Ciri Pengalaman Mistik',
    subtitle: 'Klik setiap kartu untuk menyingkap definisi dan ilustrasi singkat menurut The Varieties of Religious Experience.',
    citation: 'James (1902), The Varieties of Religious Experience',
    speaker: SPEAKERS[1],
    isSpeakerStart: false,
    presenterNotes: [
      'Dalam karya klasiknya The Varieties of Religious Experience, William James mengidentifikasi empat ciri khas pengalaman mistik.',
      'Pertama, ineffability, yaitu pengalaman yang sulit dilukiskan dengan kata-kata sehingga harus dialami sendiri untuk dipahami.',
      'Kedua, noetic quality, yakni munculnya rasa memperoleh pemahaman atau pengetahuan batin yang mendalam, diikuti transiency yang bersifat sementara dan passivity yang hadir tanpa kendali penuh kehendak.',
      'Mari kita buka satu per satu kartu berikut untuk melihat penjelasan ringkas beserta contohnya.',
    ],
  },
  {
    id: 5,
    kicker: 'Dinamika Perubahan Diri',
    title: 'Pengalaman Keagamaan dan Perubahan Diri',
    subtitle: 'Conversion serta dua kecenderungan berbeda dalam mengalami kehidupan batin.',
    citation: 'James (1902)',
    speaker: SPEAKERS[2],
    isSpeakerStart: true,
    presenterNotes: [
      'Melanjutkan pemikiran James, pengalaman keagamaan memiliki daya untuk mengubah cara seseorang memandang hidup, bersikap, dan bertindak.',
      'James membahas konsep conversion, yaitu perubahan mendalam dalam kehidupan batin yang dapat menghadirkan rasa kesatuan dan ketenangan baru.',
      'Ia juga menguraikan dua kecenderungan yang berbeda: healthy-mindedness yang berorientasi positif, dan sick soul yang lebih peka terhadap penderitaan serta konflik batin.',
      'Penting untuk ditegaskan bahwa keduanya adalah pola pengalaman yang berbeda, bukan label diagnosis klinis dan bukan pula perbandingan mana yang lebih unggul.',
    ],
  },
  {
    id: 6,
    kicker: 'Perspektif Ken Wilber',
    title: 'Ken Wilber: Kesadaran sebagai Spektrum',
    subtitle: 'Mengintegrasikan psikologi Barat dan tradisi spiritual Timur dalam psikologi integral.',
    citation: 'Wilber (2000), Integral Psychology',
    speaker: SPEAKERS[2],
    isSpeakerStart: false,
    presenterNotes: [
      'Sekarang kita beralih ke tokoh kedua, Ken Wilber (1949–), yang dikenal luas melalui teori spektrum kesadaran dan pendekatan psikologi integral.',
      'Wilber memandang perkembangan manusia tidak hanya mencakup dimensi fisik dan psikologis konvensional, tetapi juga dimensi kesadaran dan spiritualitas.',
      'Ia berupaya menjembatani beragam temuan psikologi Barat dengan warisan tradisi kontemplatif Timur.',
      'Spektrum kesadaran ini perlu dibaca sebagai peta teoretis tentang cara kesadaran berkembang secara utuh, bukan tangga prestasi untuk memberi peringkat manusia.',
    ],
  },
  {
    id: 7,
    kicker: 'Peta Perkembangan Kesadaran',
    title: 'Prepersonal, Personal, Transpersonal',
    subtitle: 'Pilih tiap wilayah untuk menelusuri ringkasan pergeseran kesadaran dari pra-ego hingga melampaui ego.',
    citation: 'Wilber (2000); Kasprow & Scotton (1999)',
    speaker: SPEAKERS[3],
    isSpeakerStart: true,
    presenterNotes: [
      'Dalam memetakan spektrum kesadaran, materi kita merangkum tiga wilayah besar: prepersonal, personal, dan transpersonal.',
      'Wilayah prepersonal merujuk pada fase sebelum identitas ego dan kemampuan rasional matang, yang masih erat dengan kebutuhan dasar dan dorongan biologis.',
      'Wilayah personal ditandai oleh terbentuknya identitas ego, pemikiran rasional, dan refleksi diri, sedangkan transpersonal adalah perluasan kesadaran yang melampaui kepentingan ego pribadi.',
      'Sekali lagi, pembagian tiga wilayah ini adalah ringkasan konseptual dalam literatur, bukan instrumen untuk mengukur atau memberi peringkat spiritual seseorang.',
    ],
  },
  {
    id: 8,
    kicker: 'Lapisan Lanjutan',
    title: 'Empat Wilayah Transpersonal: Psychic, Subtle, Causal, Nondual',
    subtitle: 'Telusuri satu per satu empat lapisan teoretis kesadaran transpersonal.',
    citation: 'Wilber (2000); Kasprow & Scotton (1999)',
    speaker: SPEAKERS[3],
    isSpeakerStart: false,
    presenterNotes: [
      'Jika wilayah transpersonal dirinci lebih jauh, Wilber memetakan empat lapisan teoretis: psychic, subtle, causal, dan nondual.',
      'Pada wilayah psychic, kesadaran mulai melampaui batas identitas ego dan merasakan keterhubungan yang lebih luas; sedangkan subtle mencakup pengalaman spiritual yang lebih dalam seperti simbolis dan arketipal.',
      'Wilayah causal menggambarkan kesadaran tanpa bentuk dan keheningan batin yang mendalam, sementara nondual adalah pengalaman yang tidak lagi memisahkan subjek dan objek secara kaku.',
      'Perlu diingat bahwa keempat lapisan ini merupakan model teoretis dalam kajian transpersonal, bukan tahapan klinis yang telah tervalidasi secara empiris.',
    ],
  },
  {
    id: 9,
    kicker: 'Kerangka Integral',
    title: 'AQAL dan Empat Perspektif I / We / It / Its',
    subtitle: 'Klik setiap kuadran untuk melihat bagaimana satu pengalaman manusia dipahami dari empat sudut pandang.',
    citation: 'Wilber (2000); A Primer on Integral Theory (2022)',
    speaker: SPEAKERS[4],
    isSpeakerStart: true,
    presenterNotes: [
      'Untuk melihat manusia secara utuh, Ken Wilber merumuskan kerangka AQAL: All Quadrants, All Levels, All Lines, All States, dan All Types.',
      'Keempat kuadran utama mencakup perspektif I (pengalaman batin pribadi), We (budaya dan nilai bersama), It (tubuh dan perilaku teramati), serta Its (sistem sosial dan lingkungan).',
      'Selain kuadran, Wilber juga memperhatikan tingkat perkembangan, jalur kemampuan, keadaan kesadaran, dan tipe karakteristik individu.',
      'Pesan utamanya jelas: satu pengalaman manusia tidak memadai jika dijelaskan hanya dari satu sudut pandang saja, dan AQAL tidak boleh disederhanakan sekadar menjadi tangga perkembangan.',
    ],
  },
  {
    id: 10,
    kicker: 'Ketelitian Konseptual',
    title: 'States vs Stages dan Pre/Trans Fallacy',
    subtitle: 'Membedakan keadaan kesadaran sementara dari perkembangan menetap serta menghindari kekeliruan penafsiran.',
    citation: 'Wilber (1982; 2000)',
    speaker: SPEAKERS[4],
    isSpeakerStart: false,
    presenterNotes: [
      'Dalam kajian kesadaran, sangat penting membedakan antara states of consciousness dan stages of development.',
      'States adalah keadaan kesadaran yang bersifat sementara—seperti terjaga, bermimpi, tidur, atau saat bermeditasi—sedangkan stages adalah pola perkembangan yang relatif lebih menetap.',
      'Perbedaan ini membantu kita menghindari Pre/Trans Fallacy, yaitu kekeliruan menyamakan kondisi prepersonal (ketika ego belum matang) dengan kondisi transpersonal (kesadaran yang melampaui ego).',
      'Contohnya, seorang anak kecil yang belum memiliki konsep diri matang tidak otomatis berada pada tahap kesadaran spiritual tinggi.',
    ],
  },
  {
    id: 11,
    kicker: 'Sintesis Komparatif',
    title: 'Perbandingan William James dan Ken Wilber',
    subtitle: 'Dua lensa yang saling melengkapi namun tidak dapat dilebur menjadi satu teori yang sama.',
    citation: 'James (1902); Wilber (2000)',
    speaker: SPEAKERS[5],
    isSpeakerStart: true,
    presenterNotes: [
      'Memasuki bagian penutup, mari kita bandingkan pendekatan William James dan Ken Wilber secara sejajar.',
      'James berfokus pada pengalaman keagamaan dan mistik secara langsung, menelaah bagaimana pengalaman tersebut dirasakan dan mengubah hidup individu.',
      'Sebaliknya, Wilber menekankan spektrum perkembangan kesadaran dan kerangka integral yang menempatkan pengalaman dalam peta manusia yang lebih luas.',
      'Keduanya bukanlah teori yang sama dan tidak boleh dilebur; masing-masing menawarkan lensa berbeda yang memperkaya pemahaman kita.',
    ],
  },
  {
    id: 12,
    kicker: 'Aplikasi Ilustratif',
    title: 'Studi Kasus: Mahasiswa dalam Tekanan',
    subtitle: 'Baca ilustrasi kasus terlebih dahulu, lalu buka lensa analisis James dan Wilber untuk membandingkan pembacaannya.',
    citation: 'Ilustrasi Pembelajaran (Bukan Diagnosis Klinis)',
    speaker: SPEAKERS[5],
    isSpeakerStart: false,
    presenterNotes: [
      'Untuk membumikan kedua teori tersebut, mari kita lihat sebuah studi kasus ilustratif tentang seorang mahasiswa yang mengalami tekanan perkuliahan.',
      'Ia mulai melakukan meditasi dan refleksi diri hingga merasakan ketenangan, lebih memahami diri, mampu mengelola emosi, dan memiliki pandangan hidup yang lebih luas.',
      'Melalui tombol analisis, lensa James mengajak kita memeriksa bagaimana pengalaman batin itu dirasakan dan perubahan hidup apa yang muncul.',
      'Sementara lensa Wilber mengarahkan perhatian pada keterkaitan pengalaman itu dengan perkembangan diri, kesadaran, serta konteks sosial dan lingkungannya—tentu tetap sebagai ilustrasi belajar, bukan diagnosis klinis.',
    ],
  },
  {
    id: 13,
    kicker: 'Refleksi & Sintesis',
    title: 'Diskusi Interaktif dan Kesimpulan',
    subtitle: 'Meninjau pertanyaan kritis secara partisipatif sebelum merangkum inti pemahaman kedua tokoh.',
    speaker: SPEAKERS[5],
    isSpeakerStart: false,
    presenterNotes: [
      'Sebagai bahan diskusi kelas, mari kita renungkan apakah rasa tenang setelah meditasi otomatis menandakan perkembangan transpersonal, dan aspek perilaku atau relasi apa saja yang perlu diperiksa.',
      'Anda dapat memilih respons polling atau menuliskan catatan singkat secara lokal untuk memantik diskusi terbuka tanpa menganggap satu jawaban sebagai kebenaran mutlak.',
      'Sebagai kesimpulan, James membantu kita memahami kedalaman pengalaman langsung dari sudut pandang subjek, sementara Wilber menawarkan peta perkembangan dan integrasi perspektif.',
      'Pada akhirnya, memahami manusia berarti melihat pengalaman pribadi sekaligus konteks dan perkembangannya.',
    ],
  },
  {
    id: 14,
    kicker: 'Daftar Pustaka & Batas Akademik',
    title: 'Referensi Utama',
    subtitle: 'Seluruh paparan disusun berdasarkan lima rujukan utama berikut beserta batas interpretasi akademiknya.',
    speaker: SPEAKERS[5],
    isSpeakerStart: false,
    presenterNotes: [
      'Pada slide terakhir ini tercantum lima referensi utama yang menjadi sumber seluruh materi presentasi kelompok kami.',
      'Kami juga menyertakan catatan batas interpretasi akademik agar konsep seperti spektrum kesadaran, healthy-mindedness, sick soul, dan AQAL tidak disalahpahami sebagai alat diagnosis klinis atau peringkat spiritual.',
      'Terima kasih atas perhatian rekan-rekan dan dosen pengampu. Presentasi kami akhiri sampai di sini dan kami siap membuka sesi tanya jawab.',
    ],
  },
];

// Slide 2 data
export const SLIDE2_TERMS = [
  {
    id: 'kesadaran',
    term: 'Kesadaran',
    shortDesc: 'Spektrum pengalaman sadar dan perluasan cara manusia menyadari realitas.',
    detail:
      'Psikologi transpersonal menelaah berbagai kondisi dan perluasan kesadaran, tidak hanya terbatas pada kesadaran sehari-hari yang berpusat pada perilaku tampak.',
  },
  {
    id: 'pengalaman-batin',
    term: 'Pengalaman Batin',
    shortDesc: 'Penghayatan subjektif, spiritualitas, dan momen yang melampaui batas ego.',
    detail:
      'Selain perilaku dan kepribadian, kehidupan batin individu—termasuk pengalaman spiritual dan rasa keterhubungan yang melampaui batas diri—diakui sebagai data penting.',
  },
  {
    id: 'makna-hidup',
    term: 'Makna Hidup',
    shortDesc: 'Bagaimana pengalaman batin membentuk pemahaman diri dan orientasi hidup.',
    detail:
      'Pertanyaan kuncinya berfokus pada bagaimana pengalaman batin dan perluasan kesadaran membentuk cara manusia memahami dirinya serta memaknai kehidupannya.',
  },
];

// Slide 3 data
export const SLIDE3_FLOW = [
  {
    step: '01',
    label: 'Pengalaman Langsung',
    desc: 'Pengalaman keagamaan atau mistik dirasakan secara pribadi oleh individu, melampaui sekadar ajaran atau institusi formal.',
  },
  {
    step: '02',
    label: 'Pemaknaan Pribadi',
    desc: 'Perasaan dan penghayatan batin tersebut diolah dan dimaknai oleh individu dalam konteks pergulatan hidupnya.',
  },
  {
    step: '03',
    label: 'Perubahan Hidup',
    desc: 'Gagasan utama James melihat dampak nyata pengalaman itu terhadap sikap, cara pandang, dan perilaku sehari-hari.',
  },
];

// Slide 4 data
export const MYSTIC_CHARACTERISTICS = [
  {
    id: 'ineffability',
    term: 'Ineffability',
    indonesian: 'Sulit Diungkapkan',
    definition: 'Pengalaman mistik sulit dilukiskan sepenuhnya dengan bahasa biasa; maknanya baru dapat dipahami bila dialami langsung.',
    example: 'Seseorang merasakan ketenangan batin yang mendalam saat berkontemplasi, namun merasa kata-kata tidak memadai untuk menggambarkannya kepada orang lain.',
  },
  {
    id: 'noetic',
    term: 'Noetic Quality',
    indonesian: 'Kualitas Pengetahuan Mendalam',
    definition: 'Pengalaman tersebut terasa menghadirkan pemahaman, pencerahan, atau pengetahuan mendalam tentang diri dan kehidupan.',
    example: 'Setelah merenung dalam keheningan, seseorang merasa memperoleh kejelasan baru atas persoalan hidup yang sebelumnya terasa kabur.',
  },
  {
    id: 'transiency',
    term: 'Transiency',
    indonesian: 'Bersifat Sementara',
    definition: 'Keadaan mistik berlangsung sementara dan tidak menetap terus-menerus dalam intensitas yang sama, meski jejak maknanya dapat bertahan.',
    example: 'Rasa haru dan kejernihan batin yang kuat berlangsung beberapa saat selama doa atau meditasi, lalu perlahan kembali ke kesadaran biasa.',
  },
  {
    id: 'passivity',
    term: 'Passivity',
    indonesian: 'Hadir di Luar Kendali Penuh',
    definition: 'Pengalaman tersebut terasa datang atau hadir dengan sendirinya tanpa sepenuhnya dikendalikan oleh kehendak sadar individu.',
    example: 'Meskipun seseorang dapat menyiapkan ruang tenang untuk refleksi, momen kedalaman batin terasa muncul melampaui rekayasa kehendaknya.',
  },
];

// Slide 5 data
export const SLIDE5_TENDENCIES = [
  {
    id: 'healthy-mindedness',
    title: 'Healthy-Mindedness',
    subtitle: 'Orientasi Positif',
    summary:
      'Kecenderungan memandang kehidupan dan pengalaman keagamaan melalui rasa syukur, optimisme, keselarasan, dan penerimaan terhadap kebaikan.',
    clarification: 'Bukan berarti lebih unggul secara moral atau spiritual dibanding kecenderungan lain.',
  },
  {
    id: 'sick-soul',
    title: 'Sick Soul',
    subtitle: 'Kesadaran atas Penderitaan & Konflik Batin',
    summary:
      'Kecenderungan yang lebih peka terhadap kerapuhan, penderitaan, rasa bersalah, dan pergulatan batin sebelum menemukan pemaknaan atau perubahan.',
    clarification: 'Bukan label gangguan mental atau diagnosis klinis, melainkan ragam cara mengalami kehidupan batin.',
  },
];

// Slide 6 data
export const WILBER_SPECTRUM_BANDS = [
  {
    id: 'fisik-biologis',
    label: 'Dimensi Fisik & Biologis',
    note: 'Fondasi jasmani dan dorongan biologis dasar manusia.',
  },
  {
    id: 'psikologis-rasional',
    label: 'Dimensi Psikologis & Rasional',
    note: 'Pembentukan identitas ego, emosi, pikiran rasional, dan refleksi diri.',
  },
  {
    id: 'kesadaran-spiritualitas',
    label: 'Dimensi Kesadaran & Spiritualitas',
    note: 'Perluasan kesadaran yang mengintegrasikan psikologi Barat dan tradisi spiritual Timur.',
  },
];

// Slide 7 data
export const WILBER_THREE_REALMS = [
  {
    id: 'prepersonal',
    index: '01',
    title: 'Prepersonal',
    tagline: 'Sebelum identitas ego berkembang matang',
    description:
      'Wilayah sebelum identitas ego dan kemampuan rasional berkembang matang; erat kaitannya dengan kebutuhan dasar serta dorongan biologis.',
    focus: 'Contoh umum: fase perkembangan awal individu sebelum terbentuknya konsep diri yang otonom dan reflektif.',
  },
  {
    id: 'personal',
    index: '02',
    title: 'Personal',
    tagline: 'Identitas ego dan pemikiran rasional',
    description:
      'Wilayah perkembangan identitas diri, ego yang terstruktur, kemampuan berpikir rasional, serta refleksi untuk memahami diri dan relasi sosial.',
    focus: 'Fokus utama sebagian besar psikologi perkembangan dan kepribadian konvensional berada pada wilayah ini.',
  },
  {
    id: 'transpersonal',
    index: '03',
    title: 'Transpersonal',
    tagline: 'Melampaui kepentingan ego pribadi',
    description:
      'Wilayah perluasan kesadaran yang melampaui keterikatan sempit pada kepentingan ego pribadi, membuka rasa keterhubungan dan pemaknaan lebih luas.',
    focus: 'Wilayah ini tidak menghapus kapasitas personal, melainkan memperluasnya melampaui batas ego.',
  },
];

// Slide 8 data
export const TRANSPERSONAL_LAYERS = [
  {
    id: 'psychic',
    order: 'Lapisan 1',
    title: 'Psychic',
    short: 'Melampaui batas identitas ego',
    description:
      'Kesadaran mulai melampaui batas identitas ego yang kaku dan mengalami rasa keterhubungan yang lebih luas dengan alam maupun sesama.',
  },
  {
    id: 'subtle',
    order: 'Lapisan 2',
    title: 'Subtle',
    short: 'Pengalaman simbolis & arketipal',
    description:
      'Pengalaman spiritual yang lebih mendalam, mencakup penghayatan simbolis, citra batin yang bermakna, dan dimensi arketipal.',
  },
  {
    id: 'causal',
    order: 'Lapisan 3',
    title: 'Causal',
    short: 'Kesadaran tanpa bentuk',
    description:
      'Kesadaran tanpa bentuk (formless awareness) yang ditandai oleh keheningan batin yang mendalam dan terbebas dari hiruk-pikuk objek pikiran.',
  },
  {
    id: 'nondual',
    order: 'Lapisan 4',
    title: 'Nondual',
    short: 'Kesatuan subjek dan objek',
    description:
      'Pengalaman yang tidak memisahkan secara kaku antara subjek yang mengamati dan objek yang diamati, atau antara diri dan dunia.',
  },
];

// Slide 9 data
export const AQAL_QUADRANTS = [
  {
    id: 'I',
    code: 'I',
    axis: 'Interior · Individual',
    title: 'Pengalaman Pribadi (Subjektif)',
    description:
      'Menelaah pengalaman batin, pikiran, perasaan, dan kesadaran sebagaimana dirasakan langsung dari sudut pandang orang pertama.',
    example: 'Rasa cemas sebelum ujian atau ketenangan batin yang dialami saat refleksi diri.',
  },
  {
    id: 'It',
    code: 'It',
    axis: 'Eksterior · Individual',
    title: 'Tubuh & Perilaku (Objektif)',
    description:
      'Menelaah aspek biologis, aktivitas tubuh, respons fisiologis, serta perilaku individu yang dapat diamati secara objektif.',
    example: 'Pola napas yang melambat, kualitas tidur, atau perubahan kebiasaan belajar.',
  },
  {
    id: 'We',
    code: 'We',
    axis: 'Interior · Kolektif',
    title: 'Budaya & Nilai Bersama (Intersubjektif)',
    description:
      'Menelaah makna bersama, nilai budaya, norma komunitas, dan pemahaman kolektif yang memengaruhi cara individu menafsirkan pengalamannya.',
    example: 'Dukungan nilai kebersamaan di kampus atau cara komunitas memandang praktik meditasi.',
  },
  {
    id: 'Its',
    code: 'Its',
    axis: 'Eksterior · Kolektif',
    title: 'Sistem & Lingkungan (Interobjektif)',
    description:
      'Menelaah struktur sosial, sistem pendidikan, lingkungan fisik, dan kondisi eksternal tempat individu berada.',
    example: 'Beban kurikulum, jadwal perkuliahan, sistem evaluasi akademik, dan fasilitas pendukung.',
  },
];

export const AQAL_ELEMENTS = [
  {
    id: 'quadrants',
    label: 'All Quadrants',
    desc: 'Empat sudut pandang utama: I (subjektif), We (budaya), It (perilaku/tubuh), dan Its (sistem/lingkungan).',
  },
  {
    id: 'levels',
    label: 'All Levels',
    desc: 'Tingkat atau gelombang perkembangan kesadaran yang relatif menetap sepanjang rentang hidup.',
  },
  {
    id: 'lines',
    label: 'All Lines',
    desc: 'Jalur kemampuan yang berbeda-beda, seperti kognitif, emosional, moral, dan spiritual.',
  },
  {
    id: 'states',
    label: 'All States',
    desc: 'Keadaan kesadaran sementara yang dialami individu, seperti terjaga, bermimpi, tidur, atau meditasi.',
  },
  {
    id: 'types',
    label: 'All Types',
    desc: 'Tipe atau karakteristik khas individu yang mewarnai cara seseorang mengekspresikan pengalamannya.',
  },
];

// Slide 10 data
export const STATES_VS_STAGES = {
  states: {
    title: 'States of Consciousness',
    badge: 'Sementara',
    definition: 'Keadaan kesadaran yang bersifat sementara, dapat berganti-ganti dalam kurun waktu singkat, dan dialami hampir semua orang.',
    examples: ['Terjaga (waking)', 'Bermimpi (dreaming)', 'Tidur nyenyak (deep sleep)', 'Keadaan tenang saat meditasi'],
    implication: 'Mengalami state tenang atau mistik sesaat tidak otomatis berarti seseorang menetap pada tahap perkembangan tinggi.',
  },
  stages: {
    title: 'Stages of Development',
    badge: 'Relatif Menetap',
    definition: 'Pola perkembangan yang relatif lebih stabil dan menetap dalam cara seseorang berpikir, memaknai hidup, dan merespons realitas.',
    examples: ['Kematangan regulasi diri', 'Cara pandang yang semakin inklusif', 'Integrasi tanggung jawab pribadi dan sosial'],
    implication: 'Terbentuk melalui proses pematangan bertahap dan konsisten dalam kehidupan sehari-hari.',
  },
};

export const PRE_TRANS_COMPARISON = {
  prepersonal: {
    label: 'Prepersonal',
    summary: 'Ego dan kemampuan rasional belum berkembang matang.',
    example: 'Anak kecil yang belum memiliki batas konsep diri matang tidak berarti telah mencapai kesadaran nondual atau spiritual tinggi.',
  },
  transpersonal: {
    label: 'Transpersonal',
    summary: 'Kesadaran yang tumbuh melampaui ego setelah melalui kematangan personal.',
    example: 'Individu yang telah memiliki batas diri sehat lalu mengembangkan kepedulian dan kesadaran yang melampaui kepentingan ego sempit.',
  },
  fallacyNote:
    'Pre/Trans Fallacy terjadi ketika dua kondisi ini disamakan hanya karena keduanya tampak "non-ego"—padahal yang satu pra-rasional/pra-ego, sedangkan yang lain melampaui ego.',
};

// Slide 11 data
export const COMPARISON_DATA = {
  james: {
    name: 'William James (1842–1910)',
    focus: 'Pengalaman Keagamaan & Mistik',
    points: [
      'Menelaah pengalaman langsung individu sebagaimana dirasakan dari dalam.',
      'Menekankan empat ciri pengalaman mistik: ineffability, noetic quality, transiency, dan passivity.',
      'Mengkaji conversion serta kecenderungan healthy-mindedness dan sick soul.',
      'Menilai makna pengalaman dari dampak nyatanya dalam kehidupan orang yang mengalaminya.',
    ],
  },
  wilber: {
    name: 'Ken Wilber (1949–)',
    focus: 'Spektrum Kesadaran & Psikologi Integral',
    points: [
      'Menempatkan pengalaman manusia dalam peta perkembangan prepersonal–personal–transpersonal.',
      'Merinci wilayah transpersonal (psychic, subtle, causal, nondual) secara teoretis.',
      'Mengintegrasikan empat sudut pandang I, We, It, dan Its melalui kerangka AQAL.',
      'Membedakan states vs stages serta memperingatkan kekeliruan Pre/Trans Fallacy.',
    ],
  },
  intersection:
    'Irisan & Batas: Keduanya sama-sama memandang pengalaman batin dan kesadaran manusia sebagai kajian penting psikologi, namun keduanya bukan teori yang sama dan tidak boleh dilebur—James memberi kedalaman fenomenologi pengalaman, sedangkan Wilber memberi peta perkembangan dan integrasi perspektif.',
};

// Slide 12 data
export const CASE_STUDY = {
  scenario:
    'Seorang mahasiswa mengalami tekanan berat dalam perkuliahan akibat tuntutan tugas dan kekhawatiran akademik. Ia mulai rutin melakukan meditasi dan refleksi diri untuk menemukan ketenangan. Setelah beberapa waktu, ia merasa lebih memahami dirinya, lebih mampu mengelola emosi, dan memiliki pandangan hidup yang lebih luas.',
  disclaimer: 'Catatan: Kasus ini adalah ilustrasi pembelajaran untuk mempraktikkan analisis teoretis, bukan diagnosis klinis.',
  jamesLens: {
    title: 'Lensa Analisis William James',
    focus: 'Kedalaman Pengalaman Batin & Dampak Hidup',
    points: [
      'Menelaah bagaimana pengalaman meditasi dan refleksi itu dirasakan langsung oleh mahasiswa dari sisi batin.',
      'Mengidentifikasi makna pribadi yang muncul dari momen hening tersebut (aspek noetic quality atau kejelasan diri).',
      'Melihat dampak nyatanya dalam kehidupan: perubahan sikap terhadap tekanan, ketenangan emosional, dan pergeseran cara memandang masalah.',
    ],
  },
  wilberLens: {
    title: 'Lensa Analisis Ken Wilber',
    focus: 'States vs Stages & Kerangka AQAL',
    points: [
      'Membedakan apakah ketenangan saat meditasi adalah state (keadaan sementara) atau sudah berangsur menopang stage (perkembangan pengelolaan diri yang lebih stabil).',
      'Menempatkan perubahan itu dalam empat kuadran AQAL: pengalaman batin (I), respons tubuh yang lebih tenang (It), budaya kampus/dukungan teman (We), dan beban sistem akademik (Its).',
      'Menjaga agar pengalaman tenang tersebut tidak langsung diklaim sebagai tahap transpersonal tinggi tanpa melihat konsistensi perkembangan diri secara utuh.',
    ],
  },
};

// Slide 13 data
export const DISCUSSION_QUESTIONS = [
  'Apakah ketenangan setelah meditasi otomatis berarti seseorang mengalami perkembangan transpersonal? Mengapa?',
  'Bagaimana membedakan pengalaman spiritual sesaat (state) dari perkembangan yang lebih menetap (stage)?',
  'Apa yang perlu diperiksa selain laporan pengalaman pribadi: perubahan perilaku, relasi sosial, dan konteks kehidupan?',
];

export const DISCUSSION_POLL_OPTIONS = [
  {
    id: 'state-only',
    label: 'Lebih tepat dipahami sebagai state (keadaan sementara) yang menenangkan',
    rationale: 'Ketenangan sesaat tidak otomatis menunjukkan perubahan struktur perkembangan yang menetap.',
  },
  {
    id: 'bridge-reflection',
    label: 'Bisa menjadi pintu refleksi personal jika diikuti perubahan perilaku nyata',
    rationale: 'Sejalan dengan James dan Wilber, konsistensi dalam sikap, relasi, dan keseharian tetap perlu dilihat.',
  },
  {
    id: 'context-needed',
    label: 'Memerlukan konteks I, We, It, dan Its sebelum menyimpulkan maknanya',
    rationale: 'Laporan pengalaman pribadi perlu dibaca bersama tubuh/perilaku, nilai komunitas, dan kondisi lingkungan.',
  },
];

export const CONCLUSION_POINTS = [
  'William James membantu memahami kualitas pengalaman keagamaan dan mistik dari sudut pandang orang yang mengalaminya.',
  'Ken Wilber menawarkan peta untuk melihat perkembangan kesadaran serta mengintegrasikan beragam perspektif tentang manusia.',
  'Pengalaman spiritual perlu dipahami secara kritis: pengalaman sesaat tidak otomatis menunjukkan perkembangan yang stabil.',
];

export const CONCLUSION_KEY_SENTENCE =
  'Memahami manusia berarti melihat pengalaman pribadi sekaligus konteks dan perkembangannya.';

// Slide 14 data
export const REFERENCES_LIST = [
  {
    citation:
      'James, W. (1902). The Varieties of Religious Experience: A Study in Human Nature. Longmans, Green, and Co.',
    usage: 'Rujukan utama pengalaman langsung, empat ciri mistik, conversion, healthy-mindedness, dan sick soul.',
  },
  {
    citation:
      'Wilber, K. (1982). The Pre/Trans Fallacy. The Journal of Humanistic Psychology, 22(2). DOI: 10.1177/0022167882222002.',
    usage: 'Rujukan utama pembedaan kondisi prepersonal dan transpersonal.',
  },
  {
    citation:
      'Wilber, K. (2000). Integral Psychology: Consciousness, Spirit, Psychology, Therapy. Shambhala Publications.',
    usage: 'Rujukan utama spektrum kesadaran, empat wilayah transpersonal, AQAL, serta states dan stages.',
  },
  {
    citation:
      'Kasprow, M. C., & Scotton, B. W. (1999). A review of transpersonal theory and its application to the practice of psychotherapy. The Journal of Psychotherapy Practice and Research, 8(1), 12–23.',
    usage: 'Rujukan tinjauan ruang lingkup psikologi transpersonal serta ringkasan wilayah kesadaran.',
  },
  {
    citation:
      'A Primer on Integral Theory and Its Application to Mental Health Care. (2022). Journal of Integral Theory and Practice.',
    usage: 'Rujukan kerangka AQAL dan penerapannya secara kontekstual dalam memahami pengalaman manusia.',
  },
];

export const ACADEMIC_BOUNDARIES = [
  'William James diposisikan sebagai tokoh pendahulu yang penting bagi kajian pengalaman keagamaan dan spiritual, bukan pendiri resmi psikologi transpersonal.',
  'Model spektrum dan empat wilayah transpersonal Ken Wilber adalah ringkasan teoretis, bukan instrumen diagnosis atau alat peringkat spiritual.',
  'Healthy-mindedness dan sick soul merupakan dua kecenderungan pengalaman keagamaan, bukan kategori klinis atau gangguan.',
  'Pengalaman meditasi atau ketenangan sesaat (state) tidak otomatis membuktikan pencapaian tahap perkembangan menetap (stage).',
  'AQAL adalah kerangka integratif empat sudut pandang dan lima elemen, bukan sekadar tangga perkembangan.',
];
