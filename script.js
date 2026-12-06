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
    navProjectsMobile: "Projects (16)",
    navSocmed: "Sosial Media",
    navOrder: "Order Now",
    heroGreeting: "Halo, Saya",
    heroBtnProjects: "Lihat 16 Proyek",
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
    connectTag: "// 04 — COLLABORATE &amp; ORDER",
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
    navProjectsMobile: "Projects (16)",
    navSocmed: "Social Media",
    navOrder: "Order Now",
    heroGreeting: "Hi, I'm",
    heroBtnProjects: "Explore 16 Builds",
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
    connectTag: "// 04 — COLLABORATE &amp; ORDER",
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
  return encodeURI(path);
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

// Hero 3D Perspective Grid + Infinite Leftward Marquee + Mouse Parallax
function initHeroGrid() {
  const grid = document.getElementById("heroGrid");
  if (!grid) return;

  const allCovers = PROJECTS.map((p) => p.images[0]);
  const rows = [
    { items: allCovers.slice(0, 5), speedClass: "" },
    { items: allCovers.slice(5, 10), speedClass: "slow" },
    { items: allCovers.slice(10, 15), speedClass: "fast" }
  ];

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
                  <img src="${safeSrc(img)}" alt="Preview ${i + 1}" loading="eager" />
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  const hero = document.getElementById("home");
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    grid.style.transform = `rotateX(${22 - y * 6}deg) rotateZ(${-6 + x * 4}deg) scale(1.16)`;
  });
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

// Animated Diagonal Web / Mesh Background on Projects Section
function initProjectsMesh() {
  const canvas = document.getElementById("projectsMeshBg");
  const section = document.getElementById("projects");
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

  function draw() {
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

    requestAnimationFrame(draw);
  }

  draw();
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

// Realistic Fractal Lightning Arcs Around Partner Logos on Hover
function initSupportLightning() {
  const wrap = document.getElementById("supportBannerWrap");
  const canvas = document.getElementById("supportLightningCanvas");
  if (!wrap || !canvas) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let hovering = false;
  let mouseX = 0;
  let mouseY = 0;
  let bolts = [];
  let rafId = null;
  let lastSpawn = 0;

  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w;
    canvas.height = h;
  }

  function buildSegments(x1, y1, x2, y2, displace, depth, out) {
    if (depth === 0) {
      out.push({ x1, y1, x2, y2 });
      return;
    }
    const mx = (x1 + x2) * 0.5 + (Math.random() - 0.5) * displace;
    const my = (y1 + y2) * 0.5 + (Math.random() - 0.5) * displace;
    buildSegments(x1, y1, mx, my, displace * 0.54, depth - 1, out);
    buildSegments(mx, my, x2, y2, displace * 0.54, depth - 1, out);

    // Natural secondary fork branch
    if (depth >= 2 && Math.random() < 0.24) {
      const angle = Math.atan2(y2 - y1, x2 - x1) + (Math.random() - 0.5) * 1.1;
      const len = Math.hypot(x2 - x1, y2 - y1) * (0.45 + Math.random() * 0.4);
      const bx = mx + Math.cos(angle) * len;
      const by = my + Math.sin(angle) * len;
      buildSegments(mx, my, bx, by, displace * 0.4, depth - 2, out);
    }
  }

  function spawnBolt() {
    if (!w || !h) return;
    const padX = 60;
    const padY = 44;
    const startX = mouseX + (Math.random() - 0.5) * 34;
    const startY = mouseY + (Math.random() - 0.5) * 24;

    const angle = Math.random() * Math.PI * 2;
    const reach = 75 + Math.random() * 140;
    const endX = Math.max(padX * 0.3, Math.min(w - padX * 0.3, startX + Math.cos(angle) * reach));
    const endY = Math.max(padY * 0.3, Math.min(h - padY * 0.3, startY + Math.sin(angle) * reach * 0.65));

    const segs = [];
    buildSegments(startX, startY, endX, endY, 34, 4, segs);

    bolts.push({
      segs,
      life: 1,
      decay: 0.075 + Math.random() * 0.055
    });

    wrap.classList.add("has-flash");
    setTimeout(() => {
      if (!bolts.length) wrap.classList.remove("has-flash");
    }, 90);
  }

  function render(now) {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    if (hovering && now - lastSpawn > 85 + Math.random() * 90) {
      lastSpawn = now;
      spawnBolt();
      if (Math.random() < 0.4) spawnBolt();
    }

    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      const a = b.life;

      // Pass 1: Wide plasma glow
      ctx.beginPath();
      for (const s of b.segs) {
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
      }
      ctx.strokeStyle = `rgba(34, 211, 238, ${(a * 0.22).toFixed(3)})`;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.stroke();

      // Pass 2: Electric cyan arc
      ctx.strokeStyle = `rgba(125, 243, 255, ${(a * 0.65).toFixed(3)})`;
      ctx.lineWidth = 2.1;
      ctx.stroke();

      // Pass 3: Razor-thin white core
      ctx.strokeStyle = `rgba(255, 255, 255, ${(a * 0.95).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      b.life -= b.decay;
      if (b.life <= 0) bolts.splice(i, 1);
    }

    ctx.globalCompositeOperation = "source-over";

    if (hovering || bolts.length > 0) {
      rafId = requestAnimationFrame(render);
    } else {
      wrap.classList.remove("has-flash");
      rafId = null;
    }
  }

  wrap.addEventListener("mouseenter", (e) => {
    resize();
    hovering = true;
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    spawnBolt();
    if (!rafId) rafId = requestAnimationFrame(render);
  });

  wrap.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  wrap.addEventListener("mouseleave", () => {
    hovering = false;
  });

  window.addEventListener("resize", resize);
}

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initMobileNav();
  initHeroGrid();
  initLanguageToggle();
  initTypewriter();
  initProjectsMesh();
  initFilterBar();
  initLightbox();
  initGamesSlider();
  initSoundFX();
  initInteractive3D();
  initSupportLightning();
  initAnimations();
});
