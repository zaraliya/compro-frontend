// Data dummy motor (nanti tinggal diganti fetch ke endpoint PHP dari tim backend)
const motorcycles = [
  {
    id: 1,
    category: 'Sport',
    categoryLabel: 'MOTOR SPORT',
    name: 'YAMAHA R15 V3',
    displayName: 'Yamaha R15 V3',
    year: '2020',
    odometer: '15.000 km',
    engine: '155 cc',
    transmission: 'Manual',
    price: 'Rp 21.800.000',
    status: 'Tersedia',
    image: 'assets/r15.png',
  },
  {
    id: 2,
    category: 'Matik',
    categoryLabel: 'MOTOR MATIK',
    name: 'YAMAHA NMAX 155',
    displayName: 'Yamaha NMAX 155 ABS',
    year: '2021',
    odometer: '12.400 km',
    engine: '155 cc',
    transmission: 'Otomatis',
    price: 'Rp 24.500.000',
    status: 'Tersedia',
    image: 'assets/nmax.png',
  },
  {
    id: 3,
    category: 'Sport',
    categoryLabel: 'MOTOR SPORT',
    name: 'NINJA 250 FI',
    displayName: 'Kawasaki Ninja 250 FI',
    year: '2018',
    odometer: '25.000 km',
    engine: '250 cc',
    transmission: 'Manual',
    price: 'Rp 32.500.000',
    status: 'Tersedia',
    image: 'assets/ninja.png',
  },
];

let currentIndex = 0;

// Update tampilan Hero Carousel
function updateHero() {
  const total = motorcycles.length;
  const current = motorcycles[currentIndex];
  const prev = motorcycles[(currentIndex - 1 + total) % total];
  const next = motorcycles[(currentIndex + 1) % total];

  document.getElementById('hero-title').textContent = current.name;
  document.getElementById('main-img').src = current.image;
  document.getElementById('main-img').alt = current.displayName;
  document.getElementById('prev-img').src = prev.image;
  document.getElementById('next-img').src = next.image;
  document.getElementById('carousel-counter').textContent = `0${currentIndex + 1} / 0${total}`;

  document.getElementById('spec-year').textContent = current.year;
  document.getElementById('spec-odometer').textContent = current.odometer;
  document.getElementById('spec-engine').textContent = current.engine;
  document.getElementById('spec-transmission').textContent = current.transmission;
  document.getElementById('spec-price').textContent = current.price;
}

document.getElementById('prev-btn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + motorcycles.length) % motorcycles.length;
  updateHero();
});

document.getElementById('next-btn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % motorcycles.length;
  updateHero();
});

document.getElementById('prev-img').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + motorcycles.length) % motorcycles.length;
  updateHero();
});

document.getElementById('next-img').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % motorcycles.length;
  updateHero();
});

// Render Kartu Katalog & Filter
const catalogGrid = document.getElementById('catalog-grid');
const unitCount = document.getElementById('unit-count');

function renderCatalog(filter = 'Semua unit') {
  const filtered =
    filter === 'Semua unit'
      ? motorcycles
      : motorcycles.filter((m) => m.category === filter);

  unitCount.textContent = `${filtered.length} UNIT TERSEDIA`;

  catalogGrid.innerHTML = filtered
    .map(
      (motor) => `
      <div class="motor-card">
        <img class="motor-card-img" src="${motor.image}" alt="${motor.displayName}" />
        <div class="motor-card-body">
          <div class="motor-card-top">
            <span class="motor-category">${motor.categoryLabel}</span>
            <span class="status-badge">${motor.status}</span>
          </div>
          <h3 class="motor-name">${motor.displayName}</h3>
          <p class="motor-meta">${motor.year} · ${motor.odometer} · ${motor.engine}</p>
          <div class="motor-price">${motor.price}</div>
          <button class="btn-card open-auth-modal">Lihat detail &nbsp;↗</button>
        </div>
      </div>
    `
    )
    .join('');

  attachModalEvents();
}

// Event tombol filter
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCatalog(btn.dataset.filter);
  });
});

// Pop-up Modal Masuk / Daftar
const authModal = document.getElementById('auth-modal');

function attachModalEvents() {
  document.querySelectorAll('.open-auth-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      authModal.classList.remove('hidden');
    });
  });
}

document.getElementById('close-auth-modal').addEventListener('click', () => {
  authModal.classList.add('hidden');
});

authModal.addEventListener('click', (e) => {
  if (e.target === authModal) {
    authModal.classList.add('hidden');
  }
});

// Jalankan pertama kali saat halaman dibuka
updateHero();
renderCatalog();
attachModalEvents();