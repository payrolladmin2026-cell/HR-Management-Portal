/*
 * HR Management — Application Portal
 *
 * SETUP DATABASE:
 * 1) Create a Supabase project for this portal only.
 * 2) Run the SQL in HR-Management-Supabase-Setup.sql (provided separately).
 * 3) Create an Admin user in Supabase Authentication > Users.
 * 4) Add that user's UUID to public.portal_admins (see the SQL setup notes).
 * 5) Paste the Supabase Project URL and anon/publishable key below.
 *
 * Never put a Supabase service_role key in this file.
 */
const PORTAL_CONFIG = {
  SUPABASE_URL: "PASTE_SUPABASE_PROJECT_URL_HERE",
  SUPABASE_ANON_KEY: "PASTE_SUPABASE_ANON_OR_PUBLISHABLE_KEY_HERE"
};

const DEMO_APPS = [
  { id: 'preview-1', title: 'SPPL MILL', description: 'Sistem monitoring dan pengelolaan aktivitas operasional.', category: 'Operasional', icon: 'factory', accent: 'blue', url: '', is_active: true },
  { id: 'preview-2', title: 'Management Mess Housing', description: 'Portal pengelolaan fasilitas dan hunian karyawan.', category: 'Manajemen', icon: 'building-2', accent: 'violet', url: '', is_active: true },
  { id: 'preview-3', title: 'HR Information System', description: 'Akses layanan dan informasi sumber daya manusia.', category: 'Human Resources', icon: 'users', accent: 'mint', url: '', is_active: true }
];

const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  'shield-user': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><circle cx="12" cy="10" r="2.5"/><path d="M7.8 16a4.8 4.8 0 0 1 8.4 0"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  'arrow-down-right': '<path d="M7 7 17 17M7 17h10V7"/>',
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  'briefcase-business': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
  'chart-no-axes-combined': '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/><path d="M19 4v5h-5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  'app-window': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  'folder-kanban': '<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"/><path d="M8 11v6M12 11v3M16 11v5"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  shapes: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 16 9 5 9-5M3 12l9 5 9-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  'lock-keyhole': '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  'link-2': '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  factory: '<path d="M2 20V9l7 4V9l7 4V4h4v16H2Z"/><path d="M6 17h.01M10 17h.01M14 17h.01M17 8h.01"/>',
  'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"/><path d="M10 6h.01M14 6h.01M10 10h.01M14 10h.01M10 14h.01M14 14h.01M10 18h.01M14 18h.01"/>',
  'clipboard-list': '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3"/>',
  chart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx=".5"/><rect x="13" y="8" width="3" height="10" rx=".5"/><rect x="19" y="5" width="2" height="13" rx=".5"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M16 14h2"/><path d="M3 5l2-2h13"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
  'external-link': '<path d="M14 3h7v7M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'arrow-up': '<path d="m5 12 7-7 7 7M12 19V5"/>',
  'arrow-down': '<path d="m5 12 7 7 7-7M12 5v14"/>',
  'circle-alert': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  'layout-grid': '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>'
};

