const PROJECTS = [
  {
    id: "mall-photostudio",
    title: "Mall - PhotoStudio",
    category: "studio",
    categoryLabel: "Studio & Interior",
    tags: ["3-Floor Modeling", "12 Shop Units", "Modern-Natural"],
    description:
      "Photo studio berbasis shopping mall dengan konsep modern-natural. Terdiri dari bangunan 3 lantai berukuran medium yang mencakup 12 unit toko kustom, lobi, serta berbagai ruang utilitas dengan fokus konstruksi dan desain lingkungan.",
    descriptionEn:
      "Shopping mall-based photo studio with a modern-natural concept. Features a 3-floor medium-sized building with 12 custom shop units, a lobby, and utility spaces focused on environmental design and construction.",
    images: [
      "Mall - PhotoStudio/mall1.png",
      "Mall - PhotoStudio/mall2.png",
      "Mall - PhotoStudio/mall3.png"
    ]
  },
  {
    id: "cave-party",
    title: "Cave Party",
    category: "hangout",
    categoryLabel: "Hangout & Club",
    tags: ["Natural Waterfall", "2nd-Floor Lounge", "Tunnel Entrance"],
    description:
      "Night club di dalam gua alami dengan estetika modern dan tata letak realistis. Dilengkapi bukaan langit-langit tempat air terjun alami mengalir ke dalam ruangan, panggung depan, bar belakang, lounge lantai dua, dan terowongan masuk yang imersif.",
    descriptionEn:
      "Night club built inside a natural cave with a modern aesthetic and realistic layout. Features a ceiling opening with a natural waterfall, front stage, back bar, second-floor lounge, and immersive entrance tunnels.",
    images: [
      "Cave Party/cave1.png",
      "Cave Party/cave2.png",
      "Cave Party/cave3.png"
    ]
  },
  {
    id: "indo-hangout",
    title: "Indo Hangout",
    category: "hangout",
    categoryLabel: "Hangout & Club",
    tags: ["Pickaxe Shop", "Pier Stage", "Village House"],
    link: "https://www.roblox.com/games/9788848685/Indo-Hangout",
    linkLabel: "Kunjungi Map",
    linkLabelEn: "Visit Map",
    description:
      "Perancangan dan pembangunan fasilitas komunitas di dalam Indo Hangout dengan konsistensi tema dan tata letak fungsional, menerapkan teknik optimasi agar tetap detail sekaligus ringan bagi seluruh pemain.",
    descriptionEn:
      "Designed and built community facilities within Indo Hangout with thematic consistency and functional layout, applying optimized building techniques for high detail and smooth player performance.",
    images: [
      "Indo Hangout/idh1.png",
      "Indo Hangout/idh2.png",
      "Indo Hangout/idh3.png",
      "Indo Hangout/idh4.png",
      "Indo Hangout/idh5.png"
    ]
  },
  {
    id: "glints-taploker",
    title: "Glints TapLoker",
    category: "brand",
    categoryLabel: "Brand & Event",
    tags: ["Glints Booth", "PhotoBooth", "Glints Interior"],
    link: "https://www.roblox.com/games/9788848685/Indo-Hangout",
    linkLabel: "Lihat di Indo Hangout",
    linkLabelEn: "View in Indo Hangout",
    description:
      "Area event resmi bertema Glints di dalam Indo Hangout dengan estetika korporat yang bersih dan profesional, dirancang agar tetap performan dan menarik secara visual selama acara berlangsung.",
    descriptionEn:
      "Official Glints-branded event space inside Indo Hangout featuring a clean corporate aesthetic, built with optimized techniques for smooth performance during live community events.",
    images: [
      "Glints TapLoker/Glints TapLoker1.png",
      "Glints TapLoker/Glints TapLoker2.png",
      "Glints TapLoker/Glints TapLoker3.png"
    ]
  },
  {
    id: "sandisk",
    title: "Sandisk",
    category: "brand",
    categoryLabel: "Brand & Event",
    tags: ["Sandisk HQ", "Sandisk Board", "Sandisk Stage"],
    link: "https://www.roblox.com/games/9788848685/Indo-Hangout",
    linkLabel: "Lihat di Indo Hangout",
    linkLabelEn: "View in Indo Hangout",
    description:
      "Desain arsitektur dan konstruksi seluruh aset bertema Sandisk di Indo Hangout. Menggabungkan tampilan profesional dengan teknik optimasi lanjutan untuk menjaga stabilitas saat event komunitas.",
    descriptionEn:
      "Architectural design and construction of all Sandisk-branded assets in Indo Hangout, combining a sharp corporate look with advanced optimization for event stability.",
    images: [
      "Sandisk/Sandiks1.png",
      "Sandisk/sandisk_2.png",
      "Sandisk/sandisk_3.png"
    ]
  },
  {
    id: "sawah-indo",
    title: "Sawah Indo",
    category: "nature",
    categoryLabel: "Nature & Mount",
    tags: ["Indonesian Rice Field", "Dynamic Lighting", "Relaxing"],
    link: "https://www.roblox.com/games/83369512629707/SAWAH-Indo",
    linkLabel: "Kunjungi Map",
    linkLabelEn: "Visit Map",
    description:
      "Suasana persawahan tradisional Indonesia yang tenang dan penuh nostalgia. Menghadirkan keindahan alam pedesaan dengan pencahayaan dinamis untuk pengalaman bersantai yang damai.",
    descriptionEn:
      "Serene and nostalgic traditional Indonesian rice field environment. Brings rural scenery to life with dynamic lighting for a peaceful, relaxing digital escape.",
    images: [
      "Sawah Indo/sawahindo_1.png",
      "Sawah Indo/sawahindo.png",
      "Sawah Indo/sawah_indo_3.png"
    ]
  },
  {
    id: "stasiun-kereta",
    title: "Stasiun Kereta",
    category: "horror",
    categoryLabel: "Horror & Concept",
    tags: ["Underground Subway", "Neon Grime", "Cyber-Gritty"],
    description:
      "Lingkungan stasiun kereta bawah tanah terbengkalai dengan detail tekstur usang, pencahayaan atmosferik, dan tata letak struktural kustom untuk menghadirkan suasana yang imersif.",
    descriptionEn:
      "Abandoned underground subway station environment featuring weathered textures, atmospheric lighting, and custom structural layouts for deep immersion.",
    images: [
      "Stasiun Kereta/kereta1.png",
      "Stasiun Kereta/kereta2.png",
      "Stasiun Kereta/kereta3.png"
    ]
  },
  {
    id: "warteg-anomalies",
    title: "Warteg Anomalies",
    category: "horror",
    categoryLabel: "Horror & Concept",
    tags: ["Anomaly Concept", "Local Culture", "Moody Lighting"],
    description:
      "Map bertema horor anomali dengan latar warteg lokal Indonesia, memadukan detail interior yang akrab dengan pencahayaan mencekam untuk membangun ketegangan psikologis.",
    descriptionEn:
      "Anomaly horror map set in a traditional Indonesian warteg, blending familiar local interior details with eerie lighting to build psychological tension.",
    images: [
      "Warteg Anomalies/Warteg Anomalies.png",
      "Warteg Anomalies/Warteg Anomalies2.png"
    ]
  },
  {
    id: "bisikan-makam",
    title: "Bisikan Makam",
    category: "horror",
    categoryLabel: "Horror & Concept",
    tags: ["Horror Map", "Supernatural Thriller", "Psychological Horror"],
    description:
      "Map horor atmosferik dengan latar area pemakaman dan bangunan tua yang realistis serta lapuk. Berfokus pada detail lingkungan dan efek pelapukan untuk membangun rasa mencekam yang mendalam.",
    descriptionEn:
      "Atmospheric horror map featuring a hyper-realistic derelict cemetery and weathered structures, crafted with intricate detailing to evoke deep dread and immersion.",
    images: [
      "Bisikan Makam/kuburan1.png",
      "Bisikan Makam/kuburan2.png",
      "Bisikan Makam/kuburan3.png",
      "Bisikan Makam/kuburan4.png",
      "Bisikan Makam/kuburan5.png"
    ]
  },
  {
    id: "atlas-club",
    title: "Atlas Club - Collapsed",
    category: "hangout",
    categoryLabel: "Hangout & Club",
    tags: ["Stage Lighting", "Club Interior", "Multi-Zone"],
    description:
      "Desain klub malam dengan tata panggung utama, pencahayaan dinamis, serta area berkumpul berkapasitas besar dengan detail interior modern.",
    descriptionEn:
      "Night club design featuring a main performance stage, dynamic lighting rigs, and spacious social gathering zones with modern interior detailing.",
    images: [
      "Atlas Club - Collapsed/Screenshot 2026-12-05 031348.png",
      "Atlas Club - Collapsed/Screenshot 2026-12-05 031423.png",
      "Atlas Club - Collapsed/Screenshot 2026-12-05 031446.png",
      "Atlas Club - Collapsed/Screenshot 2026-12-05 031457.png",
      "Atlas Club - Collapsed/Screenshot 2026-12-05 031509.png"
    ]
  },
  {
    id: "cidro-janji",
    title: "Cidro Janji - Party",
    category: "hangout",
    categoryLabel: "Hangout & Club",
    tags: ["Party Stage", "Crowd Area", "Vibrant FX"],
    description:
      "Venue pesta interaktif dengan panggung hiburan, tata lampu warna-warni, dan ruang sosialisasi pemain yang dirancang untuk acara komunitas.",
    descriptionEn:
      "Interactive party venue with an entertainment stage, colorful lighting FX, and open social spaces crafted for community events.",
    images: [
      "Cidro Janji - Party/Screenshot 2026-12-05 024714.png",
      "Cidro Janji - Party/Screenshot 2026-12-05 024730.png",
      "Cidro Janji - Party/Screenshot 2026-12-05 024756.png",
      "Cidro Janji - Party/Screenshot_2026-10-02_115757.png"
    ]
  },
  {
    id: "hype-photostudio",
    title: "Hype - PhotoStudio",
    category: "studio",
    categoryLabel: "Studio & Interior",
    tags: ["Photo Booths", "Studio Lighting", "Clean Interior"],
    description:
      "Studio foto modern dengan berbagai set latar tematik, pencahayaan studio yang rapi, dan tata ruang interior yang estetik untuk sesi foto avatar.",
    descriptionEn:
      "Modern photo studio featuring themed backdrop sets, clean studio lighting, and aesthetic interior layouts tailored for avatar photoshoots.",
    images: [
      "Hype - PhotoStudio/Screenshot 2026-12-05 031926.png",
      "Hype - PhotoStudio/Screenshot 2026-12-05 031955.png",
      "Hype - PhotoStudio/Screenshot 2026-12-05 032020.png"
    ]
  },
  {
    id: "cafe",
    title: "Cafe",
    category: "studio",
    categoryLabel: "Studio & Interior",
    tags: ["Warm Lighting", "Seating Layout", "Detailed Props"],
    description:
      "Kafe bergaya hangat dan nyaman dengan detail furnitur kustom, area bar kopi, dan pencahayaan lembut yang cocok untuk tempat berkumpul santai.",
    descriptionEn:
      "Cozy cafe environment with custom furniture props, a coffee bar counter, and warm ambient lighting built for relaxed social hangouts.",
    images: [
      "Cafe/1.png",
      "Cafe/2.png",
      "Cafe/3.png",
      "Cafe/4.png",
      "Cafe/5.png"
    ]
  },
  {
    id: "ruang-pengadilan",
    title: "Ruang Pengadilan",
    category: "studio",
    categoryLabel: "Studio & Interior",
    tags: ["Formal Architecture", "Roleplay Ready", "Symmetrical"],
    description:
      "Ruang sidang pengadilan bergaya formal untuk kebutuhan roleplay komunitas, lengkap dengan meja hakim, area terdakwa, dan kursi pengunjung yang simetris.",
    descriptionEn:
      "Formal courtroom interior built for community roleplay, complete with a judge's bench, defendant stand, and symmetrical gallery seating.",
    images: [
      "Ruang Pengadilan/Screenshot 2026-12-04 124020.png",
      "Ruang Pengadilan/Screenshot 2026-12-04 124034.png",
      "Ruang Pengadilan/Screenshot 2026-12-04 124045.png"
    ]
  },
  {
    id: "mount-aksara",
    title: "Mount Aksara",
    category: "nature",
    categoryLabel: "Nature & Mount",
    tags: ["Terrain Sculpting", "Summit View", "Nature Trail"],
    description:
      "Map pendakian gunung dengan jalur menanjak, vegetasi alami, dan pemandangan puncak yang luas untuk pengalaman eksplorasi alam.",
    descriptionEn:
      "Mountain hiking map featuring scenic climbing trails, natural foliage, and expansive summit views for outdoor exploration.",
    images: [
      "Mount Aksara/Screenshot 2026-12-05 025438.png",
      "Mount Aksara/Screenshot 2026-12-05 025506.png",
      "Mount Aksara/Screenshot 2026-12-05 025544.png"
    ]
  },
  {
    id: "mount-sawit",
    title: "Mount Sawit - Obstacle",
    category: "nature",
    categoryLabel: "Nature & Mount",
    tags: ["Obby Trail", "Palm Environment", "Level Progression"],
    description:
      "Rintangan pendakian bertema perkebunan dan perbukitan sawit yang menggabungkan tantangan obstacle dengan nuansa lingkungan tropis.",
    descriptionEn:
      "Palm plantation-themed obstacle climb combining engaging obby progression with lush tropical hillside scenery.",
    images: [
      "Mount Sawit - Obstacle/Screenshot 2026-12-05 025847.png",
      "Mount Sawit - Obstacle/Screenshot 2026-12-05 025915.png",
      "Mount Sawit - Obstacle/Screenshot 2026-12-05 030045.png"
    ]
  },
  {
    id: "anmu",
    title: "ANMU [HORROR]",
    category: "horror",
    categoryLabel: "Horror & Concept",
    tags: ["Atmospheric Horror", "Misty Forest", "2.5M+ Visits"],
    link: "https://www.roblox.com/share?code=d73dcc45ea0e114fbf7f9f4cfe9eb591&type=ExperienceDetails&stamp=1796449021905",
    linkLabel: "Kunjungi Map",
    linkLabelEn: "Visit Map",
    description:
      "Lingkungan horor atmosferik di tengah hutan berkabut dengan detail kabin kayu tua, jalur berlumpur, dan pencahayaan realistis yang mencekam.",
    descriptionEn:
      "Atmospheric horror environment set in a misty forest featuring an old wooden cabin, muddy trails, and eerie realistic lighting.",
    images: [
      "ANMU/Anmu-1.png",
      "ANMU/Anmu-2.png",
      "ANMU/Anmu-3.png",
      "ANMU/Anmu-4.png",
      "ANMU/Anmu-5.png"
    ]
  }
];

