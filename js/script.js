const motorcycles = [
  {
    id: 1,
    heroTitle: 'YAMAHA R15 V3',
    displayName: 'Yamaha R15 V3',
    category: 'Sport',
    categoryLabel: 'MOTOR SPORT',
    price: 'Rp 21.800.000',
    year: '2020',
    odometer: '15.000 km',
    engine: '155 cc',
    transmission: 'Manual',
    status: 'Tersedia',
    image: 'assets/r15.png',
    description:
      'Motor sport 155 cc VVA dengan suspensi upside-down dan slipper clutch. Hubungi admin untuk mengecek kondisi unit, kelengkapan dokumen, dan jadwal kunjungan ke showroom.'
  },
  {
    id: 2,
    heroTitle: 'YAMAHA NMAX 155 ABS',
    displayName: 'Yamaha NMAX 155 ABS',
    category: 'Matik',
    categoryLabel: 'MOTOR MATIK',
    price: 'Rp 24.500.000',
    year: '2021',
    odometer: '12.400 km',
    engine: '155 cc',
    transmission: 'Otomatis',
    status: 'Tersedia',
    image: 'assets/nmax.png',
    description:
      'Motor matik 155 cc dengan ABS. Hubungi admin untuk mengecek kondisi unit, kelengkapan dokumen, dan jadwal kunjungan ke showroom.'
  },
  {
    id: 3,
    heroTitle: 'KAWASAKI NINJA 250 FI',
    displayName: 'Kawasaki Ninja 250 FI',
    category: 'Sport',
    categoryLabel: 'MOTOR SPORT',
    price: 'Rp 32.500.000',
    year: '2019',
    odometer: '22.000 km',
    engine: '250 cc',
    transmission: 'Manual',
    status: 'Tersedia',
    image: 'assets/ninja.png',
    description:
      'Motor sport 250 cc 2-silinder injeksi dengan posisi berkendara nyaman. Hubungi admin untuk mengecek kondisi unit, kelengkapan dokumen, dan jadwal kunjungan ke showroom.'
  }
];

let currentSlide = 0;
let activeFilter = 'Semua unit';

// === 1. LOGIKA MODAL MASUK / DAFTAR ===
function attachModalEvents() {
  const authModal = document.getElementById('auth-modal');
  const closeModalBtn = document.getElementById('close-auth-modal');
  if (!authModal) return;

  document.querySelectorAll('.open-auth-modal').forEach((btn) => {
    btn.onclick = () => authModal.classList.remove('hidden');
  });

  if (closeModalBtn) {
    closeModalBtn.onclick = () => authModal.classList.add('hidden');
  }

  authModal.onclick = (e) => {
    if (e.target === authModal) authModal.classList.add('hidden');
  };
}

// === 2. LOGIKA HERO CAROUSEL & KATALOG (index.html) ===
function updateHero() {
  const mainImg = document.getElementById('main-img');
  if (!mainImg) return;

  const total = motorcycles.length;
  const current = motorcycles[currentSlide];
  const prevMotor = motorcycles[(currentSlide - 1 + total) % total];
  const nextMotor = motorcycles[(currentSlide + 1) % total];

  document.getElementById('hero-title').textContent = current.heroTitle;
  mainImg.src = current.image;
  mainImg.alt = current.displayName;

  const prevImg = document.getElementById('prev-img');
  const nextImg = document.getElementById('next-img');
  if (prevImg) prevImg.src = prevMotor.image;
  if (nextImg) nextImg.src = nextMotor.image;

  const counterEl = document.getElementById('carousel-counter');
  if (counterEl) {
    counterEl.textContent = `0${currentSlide + 1} / 0${total}`;
  }

  document.getElementById('spec-year').textContent = current.year;
  document.getElementById('spec-odometer').textContent = current.odometer;
  document.getElementById('spec-engine').textContent = current.engine;
  document.getElementById('spec-transmission').textContent = current.transmission;
  document.getElementById('spec-price').textContent = current.price;

  const heroDetailLink = document.getElementById('hero-detail-link');
  if (heroDetailLink) {
    heroDetailLink.href = `detailmotor.html?id=${current.id}`;
  }
}

function renderCatalog() {
  const catalogGrid = document.getElementById('catalog-grid');
  if (!catalogGrid) return;

  const filtered =
    activeFilter === 'Semua unit'
      ? motorcycles
      : motorcycles.filter((m) => m.category === activeFilter);

  const unitCountEl = document.getElementById('unit-count');
  if (unitCountEl) {
    unitCountEl.textContent = `${filtered.length} UNIT TERSEDIA`;
  }

  catalogGrid.innerHTML = filtered
    .map(
      (motor) => `
      <div class="motor-card">
        <div class="card-image-box">
          <img src="${motor.image}" alt="${motor.displayName}" />
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <span class="card-cat-label">${motor.categoryLabel}</span>
            <span class="status-badge-inline">${motor.status}</span>
          </div>
          <h3 class="card-title">${motor.displayName}</h3>
          <p class="card-meta">${motor.year} · ${motor.odometer} · ${motor.engine}</p>
          <div class="card-price">${motor.price}</div>
          <a href="detailmotor.html?id=${motor.id}" class="btn-card">Lihat detail &nbsp;↗</a>
        </div>
      </div>
    `
    )
    .join('');

  attachModalEvents();
}

