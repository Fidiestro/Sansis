// Menú único del sitio de Sanse. Todas las páginas públicas lo cargan, así que
// para cambiar el menú en todo el sitio solo hay que editar este archivo.
(function () {
  'use strict';
  var LINKS = [
    ['Productos', 'index.html#productos'],
    ['Socios', 'index.html#hoy'],
    ['Mercados', 'index.html#mercados'],
    ['Transparencia', 'index.html#transparencia'],
    ['COPe', 'cope.html'],
    ['Fondo DGP', 'dgp.html'],
    ['Comunidad', 'index.html#comunidad']
  ];
  var APP = ['Ir a la app', 'app.html'];

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var onIndex = page === 'index.html' || page === '';

  var css = '' +
    '.sn{display:block;padding:16px 0;font-family:Inter,system-ui,sans-serif;line-height:1.4;-webkit-font-smoothing:antialiased}' +
    '.sn *{box-sizing:border-box}' +
    '.sn-w{max-width:1160px;margin:0 auto;padding:0 24px}' +
    '.sn-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;background:rgba(255,255,255,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid #ECECE8;border-radius:999px;padding:8px 8px 8px 18px}' +
    '.sn-logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:#0B0B0C}' +
    '.sn-logo i{width:30px;height:30px;border-radius:9px;background:#0B0B0C;display:inline-flex;align-items:center;justify-content:center}' +
    '.sn-logo img{height:19px;width:auto}' +
    '.sn-logo b{font-family:"Inter Tight",Inter,sans-serif;font-weight:700;font-size:19px;letter-spacing:-.02em}' +
    '.sn-links{display:flex;gap:2px}' +
    '.sn-links a{display:inline-flex;align-items:center;padding:0 13px;min-height:40px;border-radius:999px;color:#3C3C40;text-decoration:none;font-size:15px;white-space:nowrap}' +
    '.sn-links a:hover,.sn-links a[aria-current="page"]{background:#EFEFEC;color:#0B0B0C}' +
    '.sn-app{display:inline-flex;align-items:center;gap:8px;background:#0B0B0C;color:#fff!important;text-decoration:none;font-weight:600;font-size:15px;padding:0 20px;min-height:44px;border-radius:999px;white-space:nowrap}' +
    '.sn-app:hover{background:#2A2A2E}' +
    '.sn-app span{color:#C9A84C}' +
    '.sn-burger{display:none;width:44px;height:44px;border-radius:999px;border:1px solid #ECECE8;background:#fff;cursor:pointer;align-items:center;justify-content:center}' +
    '.sn-mob{display:none;margin-top:8px;background:#fff;border:1px solid #ECECE8;border-radius:22px;padding:8px}' +
    '.sn-mob a{display:block;padding:12px 14px;border-radius:14px;color:#0B0B0C;text-decoration:none;font-size:16px}' +
    '.sn-mob a:hover{background:#F2F2EF}' +
    '.sn-mob a.sn-app{display:flex;justify-content:center;margin-top:6px;color:#fff}' +
    '.sn.open .sn-mob{display:block}' +
    '@media (max-width:1020px){.sn-links,.sn-bar>.sn-app{display:none}.sn-burger{display:inline-flex}}';

  function link(label, href) {
    var a = document.createElement('a');
    a.textContent = label;
    a.href = onIndex && href.indexOf('index.html#') === 0 ? href.slice(10) : href;
    var file = href.split('#')[0];
    if (file === page && href.indexOf('#') < 0) a.setAttribute('aria-current', 'page');
    return a;
  }
  function appBtn() {
    var a = document.createElement('a');
    a.className = 'sn-app'; a.href = APP[1];
    a.append(APP[0] + ' ');
    var s = document.createElement('span'); s.textContent = '→'; a.append(s);
    return a;
  }

  
  var host = document.createElement('div'); host.style.cssText = 'position:sticky;top:0;z-index:50;display:block';
  var root = host.attachShadow({ mode: 'open' });
  var style = document.createElement('style'); style.textContent = ':host{all:initial}' + css; root.append(style);
  var header = document.createElement('header'); header.className = 'sn';
  var w = document.createElement('div'); w.className = 'sn-w';
  var bar = document.createElement('div'); bar.className = 'sn-bar';

  var logo = document.createElement('a'); logo.className = 'sn-logo'; logo.href = 'index.html'; logo.setAttribute('aria-label', 'Sanse, inicio');
  var ic = document.createElement('i'); var img = document.createElement('img'); img.src = 'assets/logo-icon-white.png'; img.alt = ''; ic.append(img);
  var name = document.createElement('b'); name.textContent = 'Sanse';
  logo.append(ic, name);

  var nav = document.createElement('nav'); nav.className = 'sn-links'; nav.setAttribute('aria-label', 'Principal');
  var mob = document.createElement('div'); mob.className = 'sn-mob'; mob.id = 'sn-mob';
  LINKS.forEach(function (l) {
    nav.append(link(l[0], l[1]));
    var m = link(l[0], l[1]); m.onclick = function () { header.classList.remove('open'); }; mob.append(m);
  });
  mob.append(appBtn());

  var burger = document.createElement('button'); burger.className = 'sn-burger'; burger.type = 'button';
  burger.setAttribute('aria-label', 'Abrir menú'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-controls', 'sn-mob');
  burger.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  burger.onclick = function () { var o = header.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); };

  bar.append(logo, nav, appBtn(), burger);
  w.append(bar, mob); header.append(w); root.append(header);

  var slot = document.getElementById('site-nav');
  if (slot) slot.replaceWith(host); else document.body.prepend(host);
})();
