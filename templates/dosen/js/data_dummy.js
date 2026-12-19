/* ==========================================================================
   RAYMOO - Pusat Data Dummy & Layer Penyimpanan (Siap Integrasi FastAPI)
   ========================================================================== */

const STORAGE_KEYS = {
  JADWAL: 'raymoo_dosen_jadwal_v1',
  ABSENSI: 'raymoo_dosen_absensi_v1'
};

// Daftar Program Studi (FST = prefiks NIM A, Ekonomi Bisnis = prefiks NIM B)
const DAFTAR_PRODI = [
  { nama: 'Rekayasa Perangkat Lunak', label: 'S1 Rekayasa Perangkat Lunak', fakultas: 'FST', kode: 'A' },
  { nama: 'Statistika', label: 'D3 Statistika', fakultas: 'FST', kode: 'A' },
  { nama: 'Sains Aktuaria', label: 'S1 Sains Aktuaria', fakultas: 'FST', kode: 'A' },
  { nama: 'Manajemen Retail', label: 'S1 Manajemen Retail', fakultas: 'FEB', kode: 'B' }
];

// Data Jadwal Perkuliahan Tetap (Senin - Jum'at)
const DEFAULT_JADWAL = [
  { id: 1, hari: 'Senin', sks: 3, matkul: 'Design Thinking', jam: '08.00-10.30', ruang: 'Ruang 3', tingkat: '1', labelTingkat: 'Tingkat 1 (Semester 1)', durasiAbsensi: '15 Menit' },
  { id: 2, hari: 'Senin', sks: 3, matkul: 'Machine Learning', jam: '11.00-13.30', ruang: 'Lab. 1', tingkat: '2', labelTingkat: 'Tingkat 2 (Semester 3)', durasiAbsensi: '15 Menit' },
  { id: 3, hari: 'Selasa', sks: 3, matkul: 'Pengantar Perangkat Lunak', jam: '09.00-11.30', ruang: 'Ruang 3', tingkat: '1', labelTingkat: 'Tingkat 1 (Semester 1)', durasiAbsensi: '10 Menit' },
  { id: 4, hari: 'Selasa', sks: 3, matkul: 'Logika Matematika', jam: '11.30-14.00', ruang: 'Ruang 1', tingkat: '3', labelTingkat: 'Tingkat 3 (Semester 5)', durasiAbsensi: '15 Menit' },
  { id: 5, hari: 'Rabu', sks: 3, matkul: 'Perancangan Basis Data', jam: '08.00-10.30', ruang: 'Lab. 1', tingkat: '2', labelTingkat: 'Tingkat 2 (Semester 3)', durasiAbsensi: '15 Menit' },
  { id: 6, hari: 'Rabu', sks: 3, matkul: 'Algoritma Pemrograman', jam: '11.30-14.00', ruang: 'Lab. 1', tingkat: '1', labelTingkat: 'Tingkat 1 (Semester 1)', durasiAbsensi: '10 Menit' },
  { id: 7, hari: 'Kamis', sks: 3, matkul: 'Desain Interaksi Pengguna', jam: '08.00-10.30', ruang: 'Lab. 1', tingkat: '2', labelTingkat: 'Tingkat 2 (Semester 3)', durasiAbsensi: '15 Menit' },
  { id: 8, hari: "Jum'at", sks: 3, matkul: 'Proses Perangkat Lunak', jam: '08.00-10.30', ruang: 'Ruang 2', tingkat: '4', labelTingkat: 'Tingkat 4 (Semester 7)', durasiAbsensi: '15 Menit' }
];