const FLAG_ID = `<svg viewBox="0 0 24 16"><rect width="24" height="8" fill="#E11D48"/><rect y="8" width="24" height="8" fill="#FFFFFF"/></svg>`;
const FLAG_US = `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#FFFFFF"/><rect width="24" height="2" y="0" fill="#DC2626"/><rect width="24" height="2" y="4" fill="#DC2626"/><rect width="24" height="2" y="8" fill="#DC2626"/><rect width="24" height="2" y="12" fill="#DC2626"/><rect width="11" height="9" fill="#1D4ED8"/><circle cx="3" cy="2.5" r="0.8" fill="#FFF"/><circle cx="6" cy="2.5" r="0.8" fill="#FFF"/><circle cx="9" cy="2.5" r="0.8" fill="#FFF"/><circle cx="4.5" cy="4.8" r="0.8" fill="#FFF"/><circle cx="7.5" cy="4.8" r="0.8" fill="#FFF"/><circle cx="3" cy="7" r="0.8" fill="#FFF"/><circle cx="6" cy="7" r="0.8" fill="#FFF"/><circle cx="9" cy="7" r="0.8" fill="#FFF"/></svg>`;

const I18N = {
  id: {
    utilityText: 'Open for Roblox Map Commissions &amp; Environment Design — <a href="#contact">Mulai diskusi di Discord</a>',
    navHome: "Home",
    navAbout: "About Me",
    navGames: "Games",
    navGamesMobile: "Games (4)",
    navProjects: "Projects",
    navProjectsMobile: "Projects (17)",
    navSocmed: "Sosial Media",
    navRating: "Rating",
    navOrder: "Order Now",
    heroGreeting: "Halo, Saya",
    heroBtnProjects: "Lihat 17 Proyek",
    heroRatingLabel: "RATING",
    aboutTag: "// 01 — TENTANG SAYA",
    aboutMeta: "BEKASI, 25 JUNI 2007 · SMK TEKNIK KOMPUTER &amp; JARINGAN (TKJ)",
    aboutBio: `
      <p>Perkenalkan, nama saya <strong>Reahan Aldi Pangestu Dhana Thani</strong>, meskipun banyak orang mengenal saya dengan nama <strong>Appdod</strong>. Saya lahir di Bekasi pada 25 Juni 2007 dan merupakan lulusan SMK jurusan Teknik Komputer dan Jaringan (TKJ).</p>
      <p>Ketertarikan saya terhadap dunia pengembangan lingkungan virtual muncul sejak kelas 1 SMP, dan sejak tahun 2019 saya mulai mempelajari berbagai aspek desain secara mandiri. Setelah proses belajar yang konsisten selama lebih dari 6 tahun, pada tahun 2025 saya mulai menekuni bidang <strong>Map Building &amp; Environment Design</strong> secara lebih serius dan profesional.</p>
      <p>Saya telah dipercaya berkontribusi dalam berbagai proyek besar, termasuk di <strong>Indo Hangout</strong>, serta menyelesaikan berbagai map build mulai dari studio modern, area event brand, kafe, hingga lingkungan alam yang imersif dan optimal.</p>
      <p>Saya terus berkomitmen meningkatkan kualitas visual, pencahayaan, dan tata ruang agar setiap map yang saya bangun menghadirkan pengalaman terbaik bagi para pemain.</p>
    `,
    gamesTag: "// 03 — GAME DEVELOPMENT",
    gamesTitle: "Game Roblox yang Saya Kembangkan",
    gamesSub: "Koleksi pengalaman game Roblox yang turut saya bangun. Klik tombol Play untuk langsung menuju halaman resmi di Roblox.",
    gameAnmuDesc: "Pengalaman horor atmosferik dengan ketegangan psikologis dan desain lingkungan lorong gelap yang mencekam.",
    gameAksaraDesc: "Petualangan pendakian gunung dengan jalur menanjak, vegetasi alami, dan pemandangan puncak yang luas.",
    gameBentenganDesc: "Permainan tradisional bentengan versi Roblox yang seru dengan arena kompetitif dan mekanik tim cepat.",
    gameBantalDesc: "Pertarungan bantal seru di arena yang penuh aksi, ringan dimainkan bersama teman dan komunitas.",
    playOnRoblox: "Mainkan di Roblox",
    projectsTag: "// 02 — COMPLETE ARCHIVE",
    projectsTitle: "Semua Karya &amp; Map Build",
    filterAllText: "Semua",
    connectTag: "// 05 — COLLABORATE &amp; ORDER",
    connectTitle: "Mulai Proyek atau Terhubung",
    connectSub: "Ingin memiliki map yang unik, detail, dan sesuai dengan konsep Anda? Mari berdiskusi dan wujudkan proyek impian Anda bersama saya.",
    orderTitle: "Order Map Custom",
    orderCopy: "Diskusikan kebutuhan proyek Anda bersama saya melalui Discord. Saya siap membantu mewujudkan map sesuai konsep yang Anda inginkan.",
    orderItem4: "+ Konsultasi Konsep via Discord",
    orderBtn: "Mulai Order via Discord &#8599;",
    socmedBadge: "SOSIAL MEDIA",
    socmedTitle: "Kolaborasi &amp; Update Karya",
    socmedCopy: "Ingin berkolaborasi atau melihat update karya terbaru? Hubungi dan ikuti sosial media resmi saya di bawah ini.",
    visitProfile: "Kunjungi Profil &#8599;",
    joinServer: "Gabung Server &#8599;",
    supportTitle: "DI DUKUNG OLEH",
    swipeHint: "&#8592; Geser ke samping untuk melihat karya lainnya &#8594;",
    photoSuffix: "FOTO",
    phrases: [
      "Roblox Map Builder & Environment Designer.",
      "Menciptakan dunia virtual yang detail, atmosferik, dan optimal.",
      "Berpengalaman 6 tahun+ di bidang Map Building & Environment Design."
    ]
  },
  en: {
    utilityText: 'Open for Roblox Map Commissions &amp; Environment Design — <a href="#contact">Discuss on Discord</a>',
    navHome: "Home",
    navAbout: "About Me",
    navGames: "Games",
    navGamesMobile: "Games (4)",
    navProjects: "Projects",
    navProjectsMobile: "Projects (17)",
    navSocmed: "Social Media",
    navRating: "Rating",
    navOrder: "Order Now",
    heroGreeting: "Hi, I'm",
    heroBtnProjects: "Explore 17 Builds",
    heroRatingLabel: "RATING",
    aboutTag: "// 01 — ABOUT ME",
    aboutMeta: "BEKASI, JUNE 25, 2007 · COMPUTER &amp; NETWORK ENGINEERING (TKJ)",
    aboutBio: `
      <p>Hello, my name is <strong>Reahan Aldi Pangestu Dhana Thani</strong>, though most people know me as <strong>Appdod</strong>. I was born in Bekasi on June 25, 2007, and graduated from vocational high school majoring in Computer and Network Engineering (TKJ).</p>
      <p>My passion for building virtual worlds began in junior high school, and since 2019 I have been self-teaching various aspects of 3D and spatial design. After more than 6 years of consistent learning, in 2025 I began pursuing <strong>Map Building &amp; Environment Design</strong> professionally.</p>
      <p>I have been trusted to contribute to major community projects, including <strong>Indo Hangout</strong>, delivering diverse builds ranging from modern photo studios and branded event spaces to cozy cafes and immersive natural landscapes.</p>
      <p>I remain committed to refining visual quality, lighting, and spatial flow so every map I craft delivers a memorable experience for players.</p>
    `,
    gamesTag: "// 03 — GAME DEVELOPMENT",
    gamesTitle: "Roblox Games I Developed",
    gamesSub: "A collection of Roblox experiences I helped develop. Click Play to jump straight to the official Roblox page.",
    gameAnmuDesc: "Atmospheric horror experience featuring psychological tension and eerie dark corridor level design.",
    gameAksaraDesc: "Mountain climbing adventure with scenic trails, natural foliage, and expansive summit views.",
    gameBentenganDesc: "Classic Indonesian traditional Bentengan game on Roblox with competitive arenas and fast-paced team mechanics.",
    gameBantalDesc: "Action-packed pillow fight arena built for fun, casual matches with friends and the community.",
    playOnRoblox: "Play on Roblox",
    projectsTag: "// 02 — COMPLETE ARCHIVE",
    projectsTitle: "All Works &amp; Map Builds",
    filterAllText: "All",
    connectTag: "// 05 — COLLABORATE &amp; ORDER",
    connectTitle: "Start a Project or Connect",
    connectSub: "Looking for a unique, detailed map tailored to your concept? Let's discuss and bring your vision to life together.",
    orderTitle: "Custom Map Commission",
    orderCopy: "Discuss your project requirements with me on Discord. I am ready to help build a custom map that matches your exact concept.",
    orderItem4: "+ Concept Consultation via Discord",
    orderBtn: "Start Order on Discord &#8599;",
    socmedBadge: "SOCIAL MEDIA",
    socmedTitle: "Collaborate &amp; Follow Updates",
    socmedCopy: "Want to collaborate or see my latest builds? Reach out and follow my official social media channels below.",
    visitProfile: "Visit Profile &#8599;",
    joinServer: "Join Server &#8599;",
    supportTitle: "SUPPORTED BY",
    swipeHint: "&#8592; Swipe sideways to explore more builds &#8594;",
    photoSuffix: "PHOTOS",
    phrases: [
      "Roblox Map Builder & Environment Designer.",
      "Crafting detailed, atmospheric, and optimized virtual worlds.",
      "6+ years of experience in Map Building & Environment Design."
    ]
  }
};