const state = {
  client: null,
  configured: false,
  isAdmin: false,
  currentUser: null,
  apps: [],
  selectedCategory: 'all',
  searchTerm: '',
  loading: false,
  demoMode: false
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function icon(name, extraClass = '') {
  const body = ICONS[name] || ICONS.grid;
  return `<svg class="${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
}
function setIcons(root = document) {
  $$('[data-icon]', root).forEach(el => { el.innerHTML = icon(el.dataset.icon); });
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function validHttpUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol);
  } catch { return false; }
}
function isConfigured() {
  return PORTAL_CONFIG.SUPABASE_URL.startsWith('https://') &&
    PORTAL_CONFIG.SUPABASE_ANON_KEY.length > 20 &&
    !PORTAL_CONFIG.SUPABASE_URL.includes('PASTE_') &&
    !PORTAL_CONFIG.SUPABASE_ANON_KEY.includes('PASTE_');
}
function formatToday() {
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
}
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  toast.innerHTML = `${icon(type === 'error' ? 'circle-alert' : 'check')}<span>${escapeHtml(message)}</span>`;
  $('#toastRegion').append(toast);
  window.setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateY(7px)'; window.setTimeout(() => toast.remove(), 220); }, 3200);
}
function setButtonBusy(button, busy, busyText = 'Memproses...') {
  if (!button) return;
  if (busy) {
    button.dataset.originalHtml = button.innerHTML;
    button.disabled = true;
    button.innerHTML = `<span class="loader" style="width:14px;height:14px;border-width:2px"></span><span>${busyText}</span>`;
  } else {
    button.disabled = false;
    if (button.dataset.originalHtml) button.innerHTML = button.dataset.originalHtml;
  }
}
function openDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog && !dialog.open) dialog.showModal();
}
function closeDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog?.open) dialog.close();
}

function renderStats(apps) {
  const active = apps.filter(app => app.is_active !== false);
  $('#totalApps').textContent = apps.length;
  $('#totalCategories').textContent = new Set(active.map(app => app.category || 'Lainnya')).size;
  $('#activeApps').textContent = active.length;
  $('#allCount').textContent = active.length;
}
function getVisibleApps() {
  return state.apps.filter(app => {
    const matchesCategory = state.selectedCategory === 'all' || (app.category || 'Lainnya') === state.selectedCategory;
    const searchable = `${app.title || ''} ${app.description || ''} ${app.category || ''}`.toLowerCase();
    const matchesSearch = searchable.includes(state.searchTerm.toLowerCase());
    const visibleToPublic = state.isAdmin || app.is_active !== false;
    return matchesCategory && matchesSearch && visibleToPublic;
  });
}
function renderFilters() {
  const activeApps = state.apps.filter(app => state.isAdmin || app.is_active !== false);
  const categories = [...new Set(activeApps.map(app => app.category || 'Lainnya'))].sort((a,b) => a.localeCompare(b, 'id'));
  if (state.selectedCategory !== 'all' && !categories.includes(state.selectedCategory)) state.selectedCategory = 'all';
  const filters = [{ name: 'Semua', key: 'all', count: activeApps.length }, ...categories.map(name => ({ name, key: name, count: activeApps.filter(app => (app.category || 'Lainnya') === name).length }))];
  $('#filterRow').innerHTML = filters.map(filter => `<button class="filter-chip ${state.selectedCategory === filter.key ? 'active' : ''}" type="button" data-category="${escapeHtml(filter.key)}">${escapeHtml(filter.name)} <span>${filter.count}</span></button>`).join('');
}
function renderCard(app, index) {
  const accent = ['blue','violet','mint','amber','rose'].includes(app.accent) ? app.accent : 'blue';
  const status = app.is_active === false ? '<span class="app-status inactive">Nonaktif</span>' : '<span class="app-status">Aktif</span>';
  const adminActions = state.isAdmin ? `<div class="card-admin-actions">
      <button class="icon-action" type="button" data-action="up" data-id="${escapeHtml(app.id)}" title="Pindah ke atas" aria-label="Pindah ke atas">${icon('arrow-up')}</button>
      <button class="icon-action" type="button" data-action="down" data-id="${escapeHtml(app.id)}" title="Pindah ke bawah" aria-label="Pindah ke bawah">${icon('arrow-down')}</button>
      <button class="icon-action" type="button" data-action="edit" data-id="${escapeHtml(app.id)}" title="Edit aplikasi" aria-label="Edit aplikasi">${icon('edit')}</button>
      <button class="icon-action danger" type="button" data-action="delete" data-id="${escapeHtml(app.id)}" title="Hapus aplikasi" aria-label="Hapus aplikasi">${icon('trash')}</button>
    </div>` : '';
  const canOpen = validHttpUrl(app.url || '') && app.is_active !== false;
  const openLink = canOpen
    ? `<a class="open-app-link" href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer">Buka aplikasi ${icon('external-link')}</a>`
    : `<span class="open-app-link" style="opacity:.55;cursor:default" aria-label="URL belum tersedia">${app.is_active === false ? 'Tidak ditampilkan' : 'URL belum diatur'}</span>`;
  return `<article class="app-card accent-${accent}" style="animation-delay:${Math.min(index * 45, 270)}ms">
    <div class="app-card-top"><div class="app-logo">${icon(app.icon || 'grid')}</div><div class="app-card-menu">${state.isAdmin ? status : ''}${adminActions}</div></div>
    <h3 title="${escapeHtml(app.title)}">${escapeHtml(app.title)}</h3>
    <p>${escapeHtml(app.description || 'Akses aplikasi melalui portal HR Management.')}</p>
    <div class="app-card-bottom"><span class="app-category">${escapeHtml(app.category || 'Lainnya')}</span>${openLink}</div>
  </article>`;
}
function renderApps() {
  const grid = $('#appsGrid');
  const apps = getVisibleApps();
  if (!apps.length) {
    const hasApps = state.apps.some(app => state.isAdmin || app.is_active !== false);
    const title = state.searchTerm ? 'Aplikasi tidak ditemukan' : hasApps ? 'Tidak ada aplikasi pada kategori ini' : 'Belum ada aplikasi terdaftar';
    const description = state.searchTerm ? 'Coba gunakan kata kunci lain atau pilih kategori yang berbeda.' : state.isAdmin ? 'Tambahkan aplikasi pertama agar pengunjung dapat mengaksesnya dari dashboard ini.' : 'Daftar aplikasi akan tampil di sini setelah Admin menambahkannya.';
    grid.innerHTML = `<div class="empty-state"><span class="empty-state-icon">${icon('layout-grid')}</span><strong>${title}</strong><p>${description}</p>${state.isAdmin && !state.searchTerm ? '<button class="empty-cta" type="button" id="emptyAddBtn">+ Tambah aplikasi pertama</button>' : ''}</div>`;
    $('#emptyAddBtn')?.addEventListener('click', () => openAppForm());
  } else {
    grid.innerHTML = apps.map(renderCard).join('');
  }
  const totalVisible = state.apps.filter(app => state.isAdmin || app.is_active !== false).length;
  $('#resultsCaption').textContent = `Menampilkan ${apps.length} dari ${totalVisible} aplikasi`;
  renderStats(state.apps.filter(app => state.isAdmin || app.is_active !== false));
  setIcons(grid);
}
function renderAll() {
  document.body.classList.toggle('is-admin', state.isAdmin);
  $('#adminButtonLabel').textContent = state.isAdmin ? 'Keluar Admin' : 'Login Admin';
  $('#adminLoginBtn .button-icon').innerHTML = icon(state.isAdmin ? 'shield-check' : 'shield-user');
  $('#addAppBtn').classList.toggle('hidden', !state.isAdmin);
  renderFilters();
  renderApps();
}

async function loadApps() {
  if (!state.configured || !state.client) {
    state.demoMode = true;
    state.isAdmin = false;
    state.apps = DEMO_APPS.map(app => ({ ...app }));
    renderAll();
    $('#resultsCaption').textContent = 'Pratinjau desain — hubungkan database untuk memuat data portal sebenarnya.';
    return;
  }
  state.loading = true;
  $('#appsGrid').innerHTML = `<div class="loading-state"><span class="loader"></span><span>Memuat daftar aplikasi...</span></div>`;
  const { data, error } = await state.client.from('portal_apps').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
  state.loading = false;
  if (error) {
    console.error('Gagal memuat aplikasi:', error);
    $('#appsGrid').innerHTML = `<div class="empty-state"><span class="empty-state-icon">${icon('circle-alert')}</span><strong>Data portal belum dapat dimuat</strong><p>Periksa koneksi database dan kebijakan akses tabel portal_apps.</p></div>`;
    return;
  }
  state.demoMode = false;
  state.apps = data || [];
  renderAll();
}

async function checkAdmin(user) {
  if (!user || !state.client) return false;
  const { data, error } = await state.client.rpc('is_portal_admin');
  if (error) {
    console.error('Pemeriksaan admin gagal:', error);
    return false;
  }
  return data === true;
}
async function handleAuthState(session) {
  state.currentUser = session?.user || null;
  if (!state.currentUser) {
    state.isAdmin = false;
    renderAll();
    return;
  }
  const authorized = await checkAdmin(state.currentUser);
  if (!authorized) {
    state.isAdmin = false;
    await state.client.auth.signOut();
    $('#loginError').textContent = 'Akun berhasil dikenali, tetapi belum memiliki hak Admin portal.';
    openDialog('loginDialog');
    renderAll();
    return;
  }
  state.isAdmin = true;
  closeDialog('loginDialog');
  renderAll();
  await loadApps();
  showToast('Login Admin berhasil. Mode pengelolaan aktif.');
}

function openAppForm(app = null) {
  $('#appForm').reset();
  $('#appId').value = app?.id || '';
  $('#appTitle').value = app?.title || '';
  $('#appUrl').value = app?.url || '';
  $('#appDescription').value = app?.description || '';
  $('#appCategory').value = app?.category || 'Operasional';
  $('#appIcon').value = app?.icon || 'grid';
  $('#appAccent').value = app?.accent || 'blue';
  $('#appActive').checked = app?.is_active !== false;
  $('#appDialogTitle').textContent = app ? 'Edit aplikasi' : 'Tambah aplikasi';
  $('#saveAppBtn').querySelector('span').textContent = app ? 'Simpan perubahan' : 'Simpan aplikasi';
  $('#appFormError').textContent = '';
  openDialog('appDialog');
}
async function saveApp(event) {
  event.preventDefault();
  if (!state.isAdmin || !state.client) return;
  const id = $('#appId').value;
  const title = $('#appTitle').value.trim();
  const url = $('#appUrl').value.trim();
  if (!title) { $('#appFormError').textContent = 'Nama aplikasi wajib diisi.'; return; }
  if (!validHttpUrl(url)) { $('#appFormError').textContent = 'URL harus berupa alamat http:// atau https:// yang valid.'; return; }
  const payload = {
    title,
    url,
    description: $('#appDescription').value.trim(),
    category: $('#appCategory').value,
    icon: $('#appIcon').value,
    accent: $('#appAccent').value,
    is_active: $('#appActive').checked,
    updated_at: new Date().toISOString()
  };
  const button = $('#saveAppBtn');
  setButtonBusy(button, true, 'Menyimpan...');
  let result;
  if (id) result = await state.client.from('portal_apps').update(payload).eq('id', id);
  else {
    const maxOrder = state.apps.reduce((max, app) => Math.max(max, Number(app.sort_order) || 0), 0);
    result = await state.client.from('portal_apps').insert({ ...payload, sort_order: maxOrder + 10 });
  }
  setButtonBusy(button, false);
  if (result.error) {
    console.error('Gagal menyimpan aplikasi:', result.error);
    $('#appFormError').textContent = result.error.message.includes('row-level security') ? 'Akses ditolak. Pastikan akun Anda terdaftar sebagai Admin portal.' : `Gagal menyimpan: ${result.error.message}`;
    return;
  }
  closeDialog('appDialog');
  await loadApps();
  showToast(id ? 'Informasi aplikasi berhasil diperbarui.' : 'Aplikasi baru berhasil ditambahkan.');
}
async function deleteApp(id) {
  const app = state.apps.find(item => String(item.id) === String(id));
  if (!app || !state.isAdmin) return;
  if (!window.confirm(`Hapus card "${app.title}" dari portal?`)) return;
  const { error } = await state.client.from('portal_apps').delete().eq('id', id);
  if (error) { showToast(`Gagal menghapus aplikasi: ${error.message}`, 'error'); return; }
  await loadApps();
  showToast('Card aplikasi berhasil dihapus.');
}
async function moveApp(id, direction) {
  if (!state.isAdmin) return;
  const ordered = [...state.apps].sort((a,b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const index = ordered.findIndex(app => String(app.id) === String(id));
  const target = index + direction;
  if (index < 0 || target < 0 || target >= ordered.length) return;
  [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
  const updates = ordered.map((app, i) => state.client.from('portal_apps').update({ sort_order: (i + 1) * 10 }).eq('id', app.id));
  const results = await Promise.all(updates);
  const failed = results.find(result => result.error);
  if (failed) { showToast(`Urutan belum tersimpan: ${failed.error.message}`, 'error'); return; }
  await loadApps();
  showToast('Urutan aplikasi diperbarui.');
}

async function onAdminButton() {
  if (state.isAdmin) {
    const { error } = await state.client.auth.signOut();
    if (error) { showToast(`Gagal keluar: ${error.message}`, 'error'); return; }
    state.currentUser = null;
    state.isAdmin = false;
    await loadApps();
    showToast('Anda telah keluar dari akun Admin.');
    return;
  }
  $('#loginError').textContent = '';
  if (!state.configured) {
    $('#loginError').textContent = 'Database belum dikonfigurasi. Isi SUPABASE_URL dan SUPABASE_ANON_KEY di bagian atas app.js, lalu siapkan tabel sesuai file SQL setup.';
  }
  openDialog('loginDialog');
  $('#loginEmail').focus();
}
async function submitLogin(event) {
  event.preventDefault();
  $('#loginError').textContent = '';
  if (!state.configured || !state.client) {
    $('#loginError').textContent = 'Koneksi database belum diatur. Ikuti langkah setup Supabase pada paket file.';
    return;
  }
  const email = $('#loginEmail').value.trim();
  const password = $('#loginPassword').value;
  const button = $('#loginSubmit');
  setButtonBusy(button, true, 'Memverifikasi...');
  const { data, error } = await state.client.auth.signInWithPassword({ email, password });
  setButtonBusy(button, false);
  if (error) {
    $('#loginError').textContent = 'Login gagal. Periksa email dan password Admin Anda.';
    return;
  }
  const authorized = await checkAdmin(data.user);
  if (!authorized) {
    await state.client.auth.signOut();
    $('#loginError').textContent = 'Akun ini belum terdaftar sebagai Admin HR Management.';
    return;
  }
  state.currentUser = data.user;
  state.isAdmin = true;
  closeDialog('loginDialog');
  await loadApps();
  showToast('Login Admin berhasil.');
}

function setupNavigation() {
  $$('.nav-link').forEach(link => link.addEventListener('click', () => {
    $$('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    closeMobileMenu();
  }));
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    $$('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.nav === visible.target.id));
  }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .2, .5] });
  ['dashboard','applications'].forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
}
function closeMobileMenu() {
  $('#sidebar').classList.remove('open');
  $('#mobileBackdrop').classList.remove('show');
  $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
}
function setupEvents() {
  $('#adminLoginBtn').addEventListener('click', onAdminButton);
  $('#loginForm').addEventListener('submit', submitLogin);
  $('#appForm').addEventListener('submit', saveApp);
  $('#addAppBtn').addEventListener('click', () => openAppForm());
  $('#searchInput').addEventListener('input', event => { state.searchTerm = event.target.value.trim(); renderApps(); });
  $('#filterRow').addEventListener('click', event => {
    const chip = event.target.closest('[data-category]');
    if (!chip) return;
    state.selectedCategory = chip.dataset.category;
    renderFilters();
    renderApps();
  });
  $('#appsGrid').addEventListener('click', event => {
    const action = event.target.closest('[data-action]');
    if (!action) return;
    const id = action.dataset.id;
    if (action.dataset.action === 'edit') openAppForm(state.apps.find(app => String(app.id) === String(id)));
    if (action.dataset.action === 'delete') deleteApp(id);
    if (action.dataset.action === 'up') moveApp(id, -1);
    if (action.dataset.action === 'down') moveApp(id, 1);
  });
  $$('[data-close]').forEach(button => button.addEventListener('click', () => closeDialog(button.dataset.close)));
  ['loginDialog','appDialog'].forEach(id => {
    const dialog = document.getElementById(id);
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  });
  $('#togglePassword').addEventListener('click', () => {
    const input = $('#loginPassword');
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    $('#togglePassword').innerHTML = icon(visible ? 'eye-off' : 'eye');
  });
  $('#mobileMenuBtn').addEventListener('click', () => {
    const open = !$('#sidebar').classList.contains('open');
    $('#sidebar').classList.toggle('open', open);
    $('#mobileBackdrop').classList.toggle('show', open);
    $('#mobileMenuBtn').setAttribute('aria-expanded', String(open));
  });
  $('#mobileBackdrop').addEventListener('click', closeMobileMenu);
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      $('#searchInput').focus();
    }
  });
}

