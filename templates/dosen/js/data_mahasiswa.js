/* ==========================================================================
   RAYMOO - Logika Halaman Data Mahasiswa (Tanpa Email, Filter Tingkatan)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const dataMahasiswa = getMahasiswaList();
  const dataAbsensi = getAbsensiList();

  const tbody = document.getElementById('tabelMahasiswaBody');
  const searchInput = document.getElementById('searchMahasiswa');
  const filterProdi = document.getElementById('filterProdi');
  const filterTingkatan = document.getElementById('filterTingkatan');
  const paginationContainer = document.getElementById('paginationMahasiswa');

  const totalMhs = dataMahasiswa.length;
  const jumlahHadir = dataAbsensi.filter((item) => item.hadir).length;
  const totalProdi = DAFTAR_PRODI.length;

  document.getElementById('statTotalMahasiswa').textContent = totalMhs;
  document.getElementById('statMahasiswaHadir').textContent = jumlahHadir;
  document.getElementById('statTotalProdi').textContent = totalProdi;

  const ITEMS_PER_PAGE = 10;
  let currentPage = 1;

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
        renderTabel();
      });
    });
  }

  function renderTabel() {
    const keyword = searchInput.value.toLowerCase().trim();
    const prodiVal = filterProdi.value;
    const tingkatVal = filterTingkatan.value;

    const filtered = dataMahasiswa.filter((mhs) => {
      const matchKeyword =
        mhs.nama.toLowerCase().includes(keyword) ||
        mhs.nim.toLowerCase().includes(keyword);
      const matchProdi = prodiVal === '' || mhs.prodi === prodiVal;
      const matchTingkat = tingkatVal === '' || mhs.tingkatan === tingkatVal;
      return matchKeyword && matchProdi && matchTingkat;
    });

    renderPagination(filtered.length);

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center" style="color: #64748b;">
            Tidak ada data mahasiswa yang sesuai dengan filter pencarian.
          </td>
        </tr>
      `;
      return;
    }

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    tbody.innerHTML = pageItems.map((mhs, idx) => {
      const no = startIndex + idx + 1;
      const detailUrl = `/dosen/detail_data_mahasiswa?id=${encodeURIComponent(mhs.id)}`;
      const fakClass = mhs.fakultas === 'FEB' ? 'fakultas-mini feb' : 'fakultas-mini';

      return `
        <tr>
          <td>${no}</td>
          <td>
            <button type="button" class="clickable-name-btn" onclick="window.location.href='${detailUrl}'" title="Lihat detail ${mhs.nama}">
              <span>${mhs.nama}</span>
            </button>
          </td>
          <td><strong>${mhs.nim}</strong></td>
          <td>
            <span class="prodi-tag">${mhs.prodi}</span>
            <span class="${fakClass}">${mhs.fakultas}</span>
          </td>
          <td class="text-center">Tingkat ${mhs.tingkatan}</td>
          <td class="text-center">
            <a href="${detailUrl}" class="btn-detail-arrow" title="Lihat Detail Mahasiswa">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                <polyline points="9 18 15 12 9 6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </td>
        </tr>
      `;
    }).join('');
  }

  searchInput.addEventListener('input', () => {
    currentPage = 1;
    renderTabel();
  });
  filterProdi.addEventListener('change', () => {
    currentPage = 1;
    renderTabel();
  });
  filterTingkatan.addEventListener('change', () => {
    currentPage = 1;
    renderTabel();
  });

  renderTabel();
});