let currentLang = localStorage.getItem("appdod_lang") || "id";

function safeSrc(path) {
  const clean = path.startsWith("Project/") ? path : `Project/${path}`;
  return encodeURI(clean);
}

// Language Switcher
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("appdod_lang", lang);
  document.documentElement.lang = lang;

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  const bioEl = document.getElementById("aboutBio");
  if (bioEl) bioEl.innerHTML = dict.aboutBio;

  const flagEl = document.getElementById("langFlag");
  const codeEl = document.getElementById("langCode");
  if (flagEl && codeEl) {
    flagEl.innerHTML = lang === "id" ? FLAG_ID : FLAG_US;
    codeEl.textContent = lang.toUpperCase();
  }

  renderProjectsGrid();
  requestAnimationFrame(moveFilterIndicator);
  if (lbProject) updateLightboxText();
}

function initLanguageToggle() {
  const btn = document.getElementById("langToggle");
  if (!btn) return;
  applyLanguage(currentLang);
  btn.addEventListener("click", () => {
    applyLanguage(currentLang === "id" ? "en" : "id");
  });
}

// Preloader — Kinetic Counter & Curtain Lift
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const count = document.getElementById("preloaderCount");
  if (!preloader || !count) return;

  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 3) + 2;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      count.textContent = "100";
      preloader.classList.add("is-ready");
      setTimeout(() => {
        preloader.classList.add("is-done");
      }, 700);
    } else {
      count.textContent = String(progress).padStart(2, "0");
    }
  }, 75);
}

// Mobile Menu
function initMobileNav() {
  const toggle = document.getElementById("mobileToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupPerspectiveMarquee(sectionId, gridId, covers) {
  const grid = document.getElementById(gridId);
  const section = document.getElementById(sectionId);
  if (!grid || !section || !covers.length) return;

  const rowSize = 5;
  const rows = [
    { items: covers.slice(0, rowSize), speedClass: "" },
    { items: covers.slice(rowSize, rowSize * 2), speedClass: "slow" },
    { items: covers.slice(rowSize * 2, rowSize * 3), speedClass: "fast" }
  ].map((row) => ({
    ...row,
    items: row.items.length ? row.items : covers.slice(0, rowSize)
  }));

  grid.innerHTML = rows
    .map((row) => {
      const doubled = [...row.items, ...row.items];
      return `
        <div class="hero-marquee-row ${row.speedClass}">
          <div class="hero-marquee-track">
            ${doubled
              .map(
                (img, i) => `
                <div class="hero-grid-tile">
                  <img src="${safeSrc(img)}" alt="Preview ${i + 1}" loading="lazy" decoding="async" />
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  let parallaxPending = false;
  let lastPx = 0;
  let lastPy = 0;
  section.addEventListener("mousemove", (e) => {
    const rect = section.getBoundingClientRect();
    lastPx = (e.clientX - rect.left) / rect.width - 0.5;
    lastPy = (e.clientY - rect.top) / rect.height - 0.5;
    if (parallaxPending) return;
    parallaxPending = true;
    requestAnimationFrame(() => {
      parallaxPending = false;
      grid.style.transform = `rotateX(${22 - lastPy * 6}deg) rotateZ(${-6 + lastPx * 4}deg) scale(1.16)`;
    });
  });
}

// Hero 3D Perspective Grid + Infinite Leftward Marquee + Mouse Parallax
function initHeroGrid() {
  const allCovers = PROJECTS.map((p) => p.images[0]);
  setupPerspectiveMarquee("home", "heroGrid", allCovers);
}

// Typewriter Role Subtitle
function initTypewriter() {
  const el = document.getElementById("typewriterText");
  if (!el) return;

  let pIdx = 0;
  let cIdx = I18N[currentLang].phrases[0].length;
  let deleting = true;

  setTimeout(() => {
    setInterval(() => {
      const phrases = I18N[currentLang].phrases;
      if (pIdx >= phrases.length) pIdx = 0;
      const current = phrases[pIdx];
      if (deleting) {
        cIdx = Math.max(0, cIdx - 1);
        el.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
        }
      } else {
        const nextPhrase = phrases[pIdx];
        cIdx += 1;
        el.textContent = nextPhrase.slice(0, cIdx);
        if (cIdx >= nextPhrase.length) {
          deleting = true;
        }
      }
    }, 52);
  }, 1600);
}

// Animated Diagonal Web / Mesh Background (Shared for Projects & Rating Sections)
function initDiagonalMesh(canvasId, sectionId) {
  const canvas = document.getElementById(canvasId);
  const section = document.getElementById(sectionId);
  if (!canvas || !section) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let offset = 0;

  function resize() {
    width = section.clientWidth;
    height = section.clientHeight;
    canvas.width = width;
    canvas.height = height;
  }

  resize();
  window.addEventListener("resize", resize);

  let isVisible = true;
  let meshRaf = null;

  function draw() {
    if (!isVisible || document.hidden) {
      meshRaf = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    const gap = 64;
    offset = (offset + 0.35) % gap;

    ctx.lineWidth = 1;

    ctx.strokeStyle = "rgba(23, 23, 23, 0.065)";
    for (let x = -height + offset; x < width + height; x += gap) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.65, height);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(6, 182, 212, 0.11)";
    for (let x = -height - offset; x < width + height; x += gap * 1.4) {
      ctx.beginPath();
      ctx.moveTo(x + height * 0.55, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    meshRaf = requestAnimationFrame(draw);
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !meshRaf && !document.hidden) {
          meshRaf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);
  }

  draw();
}

function initProjectsMesh() {
  initDiagonalMesh("projectsMeshBg", "projects");
  initDiagonalMesh("ratingMeshBg", "rating");
}

// Projects Curved 3D Fanned Carousel & Filtering
let currentFilter = "all";
let fanIndex = 0;
let fanAutoTimer = null;
let fanFiltered = PROJECTS;

function getFilteredProjects() {
  return currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === currentFilter);
}

function renderProjectsGrid() {
  const stage = document.getElementById("projectsGrid");
  if (!stage) return;

  fanFiltered = getFilteredProjects();
  if (fanIndex >= fanFiltered.length) fanIndex = 0;

  const photoLabel = I18N[currentLang].photoSuffix;

  stage.innerHTML = fanFiltered
    .map((p, idx) => {
      const desc = currentLang === "en" && p.descriptionEn ? p.descriptionEn : p.description;
      return `
      <article class="fan-card" style="--fan-i: ${idx};" data-id="${p.id}" data-idx="${idx}" tabindex="0">
        <div class="project-thumb">
          <img src="${safeSrc(p.images[0])}" alt="${p.title}" loading="lazy" />
          <span class="project-count-pill mono">${p.images.length} ${photoLabel}</span>
        </div>
        <div class="project-body">
          <span class="project-cat mono">${p.categoryLabel}</span>
          <h3>${p.title}</h3>
          <p>${desc}</p>
          <div class="project-tags mono">
            ${p.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  stage.querySelectorAll(".fan-card").forEach((card) => {
    const idx = Number(card.dataset.idx);
    card.addEventListener("click", () => {
      if (idx === fanIndex) {
        const found = fanFiltered[idx];
        if (found) openLightbox(found, 0);
      } else {
        fanIndex = idx;
        positionFanCards();
        restartFanAuto();
      }
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  positionFanCards();
  restartFanAuto();
}

function positionFanCards() {
  const stage = document.getElementById("projectsGrid");
  if (!stage) return;

  const cards = stage.querySelectorAll(".fan-card");
  const total = cards.length;
  if (!total) return;

  const isMobile = window.innerWidth <= 768;
  const stepX = isMobile ? Math.min(window.innerWidth * 0.68, 250) : 330;

  cards.forEach((card, i) => {
    let offset = i - fanIndex;
    // Wrap circularly for smooth infinite left/right loop
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    card.classList.toggle("is-center", offset === 0);

    if (abs > 3) {
      card.style.opacity = "0";
      card.style.pointerEvents = "none";
      card.style.zIndex = "0";
      card.style.transform = `translate3d(${offset * stepX}px, 80px, -220px) scale(0.65)`;
      return;
    }

    const tx = offset * stepX;
    const ty = abs * abs * 13;
    const tz = -abs * 75;
    const rz = offset * 4.2;
    const sc = Math.max(0.7, 1 - abs * 0.11);
    const op = offset === 0 ? 1 : Math.max(0.35, 1 - abs * 0.22);

    card.style.opacity = String(op);
    card.style.pointerEvents = "auto";
    card.style.zIndex = String(20 - abs);
    card.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateZ(${rz}deg) scale(${sc})`;
  });

  // Update pagination label & dots
  const pageLabel = document.getElementById("projectsPageLabel");
  const dotsEl = document.getElementById("projectsDots");
  if (pageLabel) {
    pageLabel.textContent = `${String(fanIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }
  if (dotsEl) {
    const dotCount = Math.min(total, 6);
    const activeDot = Math.floor((fanIndex / Math.max(1, total)) * dotCount);
    dotsEl.innerHTML = Array.from({ length: dotCount }, (_, d) =>
      `<span class="projects-dot ${d === activeDot ? "active" : ""}"></span>`
    ).join("");
  }
}

function stepFan(delta) {
  if (!fanFiltered.length) return;
  fanIndex = (fanIndex + delta + fanFiltered.length) % fanFiltered.length;
  positionFanCards();
}

function restartFanAuto() {
  if (fanAutoTimer) clearInterval(fanAutoTimer);
  if (fanFiltered.length <= 1) return;
  fanAutoTimer = setInterval(() => {
    const modal = document.getElementById("lightbox");
    if (modal && modal.classList.contains("open")) return;
    stepFan(1);
  }, 3600);
}

function animateProjectCards() {
  // Handled smoothly by 3D fan transitions
}

function moveFilterIndicator() {
  const bar = document.getElementById("filterBar");
  const indicator = document.getElementById("filterIndicator");
  const active = bar ? bar.querySelector(".filter-btn.active") : null;
  if (!bar || !indicator || !active) return;

  const barRect = bar.getBoundingClientRect();
  const btnRect = active.getBoundingClientRect();
  indicator.style.width = `${btnRect.width}px`;
  indicator.style.transform = `translateX(${btnRect.left - barRect.left}px)`;
}

function initFilterBar() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      fanIndex = 0;
      moveFilterIndicator();
      renderProjectsGrid();
    });
  });

  const prevBtn = document.getElementById("projectsPrev");
  const nextBtn = document.getElementById("projectsNext");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stepFan(-1);
      restartFanAuto();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stepFan(1);
      restartFanAuto();
    });
  }

  const stage = document.getElementById("projectsGrid");
  if (stage) {
    stage.addEventListener("mouseenter", () => {
      if (fanAutoTimer) clearInterval(fanAutoTimer);
    });
    stage.addEventListener("mouseleave", restartFanAuto);

    let touchX = 0;
    stage.addEventListener(
      "touchstart",
      (e) => {
        touchX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].clientX - touchX;
        if (Math.abs(diff) > 36) {
          stepFan(diff < 0 ? 1 : -1);
          restartFanAuto();
        }
      },
      { passive: true }
    );
  }

  requestAnimationFrame(moveFilterIndicator);
  window.addEventListener("resize", () => {
    moveFilterIndicator();
    positionFanCards();
  });
}

// Smooth Slide Lightbox Modal
let lbProject = null;
let lbIdx = 0;
let isSliding = false;

function openLightbox(project, startIdx = 0) {
  lbProject = project;
  lbIdx = startIdx;
  const modal = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightboxImg");

  imgEl.className = "";
  imgEl.src = safeSrc(lbProject.images[lbIdx]);
  imgEl.alt = `${lbProject.title} screenshot ${lbIdx + 1}`;
  updateLightboxText();
  renderLightboxThumbs();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("lightbox");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateLightboxText() {
  if (!lbProject) return;
  const imgs = lbProject.images;
  document.getElementById("lightboxCat").textContent = `${lbProject.categoryLabel.toUpperCase()} — ${lbIdx + 1} / ${imgs.length}`;
  document.getElementById("lightboxTitle").textContent = lbProject.title;
  document.getElementById("lightboxDesc").textContent =
    currentLang === "en" && lbProject.descriptionEn ? lbProject.descriptionEn : lbProject.description;

  const extraWrap = document.getElementById("lightboxExtraLink");
  if (lbProject.link) {
    const label = currentLang === "en" && lbProject.linkLabelEn ? lbProject.linkLabelEn : (lbProject.linkLabel || "Lihat Map");
    extraWrap.innerHTML = `<a href="${lbProject.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${label} &#8599;</a>`;
  } else {
    extraWrap.innerHTML = "";
  }
}

function renderLightboxThumbs() {
  if (!lbProject) return;
  const imgs = lbProject.images;
  const thumbs = document.getElementById("lightboxThumbs");
  thumbs.innerHTML = imgs
    .map(
      (src, i) => `
      <button class="lightbox-thumb ${i === lbIdx ? "active" : ""}" data-idx="${i}" type="button">
        <img src="${safeSrc(src)}" alt="Thumb ${i + 1}" />
      </button>
    `
    )
    .join("");

  thumbs.querySelectorAll(".lightbox-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetIdx = Number(btn.dataset.idx);
      if (targetIdx === lbIdx) return;
      const dir = targetIdx > lbIdx ? "next" : "prev";
      slideLightboxTo(targetIdx, dir);
    });
  });
}

