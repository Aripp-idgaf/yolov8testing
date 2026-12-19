/* ==========================================================================
   RAYMOO - Logika Halaman Absensi & Verifikasi Kendala (Sinkron Otomatis)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  let dataAbsensi = getAbsensiList();

  const tbody = document.getElementById('tabelAbsensiBody');
  const searchInput = document.getElementById('searchAbsensi');
  const filterProdi = document.getElementById('filterProdiAbsensi');
  const paginationContainer = document.getElementById('paginationAbsensi');

  // 3 Kartu Ringkasan
  document.getElementById('statTotalMahasiswa').textContent = getMahasiswaList().length;
  document.getElementById('statTotalProdi').textContent = DAFTAR_PRODI.length;
  const headerActiveDate = document.getElementById('headerActiveDate');

  // Kalender
  const dateTriggerBtn = document.getElementById('dateTriggerBtn');
  const calendarPopup = document.getElementById('calendarPopup');
  const calendarMonthYear = document.getElementById('calendarMonthYear');
  const calendarDaysGrid = document.getElementById('calendarDaysGrid');
  const selectedDateLabel = document.getElementById('selectedDateLabel');

  // Modal Verifikasi
  const detailModal = document.getElementById('detailModal');
  const modalNama = document.getElementById('modalNama');
  const modalNim = document.getElementById('modalNim');
  const modalProdi = document.getElementById('modalProdi');
  const modalTingkatan = document.getElementById('modalTingkatan');
  const modalWaktu = document.getElementById('modalWaktu');
  const modalKendalaContainer = document.getElementById('modalKendalaContainer');
  const modalCheckHadir = document.getElementById('modalCheckHadir');
  const modalSelectAksi = document.getElementById('modalSelectAksi');
  const btnSimpanVerifikasi = document.getElementById('btnSimpanVerifikasi');

  const ITEMS_PER_PAGE = 10;
  let currentPage = 1;
  let selectedDateFilter = '';
  let activeModalId = null;

  const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'];
  let calYear = 2026;
  let calMonth = 10; // November 2026

  function syncModalSelectStyle() {
    modalSelectAksi.classList.remove('is-detected', 'is-not-detected');
    modalSelectAksi.classList.add(modalSelectAksi.value === 'Terdeteksi' ? 'is-detected' : 'is-not-detected');
  }

  function updateKehadiranItem(id, isDetected, fromModal = false) {
    const idx = dataAbsensi.findIndex((item) => item.id === id);
    if (idx === -1) return;

    dataAbsensi[idx].hadir = isDetected;
    dataAbsensi[idx].aksi = isDetected ? 'Terdeteksi' : 'Tidak Terdeteksi';
    dataAbsensi[idx].status = isDetected ? 'SUKSES' : 'GAGAL';

    saveAbsensiList(dataAbsensi);
    renderTabelAbsensi();

    const nama = dataAbsensi[idx].nama;
    const statusText = isDetected ? 'Terdeteksi (SUKSES)' : 'Tidak Terdeteksi (GAGAL)';
    showToast(`${fromModal ? 'Verifikasi' : 'Status'} ${nama} diperbarui menjadi ${statusText}.`);
  }

  function renderPagination(totalItems) {
    const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    let html = `<button class="page-btn" type="button" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}" aria-label="Sebelumnya">&lt;</button>`;
    for (let p = 1; p <= totalPages; p++) {
      html += `<button class="page-btn ${p === currentPage ? 'active' : ''}" type="button" data-page="${p}">${p}</button>`;
    }
    html += `<button class="page-btn" type="button" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}" aria-label="Berikutnya">&gt;</button>`;

    paginationContainer.innerHTML = html;
    paginationContainer.querySelectorAll('.page-btn:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPage = Number(btn.dataset.page);
        renderTabelAbsensi();
      });
    });
  }

  function renderTabelAbsensi() {
    const keyword = searchInput.value.toLowerCase().trim();
    const prodiVal = filterProdi.value;

    const filtered = dataAbsensi.filter((item) => {
      const matchKeyword =
        item.nama.toLowerCase().includes(keyword) ||
        item.nim.toLowerCase().includes(keyword);
      const matchProdi = prodiVal === '' || item.prodi === prodiVal;
      const matchDate = selectedDateFilter === '' || item.tanggal === selectedDateFilter;
      return matchKeyword && matchProdi && matchDate;
    });

    renderPagination(filtered.length);

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center" style="color: #64748b;">
            Tidak ada data absensi untuk filter yang dipilih.
          </td>
        </tr>
      `;
      return;
    }

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    tbody.innerHTML = pageItems.map((item, idx) => {
      const no = startIndex + idx + 1;
      const statusCls = item.status === 'SUKSES' ? 'sukses' : 'gagal';
      const selectCls = item.aksi === 'Terdeteksi' ? 'is-detected' : 'is-not-detected';
      const kendalaBadge = item.kendala
        ? `<span class="kendala-pill" title="${item.kendala.jenis}">Ada Laporan Kendala</span>`
        : '';

      return `
        <tr>
          <td>${no}</td>
          <td>
            <button type="button" class="clickable-name-btn" data-open-modal="${item.id}" title="Klik untuk detail & verifikasi ${item.nama}">
              <span>${item.nama}</span>
            </button>
          </td>
          <td><strong>${item.nim}</strong></td>
          <td>${item.prodi}</td>
          <td class="text-center">
            <label class="attendance-checkbox-wrap" title="Centang kehadiran ${item.nama}">
              <input
                type="checkbox"
                class="attendance-checkbox"
                data-check-id="${item.id}"
                ${item.hadir ? 'checked' : ''}
              />
            </label>
          </td>
          <td class="text-center">
            <div class="status-stack">
              <span class="status-badge ${statusCls}">${item.status}</span>
              ${kendalaBadge}
            </div>
          </td>
          <td class="text-center">
            <select class="action-select ${selectCls}" data-select-id="${item.id}" aria-label="Status deteksi ${item.nama}">
              <option value="Terdeteksi" ${item.aksi === 'Terdeteksi' ? 'selected' : ''}>Terdeteksi</option>
              <option value="Tidak Terdeteksi" ${item.aksi === 'Tidak Terdeteksi' ? 'selected' : ''}>Tidak Terdeteksi</option>
            </select>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openDetailModal(Number(btn.dataset.openModal)));
    });

    tbody.querySelectorAll('[data-check-id]').forEach((checkbox) => {
      checkbox.addEventListener('change', () => {
        updateKehadiranItem(Number(checkbox.dataset.checkId), checkbox.checked);
      });
    });

    tbody.querySelectorAll('[data-select-id]').forEach((selectEl) => {
      selectEl.addEventListener('change', () => {
        const isDetected = selectEl.value === 'Terdeteksi';
        updateKehadiranItem(Number(selectEl.dataset.selectId), isDetected);
      });
    });
  }

  function openDetailModal(id) {
    const item = dataAbsensi.find((d) => d.id === id);
    if (!item) return;

    activeModalId = id;
    modalNama.textContent = item.nama;
    modalNim.textContent = item.nim;
    modalProdi.textContent = item.prodi;
    modalTingkatan.textContent = `Tingkat ${item.tingkatan}`;
    modalWaktu.textContent = `${item.tanggal} (${item.jam})`;

    if (item.kendala) {
      const svgBukti = buildEvidencePhotoSvg(
        item.nama,
        item.nim,
        item.kendala.waktuLaporan,
        item.kendala.jenis
      );
      modalKendalaContainer.innerHTML = `
        <div class="kendala-evidence-box">
          <h4>Laporan Kendala Mahasiswa</h4>
          <div class="kendala-meta">
            <strong>Jenis Kendala:</strong> ${item.kendala.jenis}<br/>
            <strong>Waktu Laporan:</strong> ${item.kendala.waktuLaporan}<br/>
            <strong>Keterangan:</strong> ${item.kendala.keterangan}
          </div>
          <div class="evidence-photo-frame">
            ${svgBukti}
          </div>
        </div>
      `;
    } else if (item.hadir) {
      modalKendalaContainer.innerHTML = `
        <div class="no-evidence-note">
          <strong>Terdeteksi Otomatis:</strong> Wajah mahasiswa berhasil dikenali oleh kamera. Sistem tidak menyimpan foto bukti untuk absensi yang berhasil.
        </div>
      `;
    } else {
      modalKendalaContainer.innerHTML = `
        <div class="kendala-evidence-box">
          <h4>Belum Ada Laporan Kendala</h4>
          <div class="kendala-meta">
            Mahasiswa belum terdeteksi pada sesi ini dan belum mengirimkan laporan kendala beserta foto bukti.
          </div>
        </div>
      `;
    }

    modalCheckHadir.checked = item.hadir;
    modalSelectAksi.value = item.aksi;
    syncModalSelectStyle();
    detailModal.classList.add('open');
  }

  function closeDetailModal() {
    detailModal.classList.remove('open');
    activeModalId = null;
  }

  modalCheckHadir.addEventListener('change', () => {
    modalSelectAksi.value = modalCheckHadir.checked ? 'Terdeteksi' : 'Tidak Terdeteksi';
    syncModalSelectStyle();
  });

  modalSelectAksi.addEventListener('change', () => {
    modalCheckHadir.checked = modalSelectAksi.value === 'Terdeteksi';
    syncModalSelectStyle();
  });

  btnSimpanVerifikasi.addEventListener('click', () => {
    if (activeModalId === null) return;
    const isDetected = modalSelectAksi.value === 'Terdeteksi';
    updateKehadiranItem(activeModalId, isDetected, true);
    closeDetailModal();
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeDetailModal);
  document.getElementById('btnTutupModal').addEventListener('click', closeDetailModal);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetailModal();
  });

  function renderCalendar(year, month) {
    calendarMonthYear.textContent = `${NAMA_BULAN[month]} ${year}`;
    calendarDaysGrid.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      const emptyBtn = document.createElement('button');
      emptyBtn.type = 'button';
      emptyBtn.className = 'cal-day empty';
      calendarDaysGrid.appendChild(emptyBtn);
    }

    for (let day = 1; day <= totalDays; day++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day';
      btn.textContent = day;

      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      if (selectedDateFilter === iso) btn.classList.add('selected');

      btn.addEventListener('click', () => {
        selectedDateFilter = iso;
        currentPage = 1;
        const d = new Date(year, month, day);
        const label = `${String(day).padStart(2, '0')} ${NAMA_BULAN[month]} ${year}`;
        selectedDateLabel.textContent = label;
        headerActiveDate.textContent = `${NAMA_HARI[d.getDay()]}, ${label}`;
        calendarPopup.classList.remove('open');
        renderCalendar(calYear, calMonth);
        renderTabelAbsensi();
      });

      calendarDaysGrid.appendChild(btn);
    }
  }

  dateTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    calendarPopup.classList.toggle('open');
  });

  document.getElementById('prevMonthBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    calMonth--;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar(calYear, calMonth);
  });

  document.getElementById('nextMonthBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    calMonth++;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    renderCalendar(calYear, calMonth);
  });

  document.getElementById('resetDateBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    selectedDateFilter = '';
    currentPage = 1;
    selectedDateLabel.textContent = 'Cari berdasarkan tanggal';
    headerActiveDate.textContent = 'Selasa, 10 November 2026';
    calendarPopup.classList.remove('open');
    renderCalendar(calYear, calMonth);
    renderTabelAbsensi();
  });

  document.addEventListener('click', (e) => {
    if (!document.getElementById('datePickerWrapper').contains(e.target)) {
      calendarPopup.classList.remove('open');
    }
  });

  searchInput.addEventListener('input', () => {
    currentPage = 1;
    renderTabelAbsensi();
  });
  filterProdi.addEventListener('change', () => {
    currentPage = 1;
    renderTabelAbsensi();
  });

  renderCalendar(calYear, calMonth);
  renderTabelAbsensi();
});
