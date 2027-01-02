// GANTI dengan Access Key dari web3forms.com (dikirim ke email kamu)
const ACCESS_KEY = '03c6de9f-6cd1-4035-9547-eb25461f4437';

document.head.insertAdjacentHTML('beforeend', `<style>
  .lapor-open { position:fixed; right:16px; bottom:calc(16px + env(safe-area-inset-bottom)); z-index:20;
    padding:.7rem 1.1rem; border:0; border-radius:999px; background:#ffb224; color:#0d1220; font-family:inherit; font-weight:700; font-size:.9rem; cursor:pointer; }
  .lapor { margin:auto; width:min(92vw,420px); padding:1.25rem; border:1px solid #26324d; border-radius:16px; background:#161f33; color:#f5f7fa; }
  .lapor::backdrop { background:rgba(0,0,0,.65); }
  .lapor label { display:block; margin-top:.8rem; font-size:.85rem; color:#a3aec2; }
  .lapor select, .lapor textarea { width:100%; margin-top:.3rem; padding:.65rem; border:1px solid #26324d; border-radius:10px; background:#0d1220; color:#f5f7fa; font:inherit; font-size:1rem; }
  .lapor-aksi { display:flex; gap:.6rem; margin-top:1rem; }
  .lapor-aksi button { flex:1; padding:.7rem; border:1px solid #26324d; border-radius:10px; background:none; color:inherit; font:inherit; cursor:pointer; }
  .lapor-aksi .kirim { background:#ffb224; border-color:#ffb224; color:#0d1220; font-weight:700; }
</style>`);

document.body.insertAdjacentHTML('beforeend', `
  <button type="button" class="lapor-open">Lapor bug</button>
  <dialog class="lapor">
    <form>
      <h2>Lapor bug</h2>
      <label>Script
        <select name="script" required><option value="">Pilih script</option></select>
      </label>
      <label>Laporan
        <textarea name="isi" rows="4" maxlength="500" required placeholder="Contoh: link unduhan tidak bisa dibuka"></textarea>
      </label>
      <p class="lapor-status" role="status"></p>
      <div class="lapor-aksi">
        <button type="button" class="batal">Batal</button>
        <button type="submit" class="kirim">Kirim</button>
      </div>
    </form>
  </dialog>`);

const dialog = document.querySelector('.lapor');
const form = dialog.querySelector('form');

// Daftar pilihan diambil otomatis dari const scripts di index.html
scripts.forEach(s => form.elements.script.add(new Option(`${s.title} (${s.gate})`)));

const status = dialog.querySelector('.lapor-status');
const kirim = dialog.querySelector('.kirim');

document.querySelector('.lapor-open').onclick = () => { status.textContent = ''; dialog.showModal(); };
dialog.querySelector('.batal').onclick = () => dialog.close();

form.onsubmit = async (e) => {
  e.preventDefault();
  kirim.disabled = true;
  status.textContent = 'Mengirim...';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: `Laporan bug: ${form.elements.script.value}`,
        script: form.elements.script.value,
        laporan: form.elements.isi.value.trim()
      })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    form.reset();
    status.textContent = 'Laporan terkirim. Terima kasih!';
  } catch {
    status.textContent = 'Gagal mengirim. Coba lagi nanti.';
  }
  kirim.disabled = false;
};
