/* ==========================================================================
   RAYMOO - Logika Halaman Beranda (Jadwal Perkuliahan <-> Form Pengaturan)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  let jadwalList = getJadwalList();
  let activeEditId = null;

  const viewJadwal = document.getElementById('viewJadwal');
  const viewForm = document.getElementById('viewFormPengaturan');
  const tbodyJadwal = document.getElementById('tabelJadwalBody');
  const filterTingkat = document.getElementById('filterTingkatJadwal');

  // Elemen 3 Kartu Ringkasan
  const statKelasHariIni = document.getElementById('statKelasHariIni');
  const statTanggalAktif = document.getElementById('statTanggalAktif');
  const statJamAktif = document.getElementById('statJamAktif');

  // Elemen Form Pengaturan Absensi
  const formTitleMatkul = document.getElementById('formBannerMatkul');
  const formBannerSub = document.getElementById('formBannerSub');
  const inputTingkatan = document.getElementById('editTingkatan');
  const inputMatkul = document.getElementById('editMatkul');
  const inputHari = document.getElementById('editHari');
  const inputJam = document.getElementById('editJam');
  const inputRuang = document.getElementById('editRuang');
  const inputDurasi = document.getElementById('editDurasi');
  const btnKembali = document.getElementById('btnKembaliJadwal');
  const formPengaturan = document.getElementById('formPengaturanAbsensi');

  const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'];
  const BULAN_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  function updateTanggalJam() {
    const now = new Date();
    const hariIni = HARI_ID[now.getDay()];
    const tgl = String(now.getDate()).padStart(2, '0');
    const bln = BULAN_ID[now.getMonth()];
    const thn = now.getFullYear();
    const jam = String(now.getHours()).padStart(2, '0');
    const menit = String(now.getMinutes()).padStart(2, '0');

    statTanggalAktif.textContent = `${hariIni}, ${tgl} ${bln} ${thn}`;
    statJamAktif.textContent = `${jam}:${menit} WIB`;

    const targetHari = (hariIni === 'Sabtu' || hariIni === 'Minggu') ? 'Senin' : hariIni;
    const jumlahKelas = jadwalList.filter((j) => j.hari === targetHari).length;
    statKelasHariIni.textContent = jumlahKelas;
    const subEl = document.getElementById('statKelasSub');
    if (subEl) {
      subEl.textContent = (hariIni === 'Sabtu' || hariIni === 'Minggu')
        ? `Jadwal terdekat (${targetHari})`
        : `Sesi terjadwal (${hariIni})`;
    }
  }

  function mapLabelTingkat(tingkatVal) {
    const map = {
      '1': 'Tingkat 1 (Semester 1)',
      '2': 'Tingkat 2 (Semester 3)',
      '3': 'Tingkat 3 (Semester 5)',
      '4': 'Tingkat 4 (Semester 7)'
    };
    return map[tingkatVal] || `Tingkat ${tingkatVal}`;
  }

  function renderTabelJadwal() {
    const selectedTingkat = filterTingkat.value;
    const filtered = jadwalList.filter((item) =>
      selectedTingkat === '' || item.tingkat === selectedTingkat
    );

    if (filtered.length === 0) {
      tbodyJadwal.innerHTML = `
        <tr>
          <td colspan="7" class="text-center" style="color: #64748b;">
            Belum ada jadwal perkuliahan untuk tingkatan ini.
          </td>
        </tr>
      `;
      return;
    }

    tbodyJadwal.innerHTML = filtered.map((item) => `
      <tr>
        <td><span class="day-pill">${item.hari}</span></td>
        <td class="text-center">${item.sks}</td>
        <td>
          <button type="button" class="clickable-name-btn" data-edit-id="${item.id}" title="Klik untuk atur absensi ${item.matkul}">
            <span>${item.matkul}</span>
          </button>
        </td>
        <td>${item.jam} WIB</td>
        <td>${item.ruang}</td>
        <td><span class="tingkat-pill">Tingkat ${item.tingkat}</span></td>
        <td class="text-center">
          <button type="button" class="btn-edit-schedule" data-edit-id="${item.id}">
            Ubah Jadwal
          </button>
        </td>
      </tr>
    `).join('');

    tbodyJadwal.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openFormPengaturan(Number(btn.dataset.editId));
      });
    });
  }

  function openFormPengaturan(id) {
    const item = jadwalList.find((j) => j.id === id);
    if (!item) return;

    activeEditId = id;
    formTitleMatkul.textContent = item.matkul;
    formBannerSub.textContent = `${item.labelTingkat} • ${item.sks} SKS`;

    inputTingkatan.value = item.tingkat;
    inputMatkul.value = item.matkul;
    inputHari.value = item.hari;

    if (![...inputJam.options].some((opt) => opt.value === item.jam)) {
      const opt = new Option(`${item.jam} WIB`, item.jam);
      inputJam.add(opt);
    }
    inputJam.value = item.jam;
    inputRuang.value = item.ruang;
    inputDurasi.value = item.durasiAbsensi;

    viewJadwal.classList.remove('active');
    viewForm.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeFormPengaturan() {
    activeEditId = null;
    viewForm.classList.remove('active');
    viewJadwal.classList.add('active');
  }

  filterTingkat.addEventListener('change', renderTabelJadwal);
  btnKembali.addEventListener('click', closeFormPengaturan);

  formPengaturan.addEventListener('submit', (e) => {
    e.preventDefault();
    if (activeEditId === null) return;

    const hari = inputHari.value;
    const jam = inputJam.value;
    const ruang = inputRuang.value;
    const durasi = inputDurasi.value;
    const tingkat = inputTingkatan.value;

    if (!hari || !jam || !ruang || !durasi || !tingkat) {
      showToast('Harap lengkapi seluruh kolom pengaturan absensi.', 'error');
      return;
    }

    const idx = jadwalList.findIndex((j) => j.id === activeEditId);
    if (idx !== -1) {
      jadwalList[idx] = {
        ...jadwalList[idx],
        tingkat,
        labelTingkat: mapLabelTingkat(tingkat),
        hari,
        jam,
        ruang,
        durasiAbsensi: durasi
      };
      saveJadwalList(jadwalList);
      updateTanggalJam();
      renderTabelJadwal();
      showToast(`Jadwal ${jadwalList[idx].matkul} (${hari}, ${jam} WIB, ${ruang}, ${durasi}) berhasil disimpan.`);
      closeFormPengaturan();
    }
  });

  updateTanggalJam();
  setInterval(updateTanggalJam, 15000);
  renderTabelJadwal();
});