function slideLightboxTo(targetIdx) {
  if (!lbProject) return;
  const imgs = lbProject.images;
  const total = imgs.length;
  lbIdx = ((targetIdx % total) + total) % total;

  const imgEl = document.getElementById("lightboxImg");
  imgEl.src = safeSrc(imgs[lbIdx]);
  imgEl.alt = `${lbProject.title} screenshot ${lbIdx + 1}`;
  updateLightboxText();
  renderLightboxThumbs();
}

function initLightbox() {
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    slideLightboxTo(lbIdx - 1, "prev");
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    slideLightboxTo(lbIdx + 1, "next");
  });

  // Touch swipe support on lightbox stage
  const stage = document.querySelector(".lightbox-stage");
  let touchStartX = 0;
  stage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  stage.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        playBubbleSound();
        if (diff < 0) slideLightboxTo(lbIdx + 1, "next");
        else slideLightboxTo(lbIdx - 1, "prev");
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("lightbox");
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") slideLightboxTo(lbIdx - 1, "prev");
    if (e.key === "ArrowRight") slideLightboxTo(lbIdx + 1, "next");
  });
}

// Web Audio API Sound Effects (Click, Bubble, Scroll)
let soundEnabled = localStorage.getItem("appdod_sound") !== "off";
let audioCtx = null;

function ensureAudio() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playClickSound() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(900, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

function playBubbleSound() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(300, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);

  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.115);
}

function playScrollTick() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.03);

  gain.gain.setValueAtTime(0.025, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

function initSoundFX() {
  const toggleBtn = document.getElementById("soundToggle");
  const iconOn = document.getElementById("soundIconOn");
  const iconOff = document.getElementById("soundIconOff");
  const bgm = document.getElementById("bgmAudio");

  if (bgm) {
    bgm.volume = 0.35;
  }

  function startBgmIfAllowed() {
    if (!bgm || !soundEnabled) return;
    if (bgm.paused) {
      bgm.play().catch(() => {});
    }
  }

  function updateToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle("is-muted", !soundEnabled);
    if (iconOn) iconOn.style.display = soundEnabled ? "block" : "none";
    if (iconOff) iconOff.style.display = soundEnabled ? "none" : "block";
    if (bgm) {
      if (soundEnabled) {
        bgm.play().catch(() => {});
      } else {
        bgm.pause();
      }
    }
  }

  updateToggleUI();

  // Start background music on visitor interaction whenever sound is enabled
  const tryUnlockBgm = () => {
    if (!bgm || !soundEnabled) return;
    if (bgm.paused) {
      bgm.play().catch(() => {});
    }
  };
  document.addEventListener("pointerdown", tryUnlockBgm, { passive: true });
  document.addEventListener("keydown", tryUnlockBgm, { passive: true });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      soundEnabled = !soundEnabled;
      localStorage.setItem("appdod_sound", soundEnabled ? "on" : "off");
      updateToggleUI();
      if (soundEnabled) playBubbleSound();
    });
  }

  // Click sound for buttons, links, filters, and project cards
  document.addEventListener("click", (e) => {
    const target = e.target.closest("a, button, .project-card");
    if (!target || target.id === "soundToggle") return;

    if (
      target.classList.contains("lightbox-arrow") ||
      target.classList.contains("lightbox-thumb")
    ) {
      playBubbleSound();
    } else {
      playClickSound();
    }
  });

  // Subtle bubble sound on card hover (fires once per card entry, no spam)
  let activeHoverCard = null;
  let lastBubbleTime = 0;

  document.addEventListener("pointerover", (e) => {
    const card = e.target.closest(".fan-card");
    if (card && card !== activeHoverCard) {
      activeHoverCard = card;
      const now = performance.now();
      if (now - lastBubbleTime > 150) {
        lastBubbleTime = now;
        playBubbleSound();
      }
    } else if (!card) {
      activeHoverCard = null;
    }
  });

  // Subtle scroll tick throttled by distance
  let lastScrollY = window.scrollY;
  let lastTickTime = 0;
  window.addEventListener(
    "scroll",
    () => {
      const now = performance.now();
      const delta = Math.abs(window.scrollY - lastScrollY);
      if (delta > 140 && now - lastTickTime > 90) {
        lastScrollY = window.scrollY;
        lastTickTime = now;
        playScrollTick();
      }
    },
    { passive: true }
  );
}

// GSAP Scroll & Entrance Motion
function initAnimations() {
  if (typeof gsap === "undefined") return;
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.from(".hero-pill, .hero-title, .hero-subtitle, .hero-ctas, .hero-proof", {
    y: 28,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.3
  });

  if (typeof ScrollTrigger !== "undefined") {
    gsap.from(".about-heading, .about-bio p", {
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 82%",
        once: true
      },
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.09,
      ease: "power3.out"
    });

    gsap.utils.toArray(".arch-cell").forEach((cell, i) => {
      gsap.from(cell, {
        scrollTrigger: {
          trigger: cell,
          start: "top 88%",
          once: true
        },
        y: 24,
        opacity: 0,
        duration: 0.6,
        delay: (i % 3) * 0.08,
        ease: "power3.out"
      });
    });

    gsap.from(".games-header, .games-stage-row", {
      scrollTrigger: {
        trigger: ".games-section",
        start: "top 84%",
        once: true
      },
      y: 28,
      opacity: 0,
      duration: 0.72,
      stagger: 0.1,
      ease: "power3.out"
    });

    gsap.from(".projects-header", {
      scrollTrigger: {
        trigger: ".projects-section",
        start: "top 84%",
        once: true
      },
      y: 28,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out"
    });

    gsap.from(".connect-head, .connect-card", {
      scrollTrigger: {
        trigger: ".connect-section",
        start: "top 84%",
        once: true
      },
      y: 32,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power3.out"
    });

    gsap.from(".support-inner", {
      scrollTrigger: {
        trigger: ".support-section",
        start: "top 90%",
        once: true
      },
      y: 22,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out"
    });
  }
}

