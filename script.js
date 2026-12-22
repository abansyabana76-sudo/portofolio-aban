// 1. Fitur Dark Mode (tersimpan di localStorage)
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Terang";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️ Terang" : "🌙 Gelap";
});

// 2. Fitur Tambah & Hapus Hobi Dinamis
const hobiForm = document.getElementById("hobiForm");
const hobiInput = document.getElementById("hobiInput");
const hobiList = document.getElementById("hobiList");

let daftarHobi = JSON.parse(localStorage.getItem("daftarHobi")) || [
  "Belajar Coding",
  "Main Game",
  "Olahraga",
  "Mendengarkan Musik"
];

function renderHobi() {
  hobiList.innerHTML = "";
  daftarHobi.forEach((hobi, index) => {
    const li = document.createElement("li");
    li.className = "chip";

    const span = document.createElement("span");
    span.textContent = hobi;

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.setAttribute("aria-label", `Hapus ${hobi}`);
    btnHapus.textContent = "×";
    btnHapus.addEventListener("click", () => {
      daftarHobi.splice(index, 1);
      simpanHobi();
    });

    li.appendChild(span);
    li.appendChild(btnHapus);
    hobiList.appendChild(li);
  });
}

function simpanHobi() {
  localStorage.setItem("daftarHobi", JSON.stringify(daftarHobi));
  renderHobi();
}

hobiForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nilai = hobiInput.value.trim();
  if (!nilai) return;
  daftarHobi.push(nilai);
  hobiInput.value = "";
  simpanHobi();
});

renderHobi();

// 3. Fitur Modal Kutipan Motivasi Acak
const daftarKutipan = [
  "Mulai dari langkah kecil hari ini untuk masa depan yang besar.",
  "Belajar konsisten jauh lebih kuat daripada belajar terburu-buru.",
  "Gagal itu wajar saat mencoba hal baru, yang penting terus bangkit.",
  "Kesuksesan dibangun dari kebiasaan baik yang diulang setiap hari."
];

const btnMotivasi = document.getElementById("btnMotivasi");
const btnAcakLagi = document.getElementById("btnAcakLagi");
const btnTutupModal = document.getElementById("btnTutupModal");
const motivasiModal = document.getElementById("motivasiModal");
const teksMotivasi = document.getElementById("teksMotivasi");

function tampilkanKutipanAcak() {
  const indeks = Math.floor(Math.random() * daftarKutipan.length);
  teksMotivasi.textContent = `"${daftarKutipan[indeks]}"`;
}

btnMotivasi.addEventListener("click", () => {
  tampilkanKutipanAcak();
  motivasiModal.classList.remove("hidden");
});

btnAcakLagi.addEventListener("click", tampilkanKutipanAcak);

btnTutupModal.addEventListener("click", () => {
  motivasiModal.classList.add("hidden");
});

motivasiModal.addEventListener("click", (event) => {
  if (event.target === motivasiModal) {
    motivasiModal.classList.add("hidden");
  }
});

// 4. Fitur Validasi Form Pesan (tanpa reload halaman)
const pesanForm = document.getElementById("pesanForm");
const statusPesan = document.getElementById("statusPesan");

pesanForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nama = document.getElementById("namaPengirim").value.trim();
  const pesan = document.getElementById("isiPesan").value.trim();

  if (!nama || !pesan) {
    statusPesan.textContent = "Harap isi nama dan pesan terlebih dahulu.";
    return;
  }

  statusPesan.textContent = `Terima kasih, ${nama}! Pesanmu berhasil dicatat di halaman ini.`;
  pesanForm.reset();
});