function initLandingPage() {
  const catalogGrid = document.getElementById('catalog-grid');
  if (!catalogGrid) return;

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + motorcycles.length) % motorcycles.length;
      updateHero();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % motorcycles.length;
      updateHero();
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderCatalog();
    });
  });

  updateHero();
  renderCatalog();
}

// === 3. LOGIKA HALAMAN REKOMENDASI AI (rekomendasi.html) ===
function initRecommendationPage() {
  const resultsWrapper = document.getElementById('rec-results-wrapper');
  if (!resultsWrapper) return;

  const promptForm = document.getElementById('ai-prompt-form');
  const promptInput = document.getElementById('ai-prompt-input');
  const tagsContainer = document.getElementById('ai-tags');
  const summaryEl = document.getElementById('rec-summary');

  function evaluateRecommendation(query) {
    const q = query.toLowerCase();
    let matched = motorcycles[1]; // Default: Yamaha NMAX 155 ABS
    let reason = 'Rp500 ribu di bawah anggaran. Motor matik 155 cc ini cocok untuk kebutuhan harian.';
    let tags = ['≤ Rp25 juta', 'Matik', '155 cc', 'Harian', 'Stok tersedia'];

    if (q.includes('ninja') || q.includes('250') || q.includes('30') || q.includes('35')) {
      matched = motorcycles[2];
      reason = 'Mesin 250 cc 2-silinder bertenaga dalam kondisi terawat dan siap jalan.';
      tags = ['≤ Rp35 juta', 'Sport', '250 cc', 'Performa tinggi', 'Stok tersedia'];
    } else if (q.includes('r15') || q.includes('sport') || q.includes('22') || q.includes('manual')) {
      matched = motorcycles[0];
      reason = 'Motor sport 155 cc VVA lincah dengan harga Rp21,8 juta, hemat di kelasnya.';
      tags = ['≤ Rp22 juta', 'Sport', '155 cc', 'Manual', 'Stok tersedia'];
    }

    tagsContainer.innerHTML = tags.map((t) => `<span class="cyan-badge">${t}</span>`).join('');

    resultsWrapper.innerHTML = `
      <div class="rec-card">
        <div class="rec-card-img-box">
          <img class="rec-card-img" src="${matched.image}" alt="${matched.displayName}" />
        </div>
        <div class="rec-card-body">
          <div class="rec-badges">
            <span class="cyan-badge">HASIL TERATAS</span>
            <span class="status-pill">${matched.status}</span>
          </div>
          <h2 class="rec-motor-name">${matched.displayName}</h2>
          <div class="rec-motor-price">${matched.price}</div>
          <p class="rec-motor-reason">${reason}</p>
          <p class="rec-motor-meta">${matched.year} · ${matched.odometer} · ${matched.engine}</p>
          <a href="detailmotor.html?id=${matched.id}" class="btn-rec-detail" style="display: inline-block; text-decoration: none;">Lihat detail unit &nbsp;↗</a>
        </div>
      </div>
    `;

    summaryEl.textContent = `1 unit cocok dari ${motorcycles.length} unit tersedia. · Ubah kriteria untuk melihat pilihan lain.`;
    attachModalEvents();
  }

  promptForm.addEventListener('submit', (e) => {
    e.preventDefault();
    evaluateRecommendation(promptInput.value);
  });

  evaluateRecommendation(promptInput.value);
}

// === 4. LOGIKA HALAMAN DETAIL MOTOR (detailmotor.html) ===
function initDetailPage() {
  const detailTitle = document.getElementById('detail-name');
  if (!detailTitle) return;

  const params = new URLSearchParams(window.location.search);
  const motorId = parseInt(params.get('id'), 10) || 2;
  const motor = motorcycles.find((m) => m.id === motorId) || motorcycles[1];

  document.title = `${motor.displayName} — Setiawan Garage`;
  document.getElementById('detail-img').src = motor.image;
  document.getElementById('detail-img').alt = motor.displayName;
  document.getElementById('detail-category').textContent = motor.categoryLabel;
  document.getElementById('detail-status').textContent = motor.status;
  detailTitle.textContent = motor.displayName;
  document.getElementById('detail-price').textContent = motor.price;
  document.getElementById('detail-year').textContent = motor.year;
  document.getElementById('detail-odometer').textContent = motor.odometer;
  document.getElementById('detail-engine').textContent = motor.engine;
  document.getElementById('detail-transmission').textContent = motor.transmission;
  document.getElementById('detail-description').textContent = motor.description;
}

// Jalankan semua halaman
initLandingPage();
initRecommendationPage();
initDetailPage();
attachModalEvents();