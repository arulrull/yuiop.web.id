(() => {
  "use strict";

  const installIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const icons = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };

  const style = document.createElement("style");
  style.textContent = `
    :root { --pwa-nav-height: 68px; }
    .pwa-install {
      display:inline-flex;align-items:center;justify-content:center;gap:.4rem;
      border:0;border-radius:999px;padding:.55rem .9rem;background:var(--ac);
      color:#fff;font-family:inherit;font-size:.78rem;font-weight:600;cursor:pointer;white-space:nowrap;
      box-shadow:0 3px 10px rgba(15,118,110,.18)
    }
    .pwa-install svg { width:17px;height:17px }
    .pwa-bottom-nav { display:none }
    .pwa-guide {
      position:fixed;inset:auto 12px calc(12px + env(safe-area-inset-bottom,0px));
      z-index:1000;max-width:480px;margin:auto;padding:20px;border:1px solid var(--line);
      border-radius:22px;background:var(--bg);color:var(--tx);
      box-shadow:0 18px 60px rgba(0,0,0,.22)
    }
    .pwa-guide[hidden] { display:none }
    .pwa-guide h2 { font-size:1.1rem;margin:0 0 8px }
    .pwa-guide p { margin:0 0 14px;color:var(--mut);font-size:.9rem }
    .pwa-guide button { border:0;border-radius:12px;padding:10px 16px;background:var(--ac);color:white;font-family:inherit;font-size:.9rem;font-weight:600 }
    @media (max-width:860px) {
      body { padding-bottom:calc(var(--pwa-nav-height) + env(safe-area-inset-bottom,0px) + 18px) }
      header { top:0 }
      header nav.w { height:58px;gap:10px }
      #burger,#menu { display:none !important }
      .pwa-install { margin-left:auto;padding:.55rem .8rem }
      .hero { padding:1.4rem 0 .25rem;gap:1.25rem }
      .hero h1 { font-size:clamp(1.8rem,7vw,2.35rem);letter-spacing:-.04em }
      .hero p { margin:.8rem 0 1.1rem;font-size:.93rem }
      .hero .ph { aspect-ratio:5/4;object-fit:cover }
      .sec { margin-top:2.5rem }
      h2 { font-size:1.3rem }
      .grid,.cats { gap:.75rem;grid-template-columns:repeat(2,minmax(0,1fr)) }
      .g3,.g2 { gap:.85rem }
      .card { border-radius:14px }
      .card .ph { aspect-ratio:1/1;object-fit:cover }
      .cb { padding:.75rem;gap:.3rem }
      .cb h3 { font-size:.9rem }
      .cb p { font-size:.78rem }
      .cb .btn { width:100%;padding:.55rem .6rem;font-size:.78rem }
      .pt { margin-top:1.5rem;font-size:1.65rem }
      .pd { gap:1rem;margin-top:1rem }
      .pd > div:first-child { grid-template-columns:repeat(2,minmax(0,1fr)) !important }
      .pd .ph { aspect-ratio:1/1;object-fit:cover }
      .art { margin:1.5rem auto 0 }
      .art h1 { font-size:1.7rem }
      .art .body p,.art .body li { font-size:.96rem }
      .pwa-bottom-nav {
        display:grid;grid-template-columns:repeat(5,1fr);align-items:center;
        position:fixed;z-index:90;left:0;right:0;bottom:0;
        padding:7px 8px calc(7px + env(safe-area-inset-bottom,0px));
        min-height:calc(var(--pwa-nav-height) + env(safe-area-inset-bottom,0px));
        background:color-mix(in srgb,var(--bg) 94%,transparent);
        border-top:1px solid var(--line);backdrop-filter:blur(18px);
        box-shadow:0 -8px 28px rgba(15,23,42,.07)
      }
      .pwa-bottom-nav a {
        display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
        min-width:0;color:var(--mut);font-size:.65rem;font-weight:600;text-decoration:none;
        position:relative;padding:3px 0
      }
      .pwa-bottom-nav a svg { width:21px;height:21px }
      .pwa-bottom-nav a[aria-current="page"] { color:var(--ac) }
      .pwa-bottom-nav a[aria-current="page"]::before {
        content:"";position:absolute;top:-7px;width:25px;height:3px;border-radius:9px;background:var(--ac)
      }
      .pwa-cart-count {
        position:absolute;top:-1px;left:calc(50% + 5px);min-width:16px;height:16px;
        padding:0 4px;border-radius:99px;background:#e11d48;color:#fff;
        font-size:.58rem;line-height:16px;text-align:center
      }
      footer { margin-top:3rem;padding-bottom:1rem }
      #fm,#lb { max-height:84vh }
    }
    @media (min-width:861px) {
      .pwa-install { font-size:.82rem }
      .pwa-bottom-nav { display:none !important }
    }
  `;
  document.head.appendChild(style);

  const nav = document.createElement("nav");
  nav.className = "pwa-bottom-nav";
  nav.setAttribute("aria-label", "Navigasi aplikasi");
  nav.innerHTML = [
    ["home", "#/", "Beranda"],
    ["grid", "#/produk", "Produk"],
    ["bag", "#/keranjang", "Keranjang"],
    ["book", "#/blog", "Blog"],
    ["user", "#/akun", "Akun"]
  ].map(([icon, href, label]) => `<a href="${href}" data-pwa-route="${href}">${icons[icon]}<span>${label}</span>${label === "Keranjang" ? '<b class="pwa-cart-count" id="pwa-cart-count" hidden>0</b>' : ""}</a>`).join("");
  document.body.appendChild(nav);

  const installButton = document.createElement("button");
  installButton.type = "button";
  installButton.className = "pwa-install";
  installButton.id = "pwa-install";
  installButton.innerHTML = installIcon + "<span>Install App</span>";
  const headerNav = document.querySelector("header nav");
  if (headerNav) headerNav.insertBefore(installButton, document.querySelector("#burger"));

  const guide = document.createElement("section");
  guide.className = "pwa-guide";
  guide.hidden = true;
  guide.setAttribute("role", "dialog");
  guide.setAttribute("aria-modal", "true");
  guide.setAttribute("aria-labelledby", "pwa-guide-title");
  guide.innerHTML = '<h2 id="pwa-guide-title">Instal YUIOP di perangkat</h2><p id="pwa-guide-copy"></p><button type="button" id="pwa-guide-close">Mengerti</button>';
  document.body.appendChild(guide);

  let installPrompt = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  const showGuide = () => {
    const copy = document.getElementById("pwa-guide-copy");
    copy.textContent = isIOS
      ? 'Di Safari, tekan tombol Bagikan, lalu pilih "Add to Home Screen" dan tekan "Add".'
      : 'Buka menu browser (⋮), lalu pilih "Install app" atau "Tambahkan ke layar utama".';
    guide.hidden = false;
  };
  document.getElementById("pwa-guide-close").addEventListener("click", () => { guide.hidden = true; });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.querySelector("span").textContent = "Install App";
  });

  installButton.addEventListener("click", async () => {
    if (isStandalone) {
      installButton.querySelector("span").textContent = "Sudah terpasang";
      return;
    }
    if (!installPrompt) {
      showGuide();
      return;
    }
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    installButton.querySelector("span").textContent = "Terpasang";
  });

  const updateNavigation = () => {
    const hash = location.hash || "#/";
    nav.querySelectorAll("a[data-pwa-route]").forEach((link) => {
      const route = link.dataset.pwaRoute;
      const active = route === "#/" ? hash === "#/" || hash === "" : hash === route || hash.startsWith(route + "/");
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const cartCount = (() => {
      try { return JSON.parse(localStorage.getItem("cart") || "[]").reduce((sum, item) => sum + Number(item.jumlah || 0), 0); }
      catch (_) { return 0; }
    })();
    const badge = document.getElementById("pwa-cart-count");
    if (badge) {
      badge.textContent = cartCount > 99 ? "99+" : String(cartCount);
      badge.hidden = cartCount < 1;
    }
  };

  window.addEventListener("hashchange", updateNavigation);
  window.addEventListener("storage", updateNavigation);
  document.addEventListener("change", () => setTimeout(updateNavigation, 0));
  document.addEventListener("click", () => setTimeout(updateNavigation, 0));
  updateNavigation();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js", { scope: "/" })
        .catch((error) => console.error("YUIOP PWA: service worker gagal didaftarkan", error));
    });
  }
})();