// Interactive 3D Tilt Following Mouse for Cards & Standalone Buttons
function initInteractive3D() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cardSelector = ".arch-cell, .connect-card, .fan-card.is-center, .game-card.is-front";
  const btnSelector = ".btn, .filter-btn, .lang-toggle, .sound-toggle, .footer-icon-btn";
  const allSelector = `${cardSelector}, ${btnSelector}`;
  let activeEl = null;

  function resetTilt(target) {
    if (!target) return;
    target.classList.remove("tilt-active");
    target.classList.add("tilt-reset");
    if (target.classList.contains("fan-card")) {
      positionFanCards();
    } else if (target.classList.contains("game-card")) {
      if (typeof window.refreshGamesStack === "function") window.refreshGamesStack();
    } else {
      target.style.transform = "";
    }
  }

  document.addEventListener("mousemove", (e) => {
    let el = e.target.closest(allSelector);

    // If hovering a button inside .connect-card or .game-card.is-front, tilt the outer card instead
    if (el && !el.matches(cardSelector)) {
      const parentCard = el.closest(".connect-card, .game-card.is-front");
      if (parentCard) el = parentCard;
    }

    if (activeEl && activeEl !== el) {
      resetTilt(activeEl);
      activeEl = null;
    }

    if (!el) return;
    activeEl = el;
    el.classList.remove("tilt-reset");
    el.classList.add("tilt-active");

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    if (el.classList.contains("fan-card") || el.classList.contains("game-card")) {
      const rx = (-py * 10).toFixed(2);
      const ry = (px * 12).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    } else if (el.matches(cardSelector)) {
      const rx = (-py * 8).toFixed(2);
      const ry = (px * 9).toFixed(2);
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.015)`;
    } else {
      const rx = (-py * 12).toFixed(2);
      const ry = (px * 14).toFixed(2);
      el.style.transform = `perspective(550px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`;
    }
  });

  document.addEventListener("mouseleave", () => {
    if (activeEl) {
      resetTilt(activeEl);
      activeEl = null;
    }
  });
}

// Games Vertical Showcase Stack Controls
function initGamesSlider() {
  const stage = document.getElementById("gamesTrack");
  const prevBtn = document.getElementById("gamesPrev");
  const nextBtn = document.getElementById("gamesNext");
  const dotsEl = document.getElementById("gamesDots");
  const backdropImg = document.getElementById("gamesBackdropImg");
  const gamesSection = document.getElementById("games");
  if (!stage || !prevBtn || !nextBtn) return;

  const cards = Array.from(stage.querySelectorAll(".game-card"));
  const total = cards.length;
  let activeGameIdx = 0;

  cards.forEach((c, i) => c.style.setProperty("--game-i", String(i)));

  if (dotsEl) {
    dotsEl.innerHTML = cards
      .map((_, i) => `<span class="games-dot ${i === 0 ? "active" : ""}"></span>`)
      .join("");
  }

  function layoutStack() {
    const dots = dotsEl ? dotsEl.querySelectorAll(".games-dot") : [];
    cards.forEach((card, i) => {
      let offset = i - activeGameIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      card.classList.toggle("is-front", offset === 0);

      const ty = offset * 44;
      const tz = -abs * 65;
      const sc = Math.max(0.76, 1 - abs * 0.08);
      const op = offset === 0 ? 1 : Math.max(0.35, 1 - abs * 0.28);

      card.style.zIndex = String(15 - abs);
      card.style.opacity = String(op);
      card.style.transform = `translate3d(0, ${ty}px, ${tz}px) scale(${sc})`;
    });

    dots.forEach((d, i) => d.classList.toggle("active", i === activeGameIdx));

    if (backdropImg) {
      const activeLogo = cards[activeGameIdx]?.querySelector(".game-logo-img");
      if (activeLogo) {
        backdropImg.style.backgroundImage = `url('${activeLogo.getAttribute("src")}')`;
      }
    }
  }

  if (gamesSection && backdropImg) {
    gamesSection.addEventListener("mousemove", (e) => {
      const rect = gamesSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
      backdropImg.style.transform = `translate3d(${-x}px, ${-y}px, 0) scale(1.12)`;
    });
  }

  window.refreshGamesStack = layoutStack;

  cards.forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (i !== activeGameIdx) {
        e.preventDefault();
        activeGameIdx = i;
        layoutStack();
      }
    });
  });

  prevBtn.addEventListener("click", () => {
    activeGameIdx = (activeGameIdx - 1 + total) % total;
    layoutStack();
  });

  nextBtn.addEventListener("click", () => {
    activeGameIdx = (activeGameIdx + 1) % total;
    layoutStack();
  });

  layoutStack();
}

function initSupportLogoFloat() {
  const wrap = document.getElementById("supportBannerWrap");
  if (!wrap) return;

  const slices = Array.from(wrap.querySelectorAll(".support-slice"));
  if (!slices.length) return;

  const configs = [
    { ampY: 8.5, ampX: 1.5, speed: 1.9, phase: 0.0 },
    { ampY: -7.5, ampX: -1.2, speed: 1.75, phase: 1.1 },
    { ampY: 9.0, ampX: 1.0, speed: 2.05, phase: 2.2 },
    { ampY: -8.0, ampX: -1.4, speed: 1.85, phase: 3.4 },
    { ampY: 8.0, ampX: 1.3, speed: 1.95, phase: 4.5 },
    { ampY: -7.5, ampX: -1.1, speed: 1.8, phase: 5.4 },
  ];

  let intensity = 0;
  let targetIntensity = 0;
  let rafId = null;
  let time = 0;
  let lastTs = 0;

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min((ts - lastTs) / 1000, 0.05);
    lastTs = ts;
    time += dt;

    const rate = targetIntensity > intensity ? 0.065 : 0.055;
    intensity += (targetIntensity - intensity) * rate;

    for (let i = 0; i < slices.length; i++) {
      const cfg = configs[i % configs.length];
      const y = Math.sin(time * cfg.speed + cfg.phase) * cfg.ampY * intensity;
      const x = Math.cos(time * cfg.speed * 0.7 + cfg.phase) * cfg.ampX * intensity;
      slices[i].style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
    }

    if (targetIntensity === 0 && intensity < 0.002) {
      intensity = 0;
      for (let i = 0; i < slices.length; i++) {
        slices[i].style.translate = "0px 0px";
      }
      rafId = null;
      lastTs = 0;
      return;
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  wrap.addEventListener("mouseenter", () => {
    targetIntensity = 1;
    startLoop();
  });

  wrap.addEventListener("mouseleave", () => {
    targetIntensity = 0;
    startLoop();
  });
}

function drawPatternStrap(canvas, ax, ay, mx, my, cx, cy, baseColor, edgeColor, motifColor, accentPiping, printLabel) {
  if (!canvas) return;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;

  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);

  // Canvas origin is (-900, -420) relative to stage
  const ox = 900;
  const oy = 420;
  const p0x = ax + ox;
  const p0y = ay + oy;
  const p1x = mx + ox;
  const p1y = my + oy;
  const p2x = cx + ox;
  const p2y = cy + oy;

  const strapWidth = 24;
  const halfW = strapWidth * 0.5;

  // Soft drop shadow
  ctx.save();
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(p0x + 5, p0y + 9);
  ctx.quadraticCurveTo(p1x + 5, p1y + 9, p2x + 5, p2y + 9);
  ctx.lineWidth = strapWidth;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.48)";
  ctx.stroke();

  // Outer selvedge trim
  ctx.beginPath();
  ctx.moveTo(p0x, p0y);
  ctx.quadraticCurveTo(p1x, p1y, p2x, p2y);
  ctx.lineWidth = strapWidth;
  ctx.strokeStyle = edgeColor;
  ctx.stroke();

  // Solid base fabric body (moves cleanly with the strap)
  ctx.beginPath();
  ctx.moveTo(p0x, p0y);
  ctx.quadraticCurveTo(p1x, p1y, p2x, p2y);
  ctx.lineWidth = strapWidth - 2;
  ctx.strokeStyle = baseColor;
  ctx.stroke();

  // Fewer, cleaner woven ribs (spaced cleanly along the strap)
  const steps = 32;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const x = inv * inv * p0x + 2 * inv * t * p1x + t * t * p2x;
    const y = inv * inv * p0y + 2 * inv * t * p1y + t * t * p2y;

    const dx = 2 * inv * (p1x - p0x) + 2 * t * (p2x - p1x);
    const dy = 2 * inv * (p1y - p0y) + 2 * t * (p2y - p1y);
    const len = Math.hypot(dx, dy) || 1;
    pts.push({ x, y, tx: dx / len, ty: dy / len, nx: -dy / len, ny: dx / len });
  }

  // Woven fabric ribs locked to the strap's own curve & direction
  ctx.lineWidth = 1.4;
  for (let i = 1; i < steps; i++) {
    const p = pts[i];
    const ribHalf = halfW - 3.5;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.045)" : "rgba(0, 0, 0, 0.22)";
    ctx.beginPath();
    if (i % 2 === 0) {
      ctx.moveTo(p.x - p.nx * ribHalf, p.y - p.ny * ribHalf);
      ctx.lineTo(p.x + p.nx * 1.5, p.y + p.ny * 1.5);
    } else {
      ctx.moveTo(p.x - p.nx * 1.5, p.y - p.ny * 1.5);
      ctx.lineTo(p.x + p.nx * ribHalf, p.y + p.ny * ribHalf);
    }
    ctx.stroke();
  }

  // Subtle satin sheen along left edge of the strap
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const p = pts[i];
    const hx = p.x - p.nx * (halfW - 5);
    const hy = p.y - p.ny * (halfW - 5);
    if (i === 0) ctx.moveTo(hx, hy);
    else ctx.lineTo(hx, hy);
  }
  ctx.stroke();

  // Optional dual edge trim stripe (e.g. orange-black Pandawa strap)
  if (motifColor && motifColor !== "none") {
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = motifColor;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const p = pts[i];
      const lx = p.x - p.nx * (halfW - 2.2);
      const ly = p.y - p.ny * (halfW - 2.2);
      if (i === 0) ctx.moveTo(lx, ly);
      else ctx.lineTo(lx, ly);
    }
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const p = pts[i];
      const rx = p.x + p.nx * (halfW - 2.2);
      const ry = p.y + p.ny * (halfW - 2.2);
      if (i === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    }
    ctx.stroke();
  }

  // Screen-printed studio wordmark at continuous Bezier t = 0.78 (zero discrete index jumps)
  if (printLabel) {
    const lt = 0.78;
    const linv = 1 - lt;
    const lx = linv * linv * p0x + 2 * linv * lt * p1x + lt * lt * p2x;
    const ly = linv * linv * p0y + 2 * linv * lt * p1y + lt * lt * p2y;
    const ldx = 2 * linv * (p1x - p0x) + 2 * lt * (p2x - p1x);
    const ldy = 2 * linv * (p1y - p0y) + 2 * lt * (p2y - p1y);
    const angle = Math.atan2(ldy, ldx);

    ctx.font = "700 8px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = accentPiping;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle);
    ctx.fillText(printLabel, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function initLanyardCards() {
  if (window.innerWidth <= 980) return;
  const stage = document.getElementById("lanyardStage");
  const unitFront = document.getElementById("lanyardUnitFront");
  const unitBack = document.getElementById("lanyardUnitBack");
  const unitThird = document.getElementById("lanyardUnitThird");
  const cardFront = document.getElementById("lanyardCardFront");
  const cardBack = document.getElementById("lanyardCardBack");
  const cardThird = document.getElementById("lanyardCardThird");
  const canvasFront = document.getElementById("lanyardCanvasFront");
  const canvasBack = document.getElementById("lanyardCanvasBack");
  const canvasThird = document.getElementById("lanyardCanvasThird");
  if (!stage || !unitFront || !unitBack || !cardFront || !cardBack) return;

  function makeCardState(unitEl, el, canvasEl, cfg) {
    return {
      unitEl,
      el,
      sheenEl: el.querySelector(".lanyard-sheen"),
      foilEl: el.querySelector(".lanyard-holo-foil"),
      canvasEl,
      cfg,
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      vx: 0,
      vy: 0,
      angle: cfg.restAngle,
      vAngle: 0,
      tiltX: 0,
      tiltY: 0,
      dragging: false,
      pointerId: null,
      grabOffsetX: 0,
      grabOffsetY: 0
    };
  }

  const cards = [
    ...(unitThird && cardThird
      ? [
          makeCardState(unitThird, cardThird, canvasThird, {
            anchorOffsetX: 78,
            anchorY: -360,
            restOffsetX: 78,
            ropeLen: 438,
            restAngle: 0,
            phase: 3.1,
            baseColor: "#ecece8",
            edgeColor: "#cfcfc9",
            motifColor: "none",
            accentPiping: "rgba(0, 0, 0, 0.15)",
            printLabel: ""
          })
        ]
      : []),
    makeCardState(unitBack, cardBack, canvasBack, {
      anchorOffsetX: -40,
      anchorY: -360,
      restOffsetX: -40,
      ropeLen: 452,
      restAngle: 0,
      phase: 0.4,
      baseColor: "#141211",
      edgeColor: "#ea580c",
      motifColor: "#fb923c",
      accentPiping: "#fdba74",
      printLabel: "P A N D A W A"
    }),
    makeCardState(unitFront, cardFront, canvasFront, {
      anchorOffsetX: 28,
      anchorY: -360,
      restOffsetX: 28,
      ropeLen: 470,
      restAngle: 0,
      phase: 1.9,
      baseColor: "#141519",
      edgeColor: "#0a0a0c",
      motifColor: "none",
      accentPiping: "rgba(255, 255, 255, 0.52)",
      printLabel: "J O T H E M"
    })
  ];

  function getRestPos(c) {
    const w = stage.clientWidth || 360;
    const cardW = c.el.offsetWidth || 236;
    const centerX = w * 0.5 - cardW * 0.5;
    return {
      anchorX: w * 0.5 + c.cfg.anchorOffsetX,
      anchorY: c.cfg.anchorY,
      restX: centerX + c.cfg.restOffsetX,
      restY: c.cfg.anchorY + c.cfg.ropeLen,
      cardW
    };
  }

  function releaseCard(c) {
    if (!c.dragging) return;
    if (c.pointerId !== null) {
      try {
        c.el.releasePointerCapture(c.pointerId);
      } catch (_) {}
    }
    c.dragging = false;
    c.pointerId = null;
    c.el.classList.remove("is-dragging");
  }

  function releaseAll() {
    cards.forEach(releaseCard);
  }

  window.addEventListener("blur", releaseAll);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) releaseAll();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Meta" || e.key === "Escape" || e.key === "OS") {
      releaseAll();
    }
  });
  window.addEventListener("pointerup", releaseAll);
  window.addEventListener("pointercancel", releaseAll);

  cards.forEach((c) => {
    const pos = getRestPos(c);
    c.x = pos.restX;
    c.y = pos.restY;

    c.el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      c.dragging = true;
      c.pointerId = e.pointerId;
      c.el.classList.add("is-dragging");
      try {
        c.el.setPointerCapture(e.pointerId);
      } catch (_) {}

      cards.forEach((other, idx) => {
        other.unitEl.style.zIndex = other === c ? "6" : String(idx + 1);
      });

      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      c.grabOffsetX = px - c.x;
      c.grabOffsetY = py - c.y;
      c.targetX = c.x;
      c.targetY = c.y;
    });

    c.el.addEventListener("pointermove", (e) => {
      if (!c.dragging || e.pointerId !== c.pointerId) return;
      if (e.pointerType === "mouse" && (e.buttons & 1) === 0) {
        releaseCard(c);
        return;
      }

      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      c.targetX = px - c.grabOffsetX;
      c.targetY = py - c.grabOffsetY;
    });

    c.el.addEventListener("pointerup", (e) => {
      if (e.pointerId === c.pointerId) releaseCard(c);
    });
    c.el.addEventListener("pointercancel", () => releaseCard(c));
    c.el.addEventListener("lostpointercapture", () => releaseCard(c));
  });

  let isStageVisible = true;
  let lanyardRaf = null;
  let breezeTime = 0;

  function step() {
    if (!isStageVisible || document.hidden) {
      lanyardRaf = null;
      return;
    }
    breezeTime += 0.016;

    cards.forEach((c) => {
      const pos = getRestPos(c);

      if (!c.dragging) {
        // Gentle, organic indoor breeze sway + calm spring return
        const windX =
          Math.sin(breezeTime * 0.82 + c.cfg.phase) * 7.5 +
          Math.sin(breezeTime * 1.38 + c.cfg.phase * 1.6) * 2.8;
        const windY = Math.cos(breezeTime * 0.65 + c.cfg.phase) * 2.4;

        const fx = (pos.restX + windX - c.x) * 0.012;
        const fy = (pos.restY + windY - c.y) * 0.012;

        c.vx = (c.vx + fx) * 0.87;
        c.vy = (c.vy + fy) * 0.87;
        c.x += c.vx;
        c.y += c.vy;

        const dx = (c.x + pos.cardW * 0.5) - pos.anchorX;
        const dy = Math.max(90, c.y - pos.anchorY);
        const ropeSwingDeg = Math.atan2(dx, dy) * (-180 / Math.PI) * 0.48;
        const windRot = Math.sin(breezeTime * 0.82 + c.cfg.phase + 0.4) * 1.8;
        const targetAngle = c.cfg.restAngle + ropeSwingDeg + windRot + c.vx * 0.35;
        c.vAngle = (c.vAngle + (targetAngle - c.angle) * 0.04) * 0.88;
        c.angle += c.vAngle;

        const windTiltY = Math.sin(breezeTime * 0.74 + c.cfg.phase) * 6.5;
        const windTiltX = Math.cos(breezeTime * 0.58 + c.cfg.phase) * 2.8;
        c.tiltX += (windTiltX - c.tiltX) * 0.06;
        c.tiltY += (windTiltY - c.tiltY) * 0.06;
      } else {
        // Smooth, jitter-free glide to cursor inside rAF
        const nextVx = (c.targetX - c.x) * 0.24;
        const nextVy = (c.targetY - c.y) * 0.24;
        c.vx += (nextVx - c.vx) * 0.45;
        c.vy += (nextVy - c.vy) * 0.45;
        c.x += c.vx;
        c.y += c.vy;

        const targetAngle = Math.max(-22, Math.min(22, c.cfg.restAngle + c.vx * 0.65));
        c.angle += (targetAngle - c.angle) * 0.14;

        const targetTiltY = Math.max(-18, Math.min(18, c.vx * 0.85));
        const targetTiltX = Math.max(-14, Math.min(14, -c.vy * 0.65));
        c.tiltY += (targetTiltY - c.tiltY) * 0.14;
        c.tiltX += (targetTiltX - c.tiltX) * 0.14;
      }

      c.el.style.transform =
        `perspective(1100px) translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) ` +
        `rotateZ(${c.angle.toFixed(2)}deg) rotateX(${c.tiltX.toFixed(2)}deg) rotateY(${c.tiltY.toFixed(2)}deg)`;

      if (c.sheenEl) {
        const sx = (c.tiltY * 2.2).toFixed(1);
        const sy = (-c.tiltX * 2.2).toFixed(1);
        c.sheenEl.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
      }

      if (c.foilEl) {
        const hue = Math.round(c.tiltY * 4);
        c.foilEl.style.filter = `hue-rotate(${hue}deg) brightness(${1 + Math.abs(c.tiltY) * 0.015})`;
      }

      const rad = (c.angle * Math.PI) / 180;
      const clipX = c.x + pos.cardW * 0.5 + Math.sin(rad) * 45;
      const clipY = c.y + 8 - Math.cos(rad) * 45;
      const midX = (pos.anchorX + clipX) * 0.5;
      const midY = (pos.anchorY + clipY) * 0.5;

      drawPatternStrap(
        c.canvasEl,
        pos.anchorX,
        pos.anchorY,
        midX,
        midY,
        clipX,
        clipY,
        c.cfg.baseColor,
        c.cfg.edgeColor,
        c.cfg.motifColor,
        c.cfg.accentPiping,
        c.cfg.printLabel
      );
    });

    lanyardRaf = requestAnimationFrame(step);
  }

  const heroSection = document.getElementById("home");
  if (heroSection && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isStageVisible = entries[0].isIntersecting;
        if (isStageVisible && !lanyardRaf && !document.hidden) {
          lanyardRaf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(heroSection);
  }

  lanyardRaf = requestAnimationFrame(step);
}

// Verified Client Ratings (Allowlist + Access Code + Live Roblox Avatar & Verified Badge)
const RATING_API_URL = "https://script.google.com/macros/s/AKfycby6r5uk60HOz7CCVW14OCmJjIFDXRK90ZIId0XY1wjdUOJdwOBnwII6sKwbtfv2zU-Q/exec";
const CLIENT_ACCESS_CODES = ["264"];
const ADMIN_DELETE_CODE = "264-ADMIN"; // Hanya kamu yang tahu kode ini untuk menghapus rating
const ALLOWED_ROBLOX_USERNAMES = []; // Kosongkan untuk cek kode akses saja, atau isi ["username1", "username2"] untuk kunci ke username tertentu
const VERIFIED_REVIEWS = []; // Opsional tambahan ulasan statis

const ROBLOX_VERIFIED_SVG = `<svg class="roblox-verified-icon" viewBox="0 0 24 24" aria-label="Verified on Roblox" title="Verified on Roblox"><rect x="2" y="2" width="20" height="20" rx="5.5" fill="#0066FF"/><path d="M7.8 12.2L10.6 15L16.4 9.2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;

async function fetchRobloxProfile(username) {
  const clean = username.replace(/^@/, "").trim();
  let user = null;

  // Try 1: Official usernames POST endpoint via roproxy (highest rate limit & accurate hasVerifiedBadge)
  try {
    const userRes = await fetch("https://users.roproxy.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernames: [clean], excludeBannedUsers: true })
    });
    if (userRes.ok) {
      const userData = await userRes.json();
      user = userData?.data?.[0] || null;
    }
  } catch (_) {}

  // Try 2: GET search via roproxy
  if (!user) {
    try {
      const searchRes = await fetch(
        `https://users.roproxy.com/v1/users/search?keyword=${encodeURIComponent(clean)}&limit=10`
      );
      if (searchRes.ok) {
        const searchData = await searchRes.json();
        const list = searchData?.data || [];
        user = list.find((u) => u.name.toLowerCase() === clean.toLowerCase()) || null;
      }
    } catch (_) {}
  }

  // Try 3: Backup GET search via corsproxy.io -> users.roblox.com
  if (!user) {
    try {
      const target = `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(clean)}&limit=10`;
      const proxyRes = await fetch(`https://corsproxy.io/?${encodeURIComponent(target)}`);
      if (proxyRes.ok) {
        const proxyData = await proxyRes.json();
        const list = proxyData?.data || [];
        user = list.find((u) => u.name.toLowerCase() === clean.toLowerCase()) || null;
      }
    } catch (_) {}
  }

  // Try 4: Backup via allorigins.win -> users.roblox.com
  if (!user) {
    try {
      const target = `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(clean)}&limit=10`;
      const aoRes = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(target)}`);
      if (aoRes.ok) {
        const aoData = await aoRes.json();
        const list = aoData?.data || [];
        user = list.find((u) => u.name.toLowerCase() === clean.toLowerCase()) || null;
      }
    } catch (_) {}
  }

  if (!user) {
    return {
      userId: null,
      username: clean,
      displayName: clean,
      hasVerifiedBadge: false,
      avatarUrl: ""
    };
  }

  // Always check full user details if hasVerifiedBadge wasn't included
  let verified = Boolean(user.hasVerifiedBadge);
  let displayName = user.displayName || user.name;
  if (user.id && user.hasVerifiedBadge === undefined) {
    try {
      const detailRes = await fetch(`https://users.roproxy.com/v1/users/${user.id}`);
      if (detailRes.ok) {
        const detail = await detailRes.json();
        verified = Boolean(detail.hasVerifiedBadge);
        displayName = detail.displayName || displayName;
      }
    } catch (_) {}
  }

  let avatarUrl = "";
  try {
    const thumbRes = await fetch(
      `https://thumbnails.roproxy.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=false`
    );
    if (thumbRes.ok) {
      const thumbData = await thumbRes.json();
      avatarUrl = thumbData?.data?.[0]?.imageUrl || "";
    }
  } catch (_) {}

  return {
    userId: user.id,
    username: user.name,
    displayName,
    hasVerifiedBadge: verified,
    avatarUrl
  };
}