// Data Mahasiswa Unik (Tanpa Email, NIM berurutan: A=FST, B=Ekonomi Bisnis)
const DEFAULT_MAHASISWA = [
  { id: 1, nama: 'Bunga Safitri Puristiana', nim: 'A320250001', prodi: 'Rekayasa Perangkat Lunak', fakultas: 'FST', tingkatan: '1' },
  { id: 2, nama: 'Salmaa Nurul Qolbi', nim: 'A320250002', prodi: 'Statistika', fakultas: 'FST', tingkatan: '1' },
  { id: 3, nama: 'Gavra Darius Ulul Albab', nim: 'A320250003', prodi: 'Rekayasa Perangkat Lunak', fakultas: 'FST', tingkatan: '1' },
  { id: 4, nama: 'Zaky Choirul Alfan', nim: 'A320250004', prodi: 'Statistika', fakultas: 'FST', tingkatan: '2' },
  { id: 5, nama: 'Nadia Putri Rahmawati', nim: 'A320250005', prodi: 'Sains Aktuaria', fakultas: 'FST', tingkatan: '2' },
  { id: 6, nama: 'Cokro Adi Nugroho', nim: 'A320250006', prodi: 'Rekayasa Perangkat Lunak', fakultas: 'FST', tingkatan: '2' },
  { id: 7, nama: 'Raka Pratama Wijaya', nim: 'A320250007', prodi: 'Sains Aktuaria', fakultas: 'FST', tingkatan: '3' },
  { id: 8, nama: 'Aulia Fitriani', nim: 'A320250008', prodi: 'Statistika', fakultas: 'FST', tingkatan: '3' },
  { id: 9, nama: 'Dimas Arya Saputra', nim: 'A320250009', prodi: 'Rekayasa Perangkat Lunak', fakultas: 'FST', tingkatan: '3' },
  { id: 10, nama: 'Siti Rahma Maulida', nim: 'A320250010', prodi: 'Sains Aktuaria', fakultas: 'FST', tingkatan: '4' },
  { id: 11, nama: 'Fajar Ramadhan', nim: 'A320250011', prodi: 'Rekayasa Perangkat Lunak', fakultas: 'FST', tingkatan: '4' },
  { id: 12, nama: 'Keisha Azzahra', nim: 'A320250012', prodi: 'Statistika', fakultas: 'FST', tingkatan: '4' },
  { id: 13, nama: 'Halena Azalia Mirabel', nim: 'B320250001', prodi: 'Manajemen Retail', fakultas: 'FEB', tingkatan: '1' },
  { id: 14, nama: 'Januar Arif Wicaksono', nim: 'B320250002', prodi: 'Manajemen Retail', fakultas: 'FEB', tingkatan: '2' },
  { id: 15, nama: 'Clarissa Amelia Putri', nim: 'B320250003', prodi: 'Manajemen Retail', fakultas: 'FEB', tingkatan: '3' },
  { id: 16, nama: 'Bagas Mahendra', nim: 'B320250004', prodi: 'Manajemen Retail', fakultas: 'FEB', tingkatan: '4' }
];

// Generator Ilustrasi Foto Bukti Kendala (Khusus kasus gagal/kendala)
function buildEvidencePhotoSvg(nama, nim, waktu, catatan) {
  return `
    <svg viewBox="0 0 480 260" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="260" fill="#1E293B"/>
      <rect x="20" y="18" width="440" height="224" rx="10" fill="#334155" stroke="#64748B" stroke-width="1.5"/>
      <rect x="44" y="38" width="170" height="82" rx="4" fill="#E2E8F0" opacity="0.22"/>
      <rect x="330" y="38" width="106" height="96" rx="4" fill="#94A3B8" opacity="0.2"/>
      <path d="M168 242C168 198 198 172 240 172C282 172 312 198 312 242H168Z" fill="#0F172A"/>
      <rect x="226" y="140" width="28" height="36" rx="12" fill="#E5B28A"/>
      <ellipse cx="240" cy="108" rx="38" ry="46" fill="#F1C39E"/>
      <path d="M201 100C201 66 218 52 240 52C262 52 279 66 279 100C274 78 260 72 240 72C220 72 206 78 201 100Z" fill="#1E1B18"/>
      <circle cx="226" cy="106" r="3.5" fill="#1E1B18"/>
      <circle cx="254" cy="106" r="3.5" fill="#1E1B18"/>
      <path d="M230 130C236 134 244 134 250 130" stroke="#9A5B4A" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M190 52H208M190 52V70M290 52H272M290 52V70M190 162H208M190 162V144M290 162H272M290 162V144" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <rect x="28" y="200" width="424" height="34" rx="6" fill="#08114F" opacity="0.86"/>
      <text x="40" y="215" fill="#FDE68A" font-family="Poppins, sans-serif" font-size="10.5" font-weight="700">BUKTI LAPORAN KENDALA • ${waktu}</text>
      <text x="40" y="229" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="10">${nama} (${nim}) — ${catatan}</text>
    </svg>
  `;
}

