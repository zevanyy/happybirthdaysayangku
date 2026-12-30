/* =======================================================
   KONFIGURASI MUDAH (Ubah sesuai kebutuhan Anda di sini)
======================================================== */
const CONFIG = {
  name: "Gulaaa",                           // Nama panggilan kekasih
  pinname : "Gulaaa",                        // Nama panggilan kekasih (untuk surat & ucapan)
  afterCakeName: "gulaaa-ku",                  // Nama panggilan kekasih (untuk ucapan setelah kue)
  targetDate: "2026-12-31T00:00:00+08:00",      // Tanggal & jam ulang tahun
  pin: "311209",                          // Kode rahasia 6 angka
  letterDate: "31 Desember",              // Tanggal & bulan di dalam surat
  letterBody: `Selamat ulang tahun buat seseorang yang paling semut sayang di dunia ini dan yang selalu membawa warna hangat di setiap hari.\n\nSemut sangat bersyukur karna kehadirannya gula, kasih sayang gula, kebaikan gula, kesabarannya gula, dan cara gula memperlakukan semut selama ini.\n\nTerima kasih sudah hadir dengan segala kebaikan, senyum yang menenangkan, dan cerita-cerita kecil yang selalu membuat segalanya terasa lebih ringan.\n\nGula pantas buat dapetin semua hal baik di dunia ini bahkan lebih dari itu, if you feels heavy i'm here who can make a little joy and tranquillity for you dear.`,
  bouquetMessages: [
    "Terima kasih sudah membuat semut merasa di sayang.",
    "Tetap semangat yaw sayang buat ngelewatin segala tantangan di tahun ini.",
    "Tetap menjadi sosok yang hangat dan tulus seperti gula yang semut kenal.",
    "Semoga banyak hal indah yang kamu dapatkan di tahun ini.",
    "Kalo gula merasa sedih, cape atau apapun itu yang ngebikin gula tidak nyaman, cerita sama semut ya, semut disini buat gula."
  ],
  photos: [
    { src: "./foto1.jpg", caption: "Pap pertama yang akan selalu semut inget." },
    { src: "./foto2.jpg", caption: "Momen berdua pertama yang tak terlupakan." },
    { src: "./foto3.jpg", caption: "Hari kelulusan yang indah itu." },
    { src: "./foto4.jpg", caption: "Semoga kita masih bisa kumpulin foto-foto indah." }
  ],
  videoSrc: "./video.mp4", // Ganti dengan link/path video Anda
  wishes: [
    "Semoga setiap langkah gula selalu dimudahkan dan setiap mimpi gula pelan pelan akan tercapai.",
    "Semoga gula selalu diberikan kesehatan sama yang maha kuasa, dimurahkan rezekinya dan selalu bahagia.",
    "Semoga hari-hari gula selalu penuh dengan kebahagiaan dan kehangatan.",
    "Semoga gula selalu diberikan kekuatan untuk menghadapi setiap tantangan di tahun ini.",
    "Semoga tahun ini menjadi tahun yang bener bener baik buat gulaku ini."
  ]
};

/* =======================================================
   TERAPKAN KONFIGURASI KE HALAMAN
======================================================== */
document.getElementById("pin-title").textContent = `Untuk ${CONFIG.name}, Cintaku`;
document.getElementById("hero-name").textContent = CONFIG.name;
document.getElementById("after-cake-text").textContent = `Happy birthday ${CONFIG.afterCakeName} yang paling istimewa`;
document.getElementById("letter-date").textContent = CONFIG.letterDate;
document.getElementById("letter-heading").textContent = `${CONFIG.name}-ku tersayang 🌸`;
document.getElementById("letter-body").textContent = CONFIG.letterBody;
document.getElementById("memory-video-src").src = CONFIG.videoSrc;
document.getElementById("memory-video").load();

