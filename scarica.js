// Collega i pulsanti all'ultima release pubblica. Nessuna chiave: se la chiamata fallisce restano i link alle release.
const API = 'https://api.github.com/repos/LeoNellus8915/Clauto/releases/latest';
const tipi = { win: /setup.*\.exe$/i, mac: /mac-arm64\.zip$/i, linux: /linux-amd64\.deb$/i };

// evidenzia la scheda del computer di chi guarda (su telefono nessuna)
const ua = navigator.userAgent;
const mio = /Windows/.test(ua) ? 'win' : /Macintosh/.test(ua) && navigator.maxTouchPoints < 2 ? 'mac' : /Linux/.test(ua) && !/Android/.test(ua) ? 'linux' : '';
if (mio) {
  document.getElementById(mio).classList.add('tuo');
  document.getElementById('guida-' + mio).open = true;
}

// apertura e chiusura fluide delle guide (un clic durante il movimento lo inverte)
const fermo = matchMedia('(prefers-reduced-motion: reduce)');
for (const d of document.querySelectorAll('details')) {
  const titolo = d.querySelector('summary');
  let moto;
  titolo.addEventListener('click', (e) => {
    if (fermo.matches || !d.animate) return;
    e.preventDefault();
    const da = d.offsetHeight;
    const apri = !d.open || d.classList.contains('chiude');
    moto?.cancel();
    d.classList.toggle('chiude', !apri);
    if (apri) d.open = true;
    const a = apri ? d.offsetHeight : titolo.offsetHeight + d.offsetHeight - d.clientHeight;
    moto = d.animate({ height: [da + 'px', a + 'px'] }, { duration: 280, easing: 'ease', fill: 'forwards' });
    moto.onfinish = () => {
      if (!apri) d.open = false;
      d.classList.remove('chiude');
      moto.cancel();
    };
  });
}

document.getElementById('copia').addEventListener('click', async (e) => {
  try {
    await navigator.clipboard.writeText(document.getElementById('riga').textContent);
    e.target.textContent = 'Copiata';
  } catch { e.target.textContent = 'Selezionala e copiala a mano'; }
});

(async () => {
  const info = document.getElementById('versione');
  try {
    const r = await fetch(API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(r.status);
    const rel = await r.json();
    for (const [id, test] of Object.entries(tipi)) {
      const file = rel.assets.find((a) => test.test(a.name));
      if (!file) continue;
      const scheda = document.getElementById(id);
      scheda.querySelector('.bottone').href = file.browser_download_url;
      scheda.querySelector('.peso').textContent = Math.round(file.size / 1048576) + ' MB';
    }
    const data = new Date(rel.published_at).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
    info.textContent = `Versione ${rel.tag_name.replace(/^v/, '')} · ${data}`;
  } catch {
    info.textContent = 'Non riesco a leggere l’ultima versione: i pulsanti aprono la pagina delle release.';
  }
})();
