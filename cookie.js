/* =========================================================================
   Banner dei cookie, Pixel di Meta e mappa di Google
   Sito di Paola Morosini · lifting manuale del viso
   -------------------------------------------------------------------------
   PIXEL DI META: quando c'è l'ID, incollarlo tra le virgolette qui sotto,
   ad esempio  var PIXEL_ID = '123456789012345';
   Finché resta vuoto, il Pixel non parte.
   ========================================================================= */
var PIXEL_ID = '';

(function () {
  var CHIAVE = 'pm-consenso';      // dove si salva la scelta, nel browser del visitatore
  var DURATA_GIORNI = 180;         // dopo 6 mesi il banner si ripropone

  /* ---------- stile del banner e della mappa bloccata ---------- */
  var css = ''
    + '.ck{position:fixed;left:14px;right:14px;bottom:14px;z-index:80;max-width:470px;background:#fff;color:#22343A;'
    + 'border-radius:18px;padding:18px 20px 18px;box-shadow:0 18px 44px rgba(3,71,82,.28),0 2px 8px rgba(3,71,82,.10);'
    + 'font-family:Manrope,sans-serif;opacity:0;transform:translateY(14px);transition:opacity .3s,transform .3s}'
    + '.ck.vis{opacity:1;transform:none}'
    + '.ck-top{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;margin:0 0 14px}'
    + '.ck-cane{width:96px;height:auto;display:block;transform:rotate(-6deg);filter:drop-shadow(0 4px 8px rgba(3,71,82,.18))}'
    + '.ck-top .ck-tit{margin:0 0 6px}.ck-top .ck-txt{margin:0}'
    + '.ck-tit{font-family:Montserrat,sans-serif;font-weight:600;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#1F7A85;margin:0 0 8px}'
    + '.ck-txt{font-size:14px;line-height:1.5;margin:0 0 14px}'
    + '.ck-txt a{color:#034752;font-weight:700;text-underline-offset:3px}'
    + '.ck-btn{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
    + '.ck-btn button{font-family:Montserrat,sans-serif;font-weight:600;font-size:12.5px;letter-spacing:1.2px;text-transform:uppercase;'
    + 'padding:13px 10px;border-radius:40px;cursor:pointer;border:1.5px solid #034752}'
    + '.ck-btn .ck-no{background:#fff;color:#034752}'
    + '.ck-btn .ck-si{background:#034752;color:#fff}'
    + '@media (min-width:900px){.ck{left:32px;right:auto;bottom:32px}}'
    + '.mappa-blocco{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;'
    + 'gap:14px;padding:24px 28px;background:#e6ecea;font-family:Manrope,sans-serif;color:#22343A}'
    + '.mappa-blocco p{font-size:14.5px;line-height:1.5;margin:0;max-width:26em}'
    + '.mappa-blocco button{font-family:Montserrat,sans-serif;font-weight:600;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;'
    + 'padding:13px 24px;border-radius:40px;border:0;background:#034752;color:#fff;cursor:pointer}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- scelta salvata ---------- */
  function leggi() {
    try {
      var c = JSON.parse(localStorage.getItem(CHIAVE));
      if (c && (Date.now() - c.t) < DURATA_GIORNI * 864e5) return c.v;
    } catch (e) {}
    return null;
  }
  function salva(v) {
    try { localStorage.setItem(CHIAVE, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  /* ---------- Pixel di Meta (solo con consenso e con l'ID) ---------- */
  function caricaPixel() {
    if (!PIXEL_ID || window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  // Ogni clic su WhatsApp o sul telefono diventa l'evento "Contact" del Pixel
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.fbq) return;
    var h = a.getAttribute('href');
    if (h.indexOf('wa.me') > -1) fbq('track', 'Contact', { content_name: 'WhatsApp' });
    else if (h.indexOf('tel:') === 0) fbq('track', 'Contact', { content_name: 'Telefono' });
  });

  function cancellaCookieMeta() {
    ['_fbp', '_fbc'].forEach(function (n) {
      var dom = location.hostname.split('.').slice(-2).join('.');
      document.cookie = n + '=; Max-Age=0; path=/';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + dom;
    });
  }

  /* ---------- mappa di Google (solo con consenso o su richiesta) ---------- */
  function mostraMappa(box) {
    if (box.querySelector('iframe')) return;
    var f = document.createElement('iframe');
    f.src = box.getAttribute('data-src');
    f.title = box.getAttribute('data-titolo') || 'Mappa';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    box.innerHTML = '';
    box.appendChild(f);
  }
  function mostraMappe() {
    document.querySelectorAll('.mappa[data-src]').forEach(mostraMappa);
  }
  document.querySelectorAll('.mappa[data-src] .mappa-mostra').forEach(function (b) {
    b.addEventListener('click', function () { mostraMappa(b.closest('.mappa')); });
  });

  /* ---------- banner ---------- */
  var banner;
  function apriBanner() {
    if (banner) { banner.classList.add('vis'); return; }
    banner = document.createElement('div');
    banner.className = 'ck';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Preferenze cookie');
    banner.innerHTML =
      '<div class="ck-top"><img class="ck-cane" src="img/cane-sticker.png" alt="">' +
      '<div><p class="ck-tit">Cookie?</p>' +
      '<p class="ck-txt">Utilizziamo le tue informazioni per tracciamenti Meta e Google. <a href="privacy.html">Privacy</a></p></div></div>' +
      '<div class="ck-btn"><button type="button" class="ck-no">Rifiuta</button><button type="button" class="ck-si">Accetta</button></div>';
    document.body.appendChild(banner);
    banner.querySelector('.ck-si').addEventListener('click', function () { scegli('si'); });
    banner.querySelector('.ck-no').addEventListener('click', function () { scegli('no'); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { banner.classList.add('vis'); }); });
  }
  function chiudiBanner() { if (banner) banner.classList.remove('vis'); setTimeout(function () { if (banner && !banner.classList.contains('vis')) { banner.remove(); banner = null; } }, 350); }

  function scegli(v) {
    var prima = leggi();
    salva(v);
    chiudiBanner();
    if (v === 'si') { caricaPixel(); mostraMappe(); }
    else if (prima === 'si') { cancellaCookieMeta(); location.reload(); }
  }

  // link "Preferenze cookie" nel piè di pagina
  document.querySelectorAll('.ck-apri').forEach(function (l) {
    l.addEventListener('click', function (e) { e.preventDefault(); apriBanner(); });
  });

  /* ---------- all'apertura della pagina ---------- */
  var scelta = leggi();
  if (scelta === 'si') { caricaPixel(); mostraMappe(); }
  else if (scelta === null) { apriBanner(); }
})();