// Render 4 Foto Memories
const gridEl = document.getElementById("memories-grid");
CONFIG.photos.forEach((p, idx) => {
  const card = document.createElement("div");
  card.className = "photo-card";
  card.innerHTML = `<img src="${p.src}" alt="Kenangan ${idx + 1}" />`;
  card.addEventListener("click", () => {
    document.getElementById("lightbox-img").src = p.src;
    document.getElementById("lightbox-caption").textContent = p.caption;
    document.getElementById("lightbox").classList.remove("hidden");
  });
  gridEl.appendChild(card);
});

document.getElementById("lightbox-close").addEventListener("click", () => {
  document.getElementById("lightbox").classList.add("hidden");
});
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") e.target.classList.add("hidden");
});

/* =======================================================
   PARTIKEL CANVAS GLOBAL
======================================================== */
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function spawnParticles(x, y, count = 24, colors = ["#c97b84", "#e6c98a", "#f7d6da", "#ffffff", "#a85b64"]) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: 0.014 + Math.random() * 0.015
    });
  }
}

function spawnEdgeCelebration() {
  const h = window.innerHeight;
  const w = window.innerWidth;
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      spawnParticles(20, Math.random() * h * 0.7 + 100, 22);
      spawnParticles(w - 20, Math.random() * h * 0.7 + 100, 22);
    }, i * 180);
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.alpha > 0);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08;
    p.alpha -= p.decay;
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* =======================================================
   BAGIAN 1: LOGIKA COUNTDOWN
======================================================== */
const secCountdown = document.getElementById("section-countdown");
const secPin = document.getElementById("section-pin");
const secGift = document.getElementById("section-gift");
const mainContent = document.getElementById("main-content");

const btnToPin = document.getElementById("btn-to-pin");

function isUnlocked() {
  const target = new Date(CONFIG.targetDate).getTime();
  return Date.now() >= target;
}

function updateCountdown() {
  const target = new Date(CONFIG.targetDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    document.getElementById("cd-days").textContent = "00";
    document.getElementById("cd-hours").textContent = "00";
    document.getElementById("cd-minutes").textContent = "00";
    document.getElementById("cd-seconds").textContent = "00";
    document.getElementById("cd-note").textContent =
      "Waktunya sudah tiba! Silakan lanjut untuk membuka kejutan.";

    if (btnToPin) {
      btnToPin.disabled = false;
    }
    return;
  }

  if (btnToPin) {
    btnToPin.disabled = true;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-seconds").textContent = String(s).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

if (btnToPin) {
  btnToPin.addEventListener("click", () => {
    if (!isUnlocked()) {
      document.getElementById("cd-note").textContent =
        "Belum waktunya dibuka. Tunggu sampai 31 Desember 2026 jam 00:00.";
      return;
    }

    secCountdown.classList.add("hidden");
    secPin.classList.remove("hidden");
  });
}

/* =========================================
   BAGIAN 2: LOGIKA PIN 6 ANGKA
   ========================================= */



/* =======================================================
   BAGIAN 2: LOGIKA PIN 6 ANGKA
======================================================== */
let currentPin = "";
const dots = document.querySelectorAll(".pin-dot");
const dotsWrap = document.getElementById("pin-dots");
const pinError = document.getElementById("pin-error");

function renderDots() {
  dots.forEach((d, i) => d.classList.toggle("filled", i < currentPin.length));
}

document.querySelectorAll(".key-btn[data-num]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentPin.length >= 6) return;
    currentPin += btn.dataset.num;
    pinError.textContent = "";
    renderDots();

    if (currentPin.length === 6) {
      if (currentPin === CONFIG.pin) {
        setTimeout(() => {
          secPin.classList.add("hidden");
          secGift.classList.remove("hidden");
        }, 300);
      } else {
        pinError.textContent = "Kode belum tepat, coba lagi ya.";
        dotsWrap.classList.add("shake");
        setTimeout(() => {
          dotsWrap.classList.remove("shake");
          currentPin = "";
          renderDots();
        }, 500);
      }
    }
  });
});

document.getElementById("pin-clear").addEventListener("click", () => {
  currentPin = "";
  pinError.textContent = "";
  renderDots();
});

document.getElementById("pin-del").addEventListener("click", () => {
  currentPin = currentPin.slice(0, -1);
  renderDots();
});