// Data Absensi Awal (Berhasil = otomatis tercentang tanpa foto bukti; Gagal/Kendala = ada laporan kendala + foto bukti)
const DEFAULT_ABSENSI = [
  { id: 1, mhsId: 1, nama: 'Bunga Safitri Puristiana', nim: 'A320250001', prodi: 'Rekayasa Perangkat Lunak', tingkatan: '1', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:05 WIB', kendala: null },
  { id: 2, mhsId: 13, nama: 'Halena Azalia Mirabel', nim: 'B320250001', prodi: 'Manajemen Retail', tingkatan: '1', hadir: false, status: 'GAGAL', aksi: 'Tidak Terdeteksi', tanggal: '2026-11-10', jam: '08:07 WIB', kendala: { jenis: 'Wajah tidak dikenali', keterangan: 'Sudah berdiri di depan kamera 2 kali, namun sistem gagal mengenali wajah karena pencahayaan backlight.', waktuLaporan: '10 Nov 2026, 08:08 WIB' } },
  { id: 3, mhsId: 2, nama: 'Salmaa Nurul Qolbi', nim: 'A320250002', prodi: 'Statistika', tingkatan: '1', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:08 WIB', kendala: null },
  { id: 4, mhsId: 3, nama: 'Gavra Darius Ulul Albab', nim: 'A320250003', prodi: 'Rekayasa Perangkat Lunak', tingkatan: '1', hadir: false, status: 'GAGAL', aksi: 'Tidak Terdeteksi', tanggal: '2026-11-10', jam: '08:09 WIB', kendala: { jenis: 'Absen tertukar / salah deteksi', keterangan: 'Saat pemindaian wajah, kamera sempat menampilkan identitas mahasiswa lain yang berdiri di belakang saya.', waktuLaporan: '10 Nov 2026, 08:10 WIB' } },
  { id: 5, mhsId: 4, nama: 'Zaky Choirul Alfan', nim: 'A320250004', prodi: 'Statistika', tingkatan: '2', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:10 WIB', kendala: null },
  { id: 6, mhsId: 5, nama: 'Nadia Putri Rahmawati', nim: 'A320250005', prodi: 'Sains Aktuaria', tingkatan: '2', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:11 WIB', kendala: null },
  { id: 7, mhsId: 6, nama: 'Cokro Adi Nugroho', nim: 'A320250006', prodi: 'Rekayasa Perangkat Lunak', tingkatan: '2', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:11 WIB', kendala: null },
  { id: 8, mhsId: 14, nama: 'Januar Arif Wicaksono', nim: 'B320250002', prodi: 'Manajemen Retail', tingkatan: '2', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:12 WIB', kendala: null },
  { id: 9, mhsId: 7, nama: 'Raka Pratama Wijaya', nim: 'A320250007', prodi: 'Sains Aktuaria', tingkatan: '3', hadir: false, status: 'GAGAL', aksi: 'Tidak Terdeteksi', tanggal: '2026-11-10', jam: '08:14 WIB', kendala: { jenis: 'Wajah tidak terdeteksi', keterangan: 'Kamera sempat freeze beberapa detik sebelum sesi absensi berakhir.', waktuLaporan: '10 Nov 2026, 08:15 WIB' } },
  { id: 10, mhsId: 8, nama: 'Aulia Fitriani', nim: 'A320250008', prodi: 'Statistika', tingkatan: '3', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:14 WIB', kendala: null },
  { id: 11, mhsId: 9, nama: 'Dimas Arya Saputra', nim: 'A320250009', prodi: 'Rekayasa Perangkat Lunak', tingkatan: '3', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:15 WIB', kendala: null },
  { id: 12, mhsId: 15, nama: 'Clarissa Amelia Putri', nim: 'B320250003', prodi: 'Manajemen Retail', tingkatan: '3', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-10', jam: '08:16 WIB', kendala: null },
  { id: 13, mhsId: 10, nama: 'Siti Rahma Maulida', nim: 'A320250010', prodi: 'Sains Aktuaria', tingkatan: '4', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-09', jam: '08:06 WIB', kendala: null },
  { id: 14, mhsId: 11, nama: 'Fajar Ramadhan', nim: 'A320250011', prodi: 'Rekayasa Perangkat Lunak', tingkatan: '4', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-09', jam: '08:08 WIB', kendala: null },
  { id: 15, mhsId: 12, nama: 'Keisha Azzahra', nim: 'A320250012', prodi: 'Statistika', tingkatan: '4', hadir: false, status: 'GAGAL', aksi: 'Tidak Terdeteksi', tanggal: '2026-11-09', jam: '-', kendala: null },
  { id: 16, mhsId: 16, nama: 'Bagas Mahendra', nim: 'B320250004', prodi: 'Manajemen Retail', tingkatan: '4', hadir: true, status: 'SUKSES', aksi: 'Terdeteksi', tanggal: '2026-11-09', jam: '08:11 WIB', kendala: null }
];

// ==========================================================================
// HELPER AKSES DATA (Nanti cukup diganti fetch() saat integrasi FastAPI)
// ==========================================================================
function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function getJadwalList() {
  const saved = localStorage.getItem(STORAGE_KEYS.JADWAL);
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.JADWAL, JSON.stringify(DEFAULT_JADWAL));
    return cloneData(DEFAULT_JADWAL);
  }
  return JSON.parse(saved);
}

function saveJadwalList(list) {
  localStorage.setItem(STORAGE_KEYS.JADWAL, JSON.stringify(list));
}

function getMahasiswaList() {
  return cloneData(DEFAULT_MAHASISWA);
}

function getAbsensiList() {
  const saved = localStorage.getItem(STORAGE_KEYS.ABSENSI);
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.ABSENSI, JSON.stringify(DEFAULT_ABSENSI));
    return cloneData(DEFAULT_ABSENSI);
  }
  return JSON.parse(saved);
}

function saveAbsensiList(list) {
  localStorage.setItem(STORAGE_KEYS.ABSENSI, JSON.stringify(list));
}