async function init() {
  setIcons();
  $('#todayLabel').textContent = formatToday();
  $('#yearNow').textContent = new Date().getFullYear();
  setupEvents();
  setupNavigation();
  state.configured = isConfigured() && Boolean(window.supabase?.createClient);
  if (state.configured) {
    state.client = window.supabase.createClient(PORTAL_CONFIG.SUPABASE_URL, PORTAL_CONFIG.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    const { data: { session } } = await state.client.auth.getSession();
    if (session?.user) {
      state.currentUser = session.user;
      state.isAdmin = await checkAdmin(session.user);
      if (!state.isAdmin) await state.client.auth.signOut();
    }
    state.client.auth.onAuthStateChange((_event, sessionNow) => {
      window.setTimeout(() => {
        const user = sessionNow?.user || null;
        if (!user) {
          state.currentUser = null;
          state.isAdmin = false;
          loadApps();
        } else {
          state.currentUser = user;
          checkAdmin(user).then(async authorized => {
            state.isAdmin = authorized;
            if (!authorized) await state.client.auth.signOut();
            else { renderAll(); await loadApps(); }
          });
        }
      }, 0);
    });
  }
  await loadApps();
  if (state.demoMode) {
    const note = document.createElement('div');
    note.className = 'demo-banner';
  }
}

document.addEventListener('DOMContentLoaded', init);