/* =======================================================
   BAGIAN 3: KOTAK KADO + LEDAKAN BUNGA & HATI
======================================================== */
const giftBox = document.getElementById("gift-box");
const bloomOverlay = document.getElementById("bloom-overlay");
let giftOpened = false;

giftBox.addEventListener("click", () => {
  if (giftOpened) return;
  giftOpened = true;
  giftBox.classList.add("shaking");

  setTimeout(() => {
    giftBox.classList.remove("shaking");
    giftBox.classList.add("open");
    triggerFlowerHeartBloom();

    setTimeout(() => {
      secGift.classList.add("hidden");
      mainContent.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 2300);
  }, 1000);
});

function triggerFlowerHeartBloom() {
  const emojis = ["🌸", "🌷", "🌹", "🌺", "💖", "💗", "💕", "🌼"];
  bloomOverlay.innerHTML = "";
  bloomOverlay.classList.add("active");

  const total = 70;
  for (let i = 0; i < total; i++) {
    const el = document.createElement("span");
    el.className = "bloom-item";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = "50%";
    el.style.top = "50%";
    const tx = (Math.random() - 0.5) * window.innerWidth * 1.15;
    const ty = (Math.random() - 0.5) * window.innerHeight * 1.15;
    const sc = 1.2 + Math.random() * 2.2;
    const rot = (Math.random() - 0.5) * 180;
    el.style.setProperty("--tx", `${tx}px`);
    el.style.setProperty("--ty", `${ty}px`);
    el.style.setProperty("--sc", sc);
    el.style.setProperty("--rot", `${rot}deg`);
    el.style.animationDelay = `${Math.random() * 0.25}s`;
    bloomOverlay.appendChild(el);
  }

  setTimeout(() => {
    bloomOverlay.classList.remove("active");
  }, 3600);
}

/* =======================================================
   BAGIAN 4: LILIN KUE ULANG TAHUN
======================================================== */
const flames = document.querySelectorAll(".flame");
const cakeHint = document.getElementById("cake-hint");
let blownCount = 0;

flames.forEach(flame => {
  flame.addEventListener("click", () => {
    if (flame.classList.contains("blown")) return;
    flame.classList.add("blown");
    blownCount++;

    const rect = flame.getBoundingClientRect();
    spawnParticles(rect.left + rect.width / 2, rect.top, 26);

    if (blownCount === flames.length) {
      cakeHint.textContent = "Semua lilin sudah ditiup! Semoga harapanmu terkabul ✨";
      spawnEdgeCelebration();
    }
  });
});

/* =======================================================
   DIGITAL BOUQUET (5 Bunga)
======================================================== */
const bouquetMsg = document.getElementById("bouquet-msg");
document.querySelectorAll(".bouquet-flower").forEach(btn => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.idx);
    const rect = btn.getBoundingClientRect();
    spawnParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    bouquetMsg.textContent = `"${CONFIG.bouquetMessages[idx]}"`;
  });
});

/* =======================================================
   TOPLES BIRTHDAY WISHES (5 Macam)
======================================================== */
const wishJar = document.getElementById("wish-jar");
const btnShakeJar = document.getElementById("btn-shake-jar");
const wishDisplay = document.getElementById("wish-display");
let lastWishIdx = -1;

function shakeJarAndPickWish() {
  wishJar.classList.remove("shaking");
  void wishJar.offsetWidth;
  wishJar.classList.add("shaking");

  const rect = wishJar.getBoundingClientRect();
  spawnParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 28, ["#c9a461", "#f7d6da", "#c97b84", "#ffffff"]);

  let idx;
  do {
    idx = Math.floor(Math.random() * CONFIG.wishes.length);
  } while (idx === lastWishIdx && CONFIG.wishes.length > 1);
  lastWishIdx = idx;

  setTimeout(() => {
    wishDisplay.textContent = `"${CONFIG.wishes[idx]}"`;
  }, 320);
}

wishJar.addEventListener("click", shakeJarAndPickWish);
btnShakeJar.addEventListener("click", shakeJarAndPickWish);