/* ==========================================================================
   RAYMOO - Logika Halaman Detail Data Mahasiswa (Tanpa Email)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const idParam = Number(params.get('id'));
  const list = getMahasiswaList();

  const mhs = list.find((item) => item.id === idParam) || list[0];
  if (!mhs) return;

  document.getElementById('detailNama').textContent = mhs.nama;
  document.getElementById('detailNim').textContent = mhs.nim;
  document.getElementById('detailProdi').textContent = `${mhs.prodi} (${mhs.fakultas})`;
  document.getElementById('detailTingkatan').textContent = `Tingkat ${mhs.tingkatan}`;
});
