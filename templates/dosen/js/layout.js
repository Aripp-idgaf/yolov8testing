/* ==========================================================================
   RAYMOO - Fungsi Bersama Sidebar, Logout, & Toast Notification
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('toggleSidebar');

  if (sidebar && toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }
});

function handleLogout(e) {
  e.preventDefault();
  if (confirm('Apakah Anda yakin ingin keluar dari akun Dosen?')) {
    window.location.href = '/login';
  }
}

let toastTimer = null;
function showToast(message, type = 'success') {
  const toast = document.getElementById('toastMsg');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;

  toast.classList.remove('success', 'error');
  toast.classList.add(type);
  toastText.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3400);
}