function initRatings() {
  const grid = document.getElementById("ratingGrid");
  const toggleBtn = document.getElementById("toggleRatingFormBtn");
  const closeBtn = document.getElementById("closeRatingFormBtn");
  const adminTrigger = document.getElementById("ratingAdminTrigger");
  const formWrap = document.getElementById("ratingFormWrap");
  const form = document.getElementById("ratingForm");
  const starPicker = document.getElementById("ratingStarPicker");
  const statusEl = document.getElementById("ratingFormStatus");
  const heroStat = document.getElementById("heroRatingStat");
  const avgBig = document.getElementById("ratingAvgBig");
  const countLabel = document.getElementById("ratingCountLabel");

  let isAdminUnlocked = false;
  let cloudReviews = [];
  let cloudLoaded = false;

  function getHiddenUsers() {
    try {
      const raw = localStorage.getItem("appdod_hidden_reviews");
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function getSavedReviews() {
    const hidden = getHiddenUsers();
    const base = cloudLoaded ? cloudReviews : [];
    let merged = [];
    try {
      const raw = localStorage.getItem("appdod_client_reviews");
      const local = cloudLoaded ? [] : (raw ? JSON.parse(raw) : []);
      merged = [...base, ...VERIFIED_REVIEWS, ...(Array.isArray(local) ? local : [])];
    } catch (_) {
      merged = [...base, ...VERIFIED_REVIEWS];
    }
    const seen = new Set();
    return merged.filter((r) => {
      const key = String(r.username || "").trim().toLowerCase();
      if (!key || hidden.includes(key) || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  async function loadReviewsFromCloud() {
    if (!RATING_API_URL) return;
    try {
      const res = await fetch(RATING_API_URL);
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data)) {
        cloudReviews = data;
        cloudLoaded = true;
        renderReviews();
        refreshMissingProfiles();
      }
    } catch (_) {}
  }

  async function deleteReviewByUsername(username) {
    const lower = username.toLowerCase();
    cloudReviews = cloudReviews.filter((r) => String(r.username || "").toLowerCase() !== lower);
    try {
      const raw = localStorage.getItem("appdod_client_reviews");
      const local = raw ? JSON.parse(raw) : [];
      const filtered = local.filter((r) => r.username.toLowerCase() !== lower);
      localStorage.setItem("appdod_client_reviews", JSON.stringify(filtered));
    } catch (_) {}

    if (RATING_API_URL) {
      try {
        await fetch(RATING_API_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "delete",
            adminCode: ADMIN_DELETE_CODE,
            username
          })
        });
      } catch (_) {}
    }

    if (VERIFIED_REVIEWS.some((r) => r.username.toLowerCase() === lower)) {
      const hidden = getHiddenUsers();
      if (!hidden.includes(lower)) {
        hidden.push(lower);
        localStorage.setItem("appdod_hidden_reviews", JSON.stringify(hidden));
      }
    }
  }

  function updateHeroAvg() {
    const list = getSavedReviews();
    const total = list.length;
    const avg = total
      ? (list.reduce((sum, r) => sum + Number(r.stars || 5), 0) / total).toFixed(1)
      : "5.0";
    if (heroStat) heroStat.textContent = `${avg} ★`;
    if (avgBig) avgBig.textContent = avg;
    if (countLabel) countLabel.textContent = `${total} ULASAN`;
    return { list, total, avg };
  }

  if (!grid) {
    updateHeroAvg();
    return;
  }

  let selectedStars = 5;
  let ratingPage = 0;
  const RATING_PAGE_SIZE = 12;

  function renderReviews() {
    const { list, total } = updateHeroAvg();

    if (!total) {
      grid.classList.remove("is-marquee");
      grid.innerHTML = `<div class="rating-empty">Belum ada ulasan klien yang ditampilkan. Klik <strong>Beri Rating (Klien)</strong> jika Anda memiliki kode akses klien.</div>`;
      return;
    }

    grid.classList.remove("is-marquee");

    const esc = (str) =>
      String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const cardHtml = (r, idx) => {
      const stars = "&#9733;".repeat(Math.max(1, Math.min(5, Number(r.stars || 5))));
      const verified = r.hasVerifiedBadge ? ROBLOX_VERIFIED_SVG : "";
      const initials = (r.displayName || r.username || "?").slice(0, 2).toUpperCase();
      const avatar = r.avatarUrl
        ? `<img class="rating-avatar" src="${r.avatarUrl}" alt="${esc(r.username)}" loading="lazy" />`
        : `<div class="rating-avatar rating-avatar-fallback mono">${esc(initials)}</div>`;
      const profileUrl = r.userId
        ? `https://www.roblox.com/users/${r.userId}/profile`
        : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(r.username)}`;
      const delBtn = isAdminUnlocked
        ? `<button type="button" class="rating-delete-btn" data-del-user="${esc(r.username)}" title="Hapus rating ini" aria-label="Hapus rating ${esc(r.username)}">&times;</button>`
        : "";
      return `
        <article class="rating-card">
          <div class="rating-card-top">
            <div class="rating-user-left">
              ${avatar}
              <div class="rating-user-meta">
                <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="rating-user-row">
                  <span>${esc(r.displayName || r.username)}</span>
                  ${verified}
                </a>
                <span class="rating-handle mono">@${esc(r.username)}</span>
              </div>
            </div>
            <span class="rating-stars" aria-label="${r.stars} dari 5 bintang">${stars}</span>
            ${delBtn}
          </div>
          <p class="rating-comment" data-review-idx="${idx}">${esc(r.comment)}</p>
        </article>
      `;
    };

    const totalPages = Math.max(1, Math.ceil(list.length / RATING_PAGE_SIZE));
    if (ratingPage >= totalPages) ratingPage = totalPages - 1;
    if (ratingPage < 0) ratingPage = 0;

    const pagesHtml = [];
    for (let p = 0; p < totalPages; p++) {
      const slice = list.slice(p * RATING_PAGE_SIZE, (p + 1) * RATING_PAGE_SIZE);
      pagesHtml.push(
        `<div class="rating-page"><div class="rating-track">${slice
          .map((r, offset) => cardHtml(r, p * RATING_PAGE_SIZE + offset))
          .join("")}</div></div>`
      );
    }

    const pagerHtml =
      totalPages > 1
        ? `<div class="rating-pager">
            <button type="button" class="rating-page-btn" id="ratingPrevBtn" aria-label="Ulasan sebelumnya" ${ratingPage === 0 ? "disabled" : ""}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <span class="rating-page-indicator mono" id="ratingPageIndicator">${ratingPage + 1} / ${totalPages}</span>
            <button type="button" class="rating-page-btn" id="ratingNextBtn" aria-label="Ulasan berikutnya" ${ratingPage >= totalPages - 1 ? "disabled" : ""}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>`
        : "";

    grid.innerHTML = `<div class="rating-viewport"><div class="rating-pages-track" id="ratingPagesTrack" style="transform: translateX(-${ratingPage * 100}%);">${pagesHtml.join("")}</div></div>${pagerHtml}`;

    grid.querySelectorAll(".rating-comment").forEach((commentEl) => {
      const idx = Number(commentEl.dataset.reviewIdx);
      const rawText = String((list[idx] && list[idx].comment) || "");
      const lineH = parseFloat(window.getComputedStyle(commentEl).lineHeight) || 20;
      const maxH = lineH * 2 + 2;
      if (commentEl.scrollHeight <= maxH) return;

      let lo = 0;
      let hi = rawText.length;
      let best = "";
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const snippet = rawText.slice(0, mid).trimEnd();
        commentEl.innerHTML = `${esc(snippet)}... <button type="button" class="rating-read-more" data-review-idx="${idx}">Baca selengkapnya</button>`;
        if (commentEl.scrollHeight <= maxH) {
          best = snippet;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }
      commentEl.innerHTML = `${esc(best)}... <button type="button" class="rating-read-more" data-review-idx="${idx}">Baca selengkapnya</button>`;
    });

    if (totalPages > 1) {
      const pagesTrack = document.getElementById("ratingPagesTrack");
      const prevBtn = document.getElementById("ratingPrevBtn");
      const nextBtn = document.getElementById("ratingNextBtn");
      const indicator = document.getElementById("ratingPageIndicator");
      const updatePager = () => {
        if (pagesTrack) pagesTrack.style.transform = `translateX(-${ratingPage * 100}%)`;
        if (indicator) indicator.textContent = `${ratingPage + 1} / ${totalPages}`;
        if (prevBtn) prevBtn.disabled = ratingPage === 0;
        if (nextBtn) nextBtn.disabled = ratingPage >= totalPages - 1;
      };
      prevBtn?.addEventListener("click", () => {
        if (ratingPage > 0) {
          ratingPage--;
          updatePager();
        }
      });
      nextBtn?.addEventListener("click", () => {
        if (ratingPage < totalPages - 1) {
          ratingPage++;
          updatePager();
        }
      });
    }

    const ratingModal = document.getElementById("ratingModal");
    const ratingModalBackdrop = document.getElementById("ratingModalBackdrop");
    const ratingModalClose = document.getElementById("ratingModalClose");
    const ratingModalUser = document.getElementById("ratingModalUser");
    const ratingModalStars = document.getElementById("ratingModalStars");
    const ratingModalComment = document.getElementById("ratingModalComment");
    const ratingModalProfile = document.getElementById("ratingModalProfile");

    function closeRatingModal() {
      if (!ratingModal) return;
      ratingModal.classList.remove("open");
      ratingModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function openRatingModal(r) {
      if (!ratingModal || !r) return;
      const stars = "&#9733;".repeat(Math.max(1, Math.min(5, Number(r.stars || 5))));
      const verified = r.hasVerifiedBadge ? ROBLOX_VERIFIED_SVG : "";
      const initials = (r.displayName || r.username || "?").slice(0, 2).toUpperCase();
      const avatar = r.avatarUrl
        ? `<img class="rating-avatar" src="${r.avatarUrl}" alt="${r.username}" />`
        : `<div class="rating-avatar rating-avatar-fallback mono">${initials}</div>`;
      const profileUrl = r.userId
        ? `https://www.roblox.com/users/${r.userId}/profile`
        : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(r.username)}`;

      if (ratingModalUser) {
        ratingModalUser.innerHTML = `
          ${avatar}
          <div class="rating-user-meta">
            <span class="rating-user-row"><span>${r.displayName || r.username}</span>${verified}</span>
            <span class="rating-handle mono">@${r.username}</span>
          </div>
        `;
      }
      if (ratingModalStars) ratingModalStars.innerHTML = stars;
      if (ratingModalComment) ratingModalComment.textContent = r.comment || "";
      if (ratingModalProfile) ratingModalProfile.href = profileUrl;

      ratingModal.classList.add("open");
      ratingModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    if (ratingModal && !ratingModal.dataset.bound) {
      ratingModal.dataset.bound = "1";
      ratingModalBackdrop?.addEventListener("click", closeRatingModal);
      ratingModalClose?.addEventListener("click", closeRatingModal);
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && ratingModal.classList.contains("open")) {
          closeRatingModal();
        }
      });
    }

    grid.querySelectorAll(".rating-read-more").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = list[Number(btn.dataset.reviewIdx)];
        if (item) openRatingModal(item);
      });
    });

    if (isAdminUnlocked) {
      grid.querySelectorAll(".rating-delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetUser = btn.dataset.delUser;
          if (targetUser) {
            deleteReviewByUsername(targetUser);
            renderReviews();
          }
        });
      });
    }
  }

  function toggleAdminMode() {
    if (isAdminUnlocked) {
      isAdminUnlocked = false;
      renderReviews();
      return;
    }
    const pass = window.prompt("Masukkan Kode Admin untuk menghapus rating:");
    if (pass === ADMIN_DELETE_CODE) {
      isAdminUnlocked = true;
      renderReviews();
    } else if (pass !== null) {
      window.alert("Kode Admin salah.");
    }
  }

  // Hidden trigger 1: Ctrl + Shift + A
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
      e.preventDefault();
      toggleAdminMode();
    }
  });

  // Hidden trigger 2: Tap/click "// 04 — RATING" 5 times
  if (adminTrigger) {
    let taps = 0;
    let tapTimer = null;
    adminTrigger.addEventListener("click", () => {
      taps += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => {
        taps = 0;
      }, 1500);
      if (taps >= 5) {
        taps = 0;
        toggleAdminMode();
      }
    });
  }

  if (toggleBtn && formWrap) {
    toggleBtn.addEventListener("click", () => {
      formWrap.hidden = !formWrap.hidden;
    });
  }

  if (closeBtn && formWrap) {
    closeBtn.addEventListener("click", () => {
      formWrap.hidden = true;
    });
  }

  if (starPicker) {
    const btns = starPicker.querySelectorAll(".star-pick");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedStars = Number(btn.dataset.star);
        btns.forEach((b) => {
          b.classList.toggle("active", Number(b.dataset.star) <= selectedStars);
        });
      });
    });
  }

  const commentInput = document.getElementById("ratingCommentInput");
  const charCountEl = document.getElementById("ratingCharCount");
  const submitBtn = document.getElementById("ratingSubmitBtn");
  let isSubmittingRating = false;
  if (commentInput && charCountEl) {
    commentInput.addEventListener("input", () => {
      charCountEl.textContent = `${commentInput.value.length}/250`;
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (isSubmittingRating) return;
      const username = document.getElementById("ratingUsernameInput")?.value.trim() || "";
      const code = document.getElementById("ratingAccessCodeInput")?.value.trim() || "";
      const comment = document.getElementById("ratingCommentInput")?.value.trim() || "";

      if (!username || !code || !comment) {
        statusEl.className = "rating-form-status is-error";
        statusEl.textContent = "Lengkapi semua kolom terlebih dahulu.";
        return;
      }

      if (comment.length > 250) {
        statusEl.className = "rating-form-status is-error";
        statusEl.textContent = "Ulasan maksimal 250 huruf.";
        return;
      }

      if (!CLIENT_ACCESS_CODES.includes(code)) {
        statusEl.className = "rating-form-status is-error";
        statusEl.textContent = "Kode akses tidak valid. Hanya klien terdaftar yang dapat memberi rating.";
        return;
      }

      const cleanLower = username.replace(/^@/, "").toLowerCase();
      if (
        ALLOWED_ROBLOX_USERNAMES.length > 0 &&
        !ALLOWED_ROBLOX_USERNAMES.map((u) => u.toLowerCase()).includes(cleanLower)
      ) {
        statusEl.className = "rating-form-status is-error";
        statusEl.textContent = "Username Roblox ini tidak ada di daftar klien yang diizinkan.";
        return;
      }

      const existing = getSavedReviews();
      if (existing.some((r) => r.username.toLowerCase() === cleanLower)) {
        statusEl.className = "rating-form-status is-error";
        statusEl.textContent = "Username Roblox ini sudah pernah mengirim rating.";
        return;
      }

      isSubmittingRating = true;
      if (submitBtn) submitBtn.disabled = true;
      statusEl.className = "rating-form-status";
      statusEl.textContent = "Memverifikasi akun Roblox...";

      try {
        const profile = await fetchRobloxProfile(username);
        const newReview = {
          ...profile,
          stars: selectedStars,
          comment
        };

        if (RATING_API_URL) {
          statusEl.textContent = "Menyimpan rating ke database...";
          const payload = JSON.stringify({ ...newReview, code });
          let savedOk = false;
          try {
            const saveRes = await fetch(RATING_API_URL, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: payload
            });
            if (saveRes.ok) {
              const saveJson = await saveRes.json();
              if (saveJson && saveJson.ok === false) {
                throw new Error(saveJson.error || "Gagal menyimpan rating.");
              }
              savedOk = true;
            }
          } catch (postErr) {
            // If error is a real validation error from Apps Script, rethrow it
            if (postErr && postErr.message && !/fetch|network|cors/i.test(postErr.message)) {
              throw postErr;
            }
            // Fallback with no-cors for Brave / Apps Script 302 redirect
            await fetch(RATING_API_URL, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: payload
            });
            savedOk = true;
          }
          if (savedOk) {
            cloudReviews.unshift(newReview);
            cloudLoaded = true;
          }
        } else {
          const raw = localStorage.getItem("appdod_client_reviews");
          const local = raw ? JSON.parse(raw) : [];
          local.unshift(newReview);
          localStorage.setItem("appdod_client_reviews", JSON.stringify(local));
        }

        form.reset();
        if (charCountEl) charCountEl.textContent = "0/250";
        statusEl.className = "rating-form-status is-success";
        statusEl.textContent = "Rating berhasil diverifikasi & tersimpan!";
        renderReviews();
      } catch (err) {
        statusEl.className = "rating-form-status is-error";
        statusEl.textContent = err.message || "Gagal memverifikasi username Roblox.";
      } finally {
        isSubmittingRating = false;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  async function refreshMissingProfiles() {
    try {
      const list = cloudLoaded ? cloudReviews : (() => {
        const raw = localStorage.getItem("appdod_client_reviews");
        return raw ? JSON.parse(raw) : [];
      })();
      if (!Array.isArray(list) || !list.length) return;

      let cache = {};
      try {
        cache = JSON.parse(localStorage.getItem("appdod_roblox_cache") || "{}");
      } catch (_) {}

      let changed = false;
      const toSync = [];
      for (let i = 0; i < list.length; i++) {
        const key = String(list[i].username || "").toLowerCase();
        const needsCloudFix = !list[i].userId || !list[i].avatarUrl;
        if (cache[key] && cache[key].userId && needsCloudFix) {
          list[i] = { ...list[i], ...cache[key] };
          toSync.push(list[i]);
          changed = true;
          continue;
        }
        if (needsCloudFix || list[i].displayName === list[i].username) {
          const fresh = await fetchRobloxProfile(list[i].username);
          if (fresh.userId) {
            list[i] = { ...list[i], ...fresh };
            cache[key] = fresh;
            if (needsCloudFix) toSync.push(list[i]);
            changed = true;
          }
          await new Promise((res) => setTimeout(res, 280));
        }
      }
      if (changed) {
        try {
          localStorage.setItem("appdod_roblox_cache", JSON.stringify(cache));
        } catch (_) {}
        if (!cloudLoaded) {
          localStorage.setItem("appdod_client_reviews", JSON.stringify(list));
        }
        renderReviews();
      }
      if (cloudLoaded && RATING_API_URL && toSync.length) {
        for (let j = 0; j < toSync.length; j++) {
          const item = toSync[j];
          try {
            await fetch(RATING_API_URL, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({
                action: "enrich",
                code: CLIENT_ACCESS_CODES[0],
                userId: item.userId,
                username: item.username,
                displayName: item.displayName,
                hasVerifiedBadge: Boolean(item.hasVerifiedBadge),
                avatarUrl: item.avatarUrl || ""
              })
            });
          } catch (_) {}
        }
      }
    } catch (_) {}
  }

  renderReviews();
  loadReviewsFromCloud();
}

// Half-Polygon 3D Mesh / Low-Poly Shard Shatter Effect for "dod" in "Appdod"
function initLegoAppdod() {
  const wrap = document.getElementById("legoDodWrap");
  const measure = document.getElementById("legoDodMeasure");
  const canvas = document.getElementById("legoDodCanvas");
  if (!wrap || !measure || !canvas) return;

  let shards = [];
  let padX = 1;
  let padY = 30;
  let extraRight = 60;
  let unit = 6;
  let mouseX = -9999;
  let mouseY = -9999;
  let rafId = null;

  function buildBricks() {
    const style = window.getComputedStyle(measure);
    const fontSize = parseFloat(style.fontSize) || 64;
    const fontFamily = style.fontFamily || "Outfit, sans-serif";
    const fontWeight = style.fontWeight || "800";

    const w = Math.ceil(measure.offsetWidth);
    const h = Math.ceil(measure.offsetHeight);
    if (!w || !h) return;

    unit = Math.max(5, Math.round(fontSize * 0.085));
    padX = 1;
    padY = 30;
    extraRight = Math.round(fontSize * 0.85);

    const cw = w + padX + extraRight;
    const ch = h + padY * 2;
    canvas.width = cw;
    canvas.height = ch;
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;

    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const octx = off.getContext("2d");
    octx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    octx.textBaseline = "alphabetic";
    octx.fillStyle = "#ffffff";
    const baselineY = Math.round(h * 0.8);
    octx.fillText("dod", 0, baselineY);

    const imgData = octx.getImageData(0, 0, w, h).data;
    shards = [];

    const cols = Math.ceil(w / unit);
    const rows = Math.ceil(h / unit);
    const facets = [
      { fill: "#22d3ee", wire: "rgba(165, 243, 252, 0.55)" },
      { fill: "#06b6d4", wire: "rgba(103, 232, 249, 0.5)" },
      { fill: "#0891b2", wire: "rgba(103, 232, 249, 0.45)" },
      { fill: "#38bdf8", wire: "rgba(224, 242, 254, 0.55)" }
    ];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const gx = c * unit;
        const gy = r * unit;
        const cx = Math.min(w - 1, gx + Math.floor(unit * 0.5));
        const cy = Math.min(h - 1, gy + Math.floor(unit * 0.5));
        if (imgData[(cy * w + cx) * 4 + 3] < 105) continue;

        const progress = gx / Math.max(1, w);
        const seedBase = Math.sin(c * 17.13 + r * 43.29) * 43758.5453;
        const rBase = seedBase - Math.floor(seedBase);

        // Split each cell into 2 crisp diagonal triangles (3D low-poly mesh facets)
        for (let tri = 0; tri < 2; tri++) {
          const seed = Math.sin((c * 2 + tri) * 23.7 + r * 59.3) * 43758.5453;
          const rand1 = seed - Math.floor(seed);
          const rand2 = (Math.sin((c + tri) * 37.9 + r * 11.7) * 43758.5453) % 1;

          const isOuter = progress > 0.55;
          const facet = facets[(tri + Math.floor(rBase * 4)) % facets.length];

          shards.push({
            tri,
            bx: padX + gx,
            by: padY + gy,
            x: padX + gx,
            y: padY + gy,
            vx: 0,
            vy: 0,
            rot: 0,
            hoverRot: (rand1 - 0.5) * 1.4,
            isWireOnly: isOuter && rand1 > 0.78,
            facet
          });
        }
      }
    }
  }

  function drawFrame() {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const s = unit;
    let needsMoreFrames = false;

    for (let i = 0; i < shards.length; i++) {
      const sh = shards[i];
      let targetX = sh.bx;
      let targetY = sh.by;
      let targetRot = 0;

      // Shatter & scatter ONLY when cursor approaches/hovers the word
      if (mouseX > -900) {
        const dx = sh.bx - mouseX;
        const dy = sh.by - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 76 && dist > 0.1) {
          const factor = (76 - dist) / 76;
          const push = factor * 28;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
          targetRot = sh.hoverRot * factor;
        }
      }

      sh.vx = (sh.vx + (targetX - sh.x) * 0.15) * 0.78;
      sh.vy = (sh.vy + (targetY - sh.y) * 0.15) * 0.78;
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.rot += (targetRot - sh.rot) * 0.16;

      if (
        Math.abs(sh.vx) > 0.04 ||
        Math.abs(sh.vy) > 0.04 ||
        Math.abs(targetX - sh.x) > 0.08 ||
        Math.abs(targetY - sh.y) > 0.08 ||
        Math.abs(targetRot - sh.rot) > 0.005
      ) {
        needsMoreFrames = true;
      }

      ctx.save();
      ctx.translate(sh.x + s * 0.5, sh.y + s * 0.5);
      ctx.rotate(sh.rot);
      const h = s * 0.5;

      ctx.beginPath();
      if (sh.tri === 0) {
        ctx.moveTo(-h, -h);
        ctx.lineTo(h, -h);
        ctx.lineTo(-h, h);
      } else {
        ctx.moveTo(h, -h);
        ctx.lineTo(h, h);
        ctx.lineTo(-h, h);
      }
      ctx.closePath();

      if (Math.abs(sh.rot) > 0.08 && sh.isWireOnly) {
        ctx.strokeStyle = sh.facet.wire;
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = "#22d3ee";
        ctx.fill();
        if (Math.abs(sh.x - sh.bx) > 0.6 || Math.abs(sh.y - sh.by) > 0.6) {
          ctx.strokeStyle = sh.facet.wire;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    if (needsMoreFrames || mouseX > -900) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = null;
    }
  }

  function wakeShards() {
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  const hero = document.getElementById("home");
  if (hero) {
    hero.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      if (mx >= -80 && mx <= canvas.width + 80 && my >= -80 && my <= canvas.height + 80) {
        mouseX = mx;
        mouseY = my;
        wakeShards();
      } else if (mouseX > -900) {
        mouseX = -9999;
        mouseY = -9999;
        wakeShards();
      }
    });
    hero.addEventListener("mouseleave", () => {
      if (mouseX > -900) {
        mouseX = -9999;
        mouseY = -9999;
        wakeShards();
      }
    });
  }

  window.addEventListener("resize", () => {
    buildBricks();
    wakeShards();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      buildBricks();
      drawFrame();
    });
  } else {
    buildBricks();
    drawFrame();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initMobileNav();
  initHeroGrid();
  initLegoAppdod();
  initLanyardCards();
  initLanguageToggle();
  initTypewriter();
  initProjectsMesh();
  initFilterBar();
  initLightbox();
  initGamesSlider();
  initSoundFX();
  initInteractive3D();
  initSupportLogoFloat();
  initRatings();
  initAnimations();
});
