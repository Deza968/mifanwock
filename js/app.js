/* Chifa MiFanWock — lógica de la página (sin dependencias, sin base de datos) */
(() => {
  const C = window.CONFIG, CARTA = window.CARTA;
  if (C.pedidos === false) document.documentElement.classList.add("sin-pedidos"); // oculta Agregar / Pedir / carrito
  // si una sección no está en la página, se usa un elemento vacío para que nada falle
  const $ = (s, el = document) => el.querySelector(s) || document.createElement("div");
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- idioma ---------------- */
  const T = {
    es: {
      "ld.wel": "¡Bienvenidos!", "ld.prep": "Preparando tu mesa…", "ld.ready": "¡Tu mesa está lista!", "ld.go": "Entrar 🐾", "ld.skip": "Saltar ›", "mus.tip": "🎵 Toca para escuchar",
      "nav.inv": "Invitación", "nav.menu": "Carta", "nav.gal": "Galería", "nav.visit": "Visítanos", "nav.qr": "QR",
      "hero.tag": "Sabores que unen culturas", "sl.k": "⭐ Recomendación de la casa", "sl.add": "🛒 Pedir", "im.k": "🎉 ¡Estás invitado!", "im.sub": "Conoce nuestros platos 🍜", "im.menu": "🍽️ Ver la carta", "c.title": "Nuestra carta", "c.sub": "Elige tu antojo favorito", "c.back": "← Volver a la carta", "c.see": "Ver", "c.dishes": "platos", "c.from": "desde", "c.cta": "🍽️ Ver la carta completa", "c.tip": "Toca ＋ para agregar a tu pedido 🐾", "menu.all": "Todo", "c.add": "Agregar", "c.fav": "Favorito", "im.inv": "💌 Ver invitación completa", "hero.inv": "🎉 Ver invitación", "hero.menu": "Ver la carta",
      "inv.title": "Gran Inauguración", "inv.lead": "Toca el sobre para abrir tu invitación", "inv.youare": "Estás invitado a la",
      "inv.rsvp": "✅ Confirmar asistencia", "inv.cal": "📅 Agendar", "inv.route": "📍 Cómo llegar", "inv.story": "🖼️ Descargar para estados",
      "inv.share": "Compártela con tu familia y amigos", "inv.copy": "Copiar link", "inv.more": "Más…",
      "cd.d": "días", "cd.h": "horas", "cd.m": "min", "cd.s": "seg", "cd.done": "¡Ya estamos abiertos! Te esperamos 🐾",
      "menu.title": "Nuestra carta", "menu.lead": "Toca ＋ para armar tu pedido y envíalo por WhatsApp",
      "menu.search": "Buscar plato…", "menu.empty": "No encontramos ese plato 😿", "menu.all": "Todo", "bk.open": "Toca para abrir la carta", "bk.inorder": "en tu pedido", "bk.cont": "continúa", "bk.hi": "Bienvenidos a nuestra carta", "bk.tip": "Elige una categoría o pasa la hoja →", "bk.end": "¡Gracias por elegirnos!",
      "del.btn": "🛵 Pedir por WhatsApp", "gal.title": "Galería", "visit.title": "Visítanos", "visit.hours": "Horario", "visit.sub": "Te esperamos con el wok encendido", "visit.route": "🧭 Cómo llegar", "nav.visit": "Ubícanos",
      "open": "● Abierto ahora", "closed": "● Cerrado ahora", "closedDay": "Cerrado",
      "qr.title": "Escanea la carta", "qr.text": "Escanea con la cámara de tu celular para ver la carta, la invitación y cómo llegar.", "qr.dl": "⬇️ Descargar QR",
      "soc.title": "Síguenos", "foot.thanks": "¡Gracias por elegirnos!",
      "cart.title": "Mi pedido 📝", "cart.fab": "Mi pedido", "cart.sub": "Muéstrale esta nota al mozo 🐾", "cart.del": "Delivery", "cart.pick": "Recojo en local",
      "cart.note": "Nota (ej. sin cebolla, referencia de dirección…)", "cart.send": "Enviar pedido por WhatsApp", "cart.clear": "Vaciar pedido",
      copied: "¡Link copiado! 📋", added: "Agregado 🐾",
      waHello: "¡Hola, Chifa MiFanWock! 🐾", waOrder: "Quiero hacer este pedido:", waMode: { delivery: "Modalidad: Delivery 🛵", recojo: "Modalidad: Recojo en local 🏮" },
      waNote: "Nota", waRsvp: "¡Hola! 🎉 Confirmo mi asistencia a la Gran Inauguración de Chifa MiFanWock. Somos __ personas.",
      waShare: "🎉 ¡Estás invitado a la Gran Inauguración de Chifa MiFanWock! 🐾🍜\nMira la invitación y la carta aquí:",
      at: "a las", marquee: ["Sabores que unen culturas", "美味相遇", "Gran Inauguración", "幸福相伴", "Delivery por WhatsApp", "いただきます"],
      story: ["ESTÁS INVITADO A LA", "GRAN INAUGURACIÓN"],
    },
    en: {
      "ld.wel": "Welcome!", "ld.prep": "Preparing your table…", "ld.ready": "Your table is ready!", "ld.go": "Come in 🐾", "ld.skip": "Skip ›", "mus.tip": "🎵 Tap to play music",
      "nav.inv": "Invitation", "nav.menu": "Menu", "nav.gal": "Gallery", "nav.visit": "Visit us", "nav.qr": "QR",
      "hero.tag": "Flavors that unite cultures", "sl.k": "⭐ House favorite", "sl.add": "🛒 Order", "im.k": "🎉 You're invited!", "im.sub": "Meet our dishes 🍜", "im.menu": "🍽️ See the menu", "c.title": "Our Menu", "c.sub": "Pick your favorite craving", "c.back": "← Back to the menu", "c.see": "See", "c.dishes": "dishes", "c.from": "from", "c.cta": "🍽️ See the full menu", "c.tip": "Tap ＋ to add to your order 🐾", "c.add": "Add", "c.fav": "Favorite", "im.inv": "💌 See full invitation", "hero.inv": "🎉 See invitation", "hero.menu": "See the menu",
      "inv.title": "Grand Opening", "inv.lead": "Tap the envelope to open your invitation", "inv.youare": "You're invited to our",
      "inv.rsvp": "✅ RSVP", "inv.cal": "📅 Add to calendar", "inv.route": "📍 Directions", "inv.story": "🖼️ Download for stories",
      "inv.share": "Share it with family and friends", "inv.copy": "Copy link", "inv.more": "More…",
      "cd.d": "days", "cd.h": "hours", "cd.m": "min", "cd.s": "sec", "cd.done": "We're open! See you soon 🐾",
      "menu.title": "Our Menu", "menu.lead": "Tap ＋ to build your order and send it on WhatsApp",
      "menu.search": "Search a dish…", "menu.empty": "We couldn't find that dish 😿", "menu.all": "All", "bk.open": "Tap to open the menu", "bk.inorder": "in your order", "bk.cont": "continued", "bk.hi": "Welcome to our menu", "bk.tip": "Pick a category or turn the page →", "bk.end": "Thank you for choosing us!",
      "del.btn": "🛵 Order on WhatsApp", "gal.title": "Gallery", "visit.title": "Visit us", "visit.hours": "Opening hours", "visit.sub": "The wok is on, come by", "visit.route": "🧭 Get directions", "nav.visit": "Find us",
      "open": "● Open now", "closed": "● Closed now", "closedDay": "Closed",
      "qr.title": "Scan the menu", "qr.text": "Scan with your phone camera to see the menu, the invitation and directions.", "qr.dl": "⬇️ Download QR",
      "soc.title": "Follow us", "foot.thanks": "Thank you for choosing us!",
      "cart.title": "My order 📝", "cart.fab": "My order", "cart.sub": "Show this note to the waiter 🐾", "cart.del": "Delivery", "cart.pick": "Pick up",
      "cart.note": "Note (e.g. no onion, address reference…)", "cart.send": "Send order on WhatsApp", "cart.clear": "Clear order",
      copied: "Link copied! 📋", added: "Added 🐾",
      waHello: "Hello Chifa MiFanWock! 🐾", waOrder: "I'd like to order:", waMode: { delivery: "Delivery 🛵", recojo: "Pick up 🏮" },
      waNote: "Note", waRsvp: "Hi! 🎉 I confirm my attendance to the Chifa MiFanWock Grand Opening. We are __ people.",
      waShare: "🎉 You're invited to the Chifa MiFanWock Grand Opening! 🐾🍜\nSee the invitation and menu here:",
      at: "at", marquee: ["Flavors that unite cultures", "美味相遇", "Grand Opening", "幸福相伴", "Delivery on WhatsApp", "いただきます"],
      story: ["YOU'RE INVITED TO OUR", "GRAND OPENING"],
    },
  };
  let lang = localStorage.getItem("mfw-lang") || ((navigator.language || "es").startsWith("en") ? "en" : "es");
  const t = (k) => T[lang][k] ?? T.es[k] ?? k;
  const L = (o) => (o ? o[lang] || o.es : "");
  const locale = () => (lang === "en" ? "en-US" : "es-PE");

  /* ---------------- utilidades ---------------- */
  const money = (n) => "S/ " + n.toFixed(2);
  const WAS = [].concat(C.whatsapp).map((n) => String(n).replace(/\D/g, "").replace(/^(?=9\d{8}$)/, "51"));
  const wa = (text, i = 0) => `https://wa.me/${WAS[i]}?text=${encodeURIComponent(text)}`;
  const siteUrl = () => location.href.split("#")[0].split("?")[0];
  const invUrl = () => siteUrl() + "#invitacion";
  const mapsUrl = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.mapaBusqueda)}`;
  const toast = (msg) => { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 1800); };
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ---------------- pantalla de carga ---------------- */
  const intro = $("#intro");
  let entered = false; const onEnter = [];
  const whenEntered = (fn) => (entered ? fn() : onEnter.push(fn));
  function startIntro() {
    const finish = () => {
      if (entered) return; entered = true;
      document.body.classList.remove("lock"); document.body.classList.add("loaded");
      sessionStorage.setItem("mfw-intro", "1");
      onEnter.forEach((f) => f());
    };
    // ya la vio en esta visita → entra directo
    if (sessionStorage.getItem("mfw-intro")) { const v = $("#ldVideo"); $$("source", v).forEach((x) => x.remove()); v.removeAttribute("poster"); v.load(); intro.classList.add("gone"); finish(); return; }
    document.body.classList.add("lock");
    const video = $("#ldVideo"), fill = $("#ldFill"), pct = $("#ldPct");
    const MIN = reduce ? 600 : 2600, t0 = performance.now();
    let pageReady = document.readyState === "complete", videoReady = false, done = false;
    addEventListener("load", () => (pageReady = true));
    video.addEventListener("canplaythrough", () => (videoReady = true), { once: true });
    setTimeout(() => (videoReady = true), 3500); // si el video tarda, no bloquear
    requestAnimationFrame(() => intro.classList.add("play"));
    video.preload = "auto";
    if (!reduce) video.play().catch(() => (videoReady = true));
    else videoReady = true;
    // el video está en bucle sin cortes mientras carga
    video.loop = true;
    (function tick() {
      const time = Math.min(1, (performance.now() - t0) / MIN);
      const real = (pageReady ? 0.5 : 0.25) + (videoReady ? 0.5 : 0.2);
      const p = Math.round(Math.min(time, real) * 100);
      fill.style.transform = `scaleX(${p / 100})`;
      pct.textContent = p < 100 ? `${t("ld.prep")} ${p}%` : t("ld.ready");
      if (p >= 100 && !done) { done = true; intro.classList.add("ready"); setTimeout(enter, 450); } // carga lista: entra solo
      if (!entered) requestAnimationFrame(tick);
    })();
    const enter = () => {
      if (intro.classList.contains("closing")) return;
      intro.classList.add("closing");
      setTimeout(() => { intro.classList.add("opening"); finish(); }, 560);
      setTimeout(() => { intro.classList.add("gone"); video.pause(); }, 1250);
    };
    $("#ldGo").onclick = enter;
    $("#ldSkip").onclick = enter;
  }
  /* ---------------- musica de fondo ----------------
     Suena desde que abre la pagina. Los navegadores no dejan sonar audio antes de que la
     persona toque algo: si lo bloquean, arranca solita al primer toque, clic o tecla. */
  (function musica() {
    const a = $("#bgm"), btn = $("#musicBtn");
    if (!a.isConnected || !C.musica || !C.musica.activa) { btn.hidden = true; return; }
    const VOL = C.musica.volumen ?? 0.35;
    localStorage.removeItem("mfw-music"); // antes se guardaba para siempre: se limpia
    let quiere = sessionStorage.getItem("mfw-music") !== "off"; // si la silencian, solo dura esta visita
    const tip = $("#musicTip");
    const pinta = () => { const on = quiere && !a.paused; btn.classList.toggle("on", on); tip.classList.toggle("show", quiere && a.paused); };
    const sube = () => { a.volume = 0; let v = 0; const f = setInterval(() => { v = Math.min(VOL, v + VOL / 20); a.volume = v; if (v >= VOL) clearInterval(f); }, 80); };
    const evs = ["pointerdown", "pointerup", "mousedown", "touchend", "click", "keydown"]; // los eventos que el navegador acepta como "toque"
    const toca = (e) => { if (!quiere || !a.paused || (e && e.target.closest && e.target.closest("#musicBtn"))) return; a.play().then(() => { sube(); pinta(); evs.forEach((e) => window.removeEventListener(e, toca, true)); }).catch(() => {}); };
    evs.forEach((e) => window.addEventListener(e, toca, { capture: true, passive: true }));
    btn.onclick = (e) => { e.stopPropagation(); quiere = !(quiere && !a.paused); sessionStorage.setItem("mfw-music", quiere ? "on" : "off");
      if (quiere) a.play().then(() => { sube(); pinta(); }).catch(pinta); else { a.pause(); pinta(); } };
    a.addEventListener("play", pinta); a.addEventListener("pause", pinta);
    document.addEventListener("visibilitychange", () => { if (document.hidden) a.pause(); else if (quiere) a.play().catch(() => {}); });
    toca(); pinta();
  })();
  $$(".brand span").forEach((s, i) => (s.style.animationDelay = 0.9 + i * 0.07 + "s"));

  /* ---------------- pétalos ---------------- */
  function petals() {
    if (reduce) return;
    const cv = $("#petals"), ctx = cv.getContext("2d");
    let W, H, P = [];
    const dpr = 1; // pétalos no necesitan alta resolución
    const resize = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; };
    resize(); addEventListener("resize", resize);
    const N = innerWidth < 600 ? 12 : 24;
    const mk = (y) => ({ x: Math.random() * W, y: y ?? -20, s: (6 + Math.random() * 8) * dpr, vy: (0.4 + Math.random() * 0.8) * dpr,
      vx: (Math.random() - 0.3) * 0.6 * dpr, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.04, w: Math.random() * 6, c: Math.random() < 0.7 ? "#e0382c" : "#f3d9c6" });
    for (let i = 0; i < N; i++) P.push(mk(Math.random() * H));
    let idle = false;
    (function loop() {
      // solo se dibujan mientras se ve la portada (más abajo se apagan)
      if (scrollY > innerHeight * 1.1) { if (!idle) { ctx.clearRect(0, 0, W, H); idle = true; } return setTimeout(() => requestAnimationFrame(loop), 300); }
      idle = false;
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.y += p.vy; p.w += 0.02; p.x += p.vx + Math.sin(p.w) * 0.5; p.r += p.vr;
        if (p.y > H + 20) Object.assign(p, mk());
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = 0.75; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55 * Math.abs(Math.cos(p.w)) + 1, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- nav ---------------- */
  function nav() {
    const navEl = $("#nav"), links = $("#navLinks"), burger = $("#burger");
    const onScroll = () => { navEl.classList.toggle("solid", scrollY > 40); document.documentElement.style.setProperty("--sy", Math.min(scrollY, 1200)); };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    burger.onclick = () => { links.classList.toggle("open"); burger.classList.toggle("x"); };
    $$("a", links).forEach((a) => (a.onclick = () => { links.classList.remove("open"); burger.classList.remove("x"); }));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) $$("a", links).forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["invitacion", "carta", "galeria", "visitanos", "qr"].forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
  }

  function reveals() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------------- invitación ---------------- */
  const inv = C.inauguracion, start = new Date(inv.fecha);
  let openEnvelope = () => {};
  function fillInvitation() {
    const ds = start.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("#invDate").textContent = ds.charAt(0).toUpperCase() + ds.slice(1);
    $("#invTime").textContent = start.toLocaleTimeString(locale(), { hour: "numeric", minute: "2-digit" });
    $("#invAddr").textContent = "📍 " + C.direccion;
    $("#invPromo").textContent = L(inv.promo);
    $("#btnRsvp").href = wa(t("waRsvp"));
    $("#btnRoute").href = $("#btnRoute2").href = mapsUrl();
    const msg = t("waShare") + " " + invUrl();
    $("#shWa").href = "https://wa.me/?text=" + encodeURIComponent(msg);
    $("#shFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(invUrl());
    $("#imDate").textContent = ds.charAt(0).toUpperCase() + ds.slice(1); $("#imTime").textContent = start.toLocaleTimeString(locale(), { hour: "numeric", minute: "2-digit" });
    $("#imAddr").textContent = C.direccion; $("#imPromo").textContent = L(inv.promo); $("#imRoute").href = mapsUrl();
    $("#imDishes").innerHTML = dishes().slice(0, 3).map((d) => `
      <button class="im-dish" data-n="${d.n}"><img src="assets/img/${d.img}.webp" alt="" class="${d.img.startsWith("hero/") ? "cut" : ""}"><span>${d.n}</span><b>${money(d.p)}</b></button>`).join("");
  }
  function invitation() {
    if (!inv.activa) { $("#invitacion").remove(); $$('a[href="#invitacion"]').forEach((a) => a.remove()); return; }
    const env = $("#envelope"), det = $("#invDetails");
    const open = openEnvelope = () => { env.classList.add("opened"); det.classList.add("show"); env.setAttribute("aria-label", t("inv.title")); };
    env.onclick = open; env.onkeydown = (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open());
    if (location.hash === "#invitacion" || new URLSearchParams(location.search).has("inv")) whenEntered(() => { $("#invitacion").scrollIntoView(); setTimeout(open, 700); });

    const tick = () => {
      let d = Math.max(0, start - Date.now());
      if (d === 0) { $("#countdown").hidden = true; $("#cdDone").hidden = false; $("#imCd").hidden = true; return; }
      const s = Math.floor(d / 1000);
      $("#cdD").textContent = Math.floor(s / 86400); $("#cdH").textContent = Math.floor((s % 86400) / 3600);
      $("#cdM").textContent = Math.floor((s % 3600) / 60); $("#cdS").textContent = s % 60;
      $("#imD").textContent = Math.floor(s / 86400); $("#imH").textContent = Math.floor((s % 86400) / 3600);
      $("#imM").textContent = Math.floor((s % 3600) / 60); $("#imS").textContent = s % 60;
    };
    tick(); setInterval(tick, 1000);

    $("#btnCal").onclick = () => {
      const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
      const end = new Date(start.getTime() + inv.duracionHoras * 3600e3);
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MiFanWock//ES", "BEGIN:VEVENT", "UID:inauguracion@mifanwock",
        "DTSTAMP:" + f(new Date()), "DTSTART:" + f(start), "DTEND:" + f(end),
        "SUMMARY:" + t("inv.title") + " · Chifa MiFanWock", "LOCATION:" + C.direccion.replace(/,/g, "\\,"),
        "DESCRIPTION:" + L(inv.promo).replace(/,/g, "\\,") + " " + invUrl(), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      download(new Blob([ics], { type: "text/calendar" }), "inauguracion-mifanwock.ics");
    };
    $("#shCopy").onclick = async () => { try { await navigator.clipboard.writeText(invUrl()); } catch { prompt("", invUrl()); } toast(t("copied")); };
    $("#shNative").onclick = async () => {
      if (navigator.share) { try { await navigator.share({ title: "Chifa MiFanWock", text: t("waShare"), url: invUrl() }); } catch {} }
      else $("#shCopy").click();
    };
    $("#btnStory").onclick = storyImage;
  }

  /* imagen 1080x1920 para estados de WhatsApp / historias de TikTok, Facebook, Instagram */
  function storyImage() {
    const cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920;
    const x = cv.getContext("2d"), bg = new Image(), logo = new Image();
    let n = 0; const go = () => { if (++n < 2) return; draw(); };
    bg.onload = logo.onload = go; bg.src = "assets/img/portada.webp"; logo.src = "assets/img/logo.webp";
    function draw() {
      x.fillStyle = "#0b0706"; x.fillRect(0, 0, 1080, 1920);
      x.drawImage(bg, 0, 0, 1080, 1620);
      const g = x.createLinearGradient(0, 900, 0, 1920); g.addColorStop(0, "rgba(11,7,6,0)"); g.addColorStop(0.35, "rgba(11,7,6,.92)"); g.addColorStop(1, "#0b0706");
      x.fillStyle = g; x.fillRect(0, 900, 1080, 1020);
      x.textAlign = "center";
      x.fillStyle = "#c9a063"; x.font = "600 44px Cinzel"; x.fillText(t("story")[0], 540, 1330);
      x.fillStyle = "#e0382c"; x.font = "104px 'Permanent Marker'"; x.fillText(t("story")[1], 540, 1450);
      x.fillStyle = "#f3e6d3"; x.font = "700 52px Cinzel"; x.fillText($("#invDate").textContent, 540, 1560);
      x.fillStyle = "#c9a063"; x.font = "44px 'Noto Sans'"; x.fillText($("#invTime").textContent + "  ·  " + C.direccion, 540, 1640);
      x.save(); x.beginPath(); x.arc(540, 1790, 70, 0, 7); x.clip(); x.drawImage(logo, 470, 1720, 140, 140 * logo.height / logo.width); x.restore();
      x.strokeStyle = "#c8261d"; x.lineWidth = 6; x.strokeRect(24, 24, 1032, 1872);
      cv.toBlob((b) => download(b, "invitacion-mifanwock.png"), "image/png");
    }
  }
  function download(blob, name) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /* ---------------- carta ---------------- */
  const cart = new Map(JSON.parse(localStorage.getItem("mfw-cart") || "[]"));
  const allItems = new Map();
  CARTA.forEach((c) => c.grupos.forEach((g) => g.items.forEach((it) => allItems.set(it.n, it))));
  [...cart.keys()].forEach((k) => !allItems.has(k) && cart.delete(k)); // si se borró un plato de la carta

  /* ---------------- carta estilo chifa ---------------- */
  const catPic = (c) => c.foto || c.img?.[0] || "logo";
  const isCut = (src) => src.startsWith("hero/") || src.startsWith("carta/");
  const isTall = (src) => /^carta\/(limonada|maracu|gaseosa)/.test(src) || src === "hero/zakura"; // vasos altos
  const picCls = (src) => (isCut(src) ? "cut" : "photo") + (isTall(src) ? " tall" : "");
  let curCat = null;
  // taza china dibujada para las infusiones que aún no tienen foto: color del té + adorno
  const taza = ([col, adorno]) => `<span class="taza" style="--te:${col}"><svg viewBox="0 0 200 150" aria-hidden="true">
      <g class="vapor"><path d="M82 46c-8-10 8-16 0-28"/><path d="M100 42c-8-10 8-16 0-30"/><path d="M118 46c-8-10 8-16 0-28"/></g>
      <ellipse cx="100" cy="128" rx="84" ry="16" fill="#0d0605"/><ellipse cx="100" cy="124" rx="80" ry="15" fill="#1c1210" stroke="#c8261d" stroke-width="3"/>
      <path d="M46 66 Q50 124 100 126 Q150 124 154 66Z" fill="#14100f"/><path d="M58 92 Q100 100 142 92" stroke="#c8261d" stroke-width="2" fill="none" opacity=".7"/>
      <path d="M60 80 Q66 112 92 118" stroke="#fff" stroke-width="3" fill="none" opacity=".08"/>
      <ellipse cx="100" cy="66" rx="54" ry="13" fill="#14100f" stroke="#c8261d" stroke-width="3"/>
      <ellipse cx="100" cy="68" rx="47" ry="9" fill="var(--te)"/><ellipse cx="88" cy="66" rx="18" ry="3" fill="#fff" opacity=".25"/>
    </svg><b>${adorno}</b></span>`;
  const itemRow = (it, pic, k = 0, c) => {
    const im = it.img || (c && !c.foto && c.img?.length ? c.img[k % c.img.length] : pic), [ent, dec] = it.p.toFixed(2).split(".");
    return `
          <li class="it dc${c?.destacado ? " star" : ""}" data-n="${it.n}" data-img="${im}" style="--k:${k}">
            <div class="dc-pic">${!it.img && it.te ? taza(it.te) : `<img src="assets/img/${im}.webp" alt="" loading="lazy" class="${picCls(im)}">`}</div>
            <div class="dc-body">
              ${c?.destacado ? `<span class="dc-badge">招牌 · ${t("c.fav")}</span>` : ""}
              <h4 class="it-n">${it.n}</h4>
              ${it.nota ? `<span class="it-note">(${L(it.nota)})</span>` : ""}
              ${it.d ? `<p class="it-d">${L(it.d)}</p>` : ""}
              <div class="dc-foot">
                <span class="it-p"><small>S/</small>${ent}<sup>.${dec}</sup></span>
                <div class="dc-qty"><button class="sub" aria-label="Quitar ${it.n}">−</button><b class="dc-q">0</b><button class="add" aria-label="Agregar ${it.n}"><span>＋</span><em>${t("c.add")}</em></button></div>
              </div>
            </div>
          </li>`; };
  function renderMenu() {
    const tabs = $("#cTabs"); if (!tabs.isConnected) return;
    const total = CARTA.reduce((a, c) => a + c.grupos.reduce((b, g) => b + g.items.length, 0), 0);
    tabs.innerHTML = `<button class="c-tab all" data-c=""><span class="c-tab-pic"><img src="assets/img/gato-asoma.webp" alt=""></span><b>${t("menu.all")}</b><small>${total} ${t("c.dishes")}</small></button>` +
      CARTA.map((c, i) => { const pic = catPic(c), n = c.grupos.reduce((b, g) => b + g.items.length, 0);
        return `<button class="c-tab t${i % 3}" data-c="${c.id}"><span class="c-tab-zh" aria-hidden="true">${c.zh || ""}</span>
          <span class="c-tab-pic"><img src="assets/img/${pic}.webp" alt="" loading="lazy" class="${picCls(pic)}"></span>
          <b>${L(c.corto || c.t)}</b><small>${n} ${t("c.dishes")}</small></button>`; }).join("");
    $("#ccPanels").innerHTML = CARTA.map((c) => { const pic = catPic(c), many = c.grupos.length > 1, n = c.grupos.reduce((b, g) => b + g.items.length, 0);
      return `<section class="cc-panel one${c.grupos.some((g) => g.items.some((x) => x.d)) ? " desc" : ""}" data-c="${c.id}" id="cat-${c.id}">
        <div class="cc-ph"><span class="cc-ph-pic"><img src="assets/img/${pic}.webp" alt="" loading="lazy" class="${picCls(pic)}"></span>
          <span class="cc-ph-t">${L(c.t)}<small>${n} ${t("c.dishes")}</small></span><em>${c.zh || ""}</em></div>
        <ul>${c.grupos.map((g) => (many && g.t ? `<li class="cc-sub2"><i></i><span>${L(g.t)}</span><i></i></li>` : "") + g.items.map((it, k) => itemRow(it, pic, k, c)).join("")).join("")}</ul>
      </section>`; }).join("");
    filterCat(curCat, false);
    syncCart();
  }
  // filtra la carta: id = categoría, null = todo
  function filterCat(id, scroll = true) {
    if (id && !CARTA.some((c) => c.id === id)) id = null;
    curCat = id;
    $$(".c-tab").forEach((b) => b.classList.toggle("on", (b.dataset.c || null) === id));
    $$("#ccPanels .cc-panel").forEach((p) => { const show = !id || p.dataset.c === id; p.hidden = !show; if (show) { p.classList.remove("enter"); void p.offsetWidth; p.classList.add("enter"); } });
    const on = $(".c-tab.on"); on.isConnected && $("#cTabs").scrollTo({ left: on.offsetLeft - 16, behavior: "smooth" });
    if (scroll) $("#cTabs").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  const openCat = (id) => filterCat(id);
  const showGrid = (scroll) => filterCat(null, scroll);
  function cartaUi() {
    const sec = $("#carta"); if (!sec.isConnected) return;
    const route = () => {
      const h = location.hash.slice(1);
      if (h.startsWith("carta/")) openCat(h.slice(6));
      else if (h === "carta") showGrid(true);
    };
    addEventListener("hashchange", route);
    whenEntered(() => location.hash.startsWith("#carta") && setTimeout(route, 300));
    $("#cTabs").onclick = (e) => { const b = e.target.closest(".c-tab"); if (!b) return;
      const id = b.dataset.c || null; history.replaceState(null, "", id ? "#carta/" + id : "#carta"); filterCat(id); };
    $("#ccPanels").onclick = (e) => {
      const sub = e.target.closest(".sub"); if (sub) { const n = sub.closest(".it").dataset.n; setQty(n, (cart.get(n) || 0) - 1); return; }
      const add = e.target.closest(".add"); if (!add) return;
      const n = add.closest(".it").dataset.n; setQty(n, (cart.get(n) || 0) + 1);
      add.classList.remove("bump"); void add.offsetWidth; add.classList.add("bump"); toast(t("added"));
    };
    // foto flotante al pasar el mouse (o al tocar en el celular)
    const peek = $("#peek"); let hideT;
    const place = (x, y) => { const w = peek.offsetWidth || 220, h = peek.offsetHeight || 180;
      let px = x + 24, py = y - h / 2; if (px + w > innerWidth - 8) px = x - w - 24; py = Math.max(8, Math.min(innerHeight - h - 8, py));
      peek.style.transform = `translate(${px}px,${py}px)`; };
    const showPeek = (li, x, y) => { const src = `assets/img/${li.dataset.img}.webp`;
      if (!peek.src.endsWith(src)) { peek.src = src; peek.className = "peek " + (isCut(li.dataset.img) ? "cut" : "photo"); }
      place(x, y); peek.classList.add("on"); clearTimeout(hideT); };
    const panels = $("#ccPanels");
    panels.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const li = e.target.closest(".it:not(.dc)"); li ? showPeek(li, e.clientX, e.clientY) : peek.classList.remove("on"); });
    panels.addEventListener("pointerleave", () => peek.classList.remove("on"));
    panels.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" || e.target.closest(".add")) return; const li = e.target.closest(".it:not(.dc)"); if (!li) return;
      showPeek(li, Math.min(e.clientX, innerWidth * 0.4), e.clientY - 90); hideT = setTimeout(() => peek.classList.remove("on"), 1600); });
    addEventListener("scroll", () => e_hide(), { passive: true });
    const e_hide = () => { if (peek.classList.contains("on")) { clearTimeout(hideT); hideT = setTimeout(() => peek.classList.remove("on"), 120); } };
  }

  /* ---------------- platos destacados (de CONFIG.portada / CONFIG.ventanita) ---------------- */
  const withItem = (arr) => (arr || []).map((x) => { const it = allItems.get(x.plato); return it && { ...x, n: it.n, p: it.p, d: it.d }; }).filter(Boolean);
  const dishes = () => withItem(C.ventanita || C.portada);

  /* ---------------- portada estilo "Sushi Verse" ---------------- */
  // posiciones de los ingredientes: x,y (% del área), tamaño (% del ancho), profundidad (-1 atrás … 1 adelante), giro
  const SPOTS = [
    { x: 11, y: 20, s: 22, z: -1, r: -18 }, { x: 89, y: 17, s: 22, z: -1, r: 22 },
    { x: 91, y: 62, s: 28, z: 1, r: 12 }, { x: 9, y: 70, s: 28, z: 1, r: -14 },
    { x: 77, y: 93, s: 24, z: 1, r: 28 }, { x: 25, y: 95, s: 22, z: 1, r: -30 },
    { x: 60, y: 7, s: 15, z: -1, r: 38 }, { x: 38, y: 9, s: 14, z: -1, r: -12 },
  ];
  let slIdx = 0, slTimer, slPaused = false, restartG = () => {}, slShow = () => {};
  function slider() {
    const list = withItem(C.portada); if (!list.length) return;
    const stage = $("#slStage"), dots = $("#slDots"), hero = $("#inicio");
    stage.innerHTML = list.map((d, i) => `
      <div class="sl-slide" data-i="${i}">
        ${(d.ing || []).map((g, k) => { const p = SPOTS[k % SPOTS.length];
          return `<img class="ing ${p.z < 0 ? "back" : "front"}" ${i ? "data-src" : "src"}="assets/img/hero/ing-${g}.webp" alt="" decoding="async"
            style="--x:${p.x}%;--y:${p.y}%;--s:${p.s};--z:${p.z};--r:${p.r}deg;--d:${(k * 0.37) % 2}s;--t:${4 + (k % 3)}s">`; }).join("")}
        <div class="sl-word" aria-hidden="true" style="--len:${Math.max((L(d.palabra) || d.n).length, 5)}">${[...(L(d.palabra) || d.n)].map((ch, k) => `<span style="animation-delay:${0.15 + k * 0.045}s">${ch === " " ? "&nbsp;" : ch}</span>`).join("")}</div>
        <img class="sl-dish${d.alto ? " tall" : ""}" ${i ? "data-src" : "src"}="assets/img/${d.img}.webp" alt="${d.n}" decoding="async"${i ? "" : ' fetchpriority="high"'}>
      </div>`).join("");
    dots.innerHTML = list.map((d, i) => `<button aria-label="${d.n}" data-i="${i}"></button>`).join("");
    // carga las fotos de un slide solo cuando hace falta (el actual y los vecinos)
    const load = (k) => { const el = stage.children[(k + list.length) % list.length]; el && $$("[data-src]", el).forEach((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); }); };
    const show = (i, dir = 1) => {
      const prev = slIdx; slIdx = (i + list.length) % list.length; const d = list[slIdx];
      load(slIdx); setTimeout(() => { load(slIdx + 1); load(slIdx - 1); }, 1200);
      $$(".sl-slide", stage).forEach((el, k) => {
        el.classList.remove("on", "out-l", "out-r", "from-l");
        if (k === slIdx) el.classList.add("on", dir < 0 ? "from-l" : "x");
        else if (k === prev && prev !== slIdx) el.classList.add(dir > 0 ? "out-l" : "out-r");
      });
      $$("button", dots).forEach((b, k) => b.classList.toggle("on", k === slIdx));
      hero.style.setProperty("--dish", d.color || "#c8261d");
      const hz = $("#heroZh"); hz.classList.remove("in"); void hz.offsetWidth; hz.textContent = d.zh || ""; hz.classList.add("in");
      document.documentElement.style.setProperty("--dish", d.color || "#c8261d");
      const info = $("#slInfo"); info.classList.remove("swap"); void info.offsetWidth; info.classList.add("swap");
      $("#slFrase").textContent = L(d.frase) || t("sl.k");
      $("#slName").textContent = d.n; $("#slDesc").textContent = L(d.d) || "";
      $("#slPrice").innerHTML = `<small>S/</small>${d.p.toFixed(2)}`;
      restart();
    };
    const restart = () => { clearTimeout(slTimer); if (!slPaused && !reduce && list.length > 1) slTimer = setTimeout(() => show(slIdx + 1, 1), 5500); };
    $("#slNext").onclick = () => show(slIdx + 1, 1);
    $("#slPrev").onclick = () => show(slIdx - 1, -1);
    $(".sl-nav").hidden = list.length < 2;
    dots.onclick = (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i, +b.dataset.i >= slIdx ? 1 : -1); };
    $("#slAdd").onclick = () => {
      const n = list[slIdx].n; setQty(n, (cart.get(n) || 0) + 1); toast(t("added"));
      const b = $("#slAdd"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
      const pl = $(".sl-slide.on .sl-dish", stage); pl.classList.remove("yum"); void pl.offsetWidth; pl.classList.add("yum");
    };
    // deslizar con el dedo
    const sl = $("#slider"); let x0 = null;
    sl.onpointerdown = (e) => (x0 = e.clientX);
    sl.onpointerup = (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(slIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); };
    sl.onpointercancel = () => (x0 = null);
    if (!slider.bound) { slider.bound = true;
      new IntersectionObserver(([e]) => { slPaused = !e.isIntersecting; slPaused ? clearTimeout(slTimer) : restartG(); }).observe(hero);
      document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(slTimer) : restartG()));
      // profundidad: los ingredientes se mueven con el mouse / inclinando el celular
      if (!reduce) {
        let tx = 0, ty = 0, cx = 0, cy = 0, raf;
        const loop = () => { cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
          const on = $(".sl-slide.on", stage); on.style.setProperty("--mx", cx.toFixed(3)); on.style.setProperty("--my", cy.toFixed(3));
          raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.004 ? requestAnimationFrame(loop) : 0; };
        const set = (x, y) => { x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y));
          if (Math.abs(x - tx) + Math.abs(y - ty) < 0.03 || slPaused && !hero.matches(":hover")) return; tx = x; ty = y; if (!raf) raf = requestAnimationFrame(loop); };
        hero.addEventListener("pointermove", (e) => e.pointerType === "mouse" && set(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1));
        hero.addEventListener("pointerleave", () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
        addEventListener("deviceorientation", (e) => e.gamma != null && set(e.gamma / 25, (e.beta - 40) / 25));
      }
    }
    restartG = restart; slShow = show;
    hero.onmouseenter = () => { slPaused = true; clearTimeout(slTimer); };
    hero.onmouseleave = () => { slPaused = false; restart(); };
    show(slIdx, 1);
  }

  /* ---------------- ventanita de invitación al entrar ---------------- */
  function invModal() {
    const m = $("#invModal");
    const end = start.getTime() + inv.duracionHoras * 3600e3;
    if (!inv.activa || Date.now() > end || sessionStorage.getItem("mfw-modal")) return;
    const close = () => { m.classList.remove("show"); document.body.classList.remove("lock"); setTimeout(() => (m.hidden = true), 400); };
    m.onclick = (e) => {
      const dish = e.target.closest(".im-dish");
      if (dish) { close(); const k = withItem(C.portada).findIndex((d) => d.n === dish.dataset.n); if (k >= 0) slShow(k, 1); scrollTo({ top: 0, behavior: "smooth" }); return; }
      if (e.target.closest("[data-close]")) close();
    };
    $("#imInv").onclick = () => { close(); $("#invitacion").scrollIntoView({ behavior: "smooth" }); setTimeout(openEnvelope, 900); };
    addEventListener("keydown", (e) => e.key === "Escape" && !m.hidden && close());
    whenEntered(() => setTimeout(() => {
      sessionStorage.setItem("mfw-modal", "1");
      m.hidden = false; document.body.classList.add("lock");
      requestAnimationFrame(() => m.classList.add("show"));
      // confeti de pétalos y papelitos
      const fx = $("#imFx"); fx.innerHTML = "";
      if (!reduce) for (let i = 0; i < 36; i++) {
        const p = document.createElement("i");
        p.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * 1.2}s;animation-duration:${2.6 + Math.random() * 2}s;--r:${Math.random() * 720 - 360}deg;--x:${Math.random() * 120 - 60}px;background:${["#e0382c", "#c9a063", "#f3e6d3", "#ff7a59"][i % 4]}`;
        fx.appendChild(p);
      }
    }, 700));
  }

  /* ---------------- pedido (WhatsApp) ---------------- */
  function setQty(n, q) { const sube = q > (cart.get(n) || 0); q > 0 ? cart.set(n, q) : cart.delete(n); localStorage.setItem("mfw-cart", JSON.stringify([...cart])); syncCart();
    if (sube) { const f = $("#cartFab"); f.classList.remove("bump"); void f.offsetWidth; f.classList.add("bump"); } }
  function total() { let s = 0; cart.forEach((q, n) => (s += q * allItems.get(n).p)); return s; }
  function syncCart() {
    const count = [...cart.values()].reduce((a, b) => a + b, 0);
    $("#cartFab").hidden = !count; $("#cartCount").textContent = count;
    $("#cartTotal").textContent = $("#cartTotal2").textContent = money(total());
    $$(".it").forEach((li) => { const q = cart.get(li.dataset.n) || 0;
      if (li.classList.contains("dc")) { li.classList.toggle("has", !!q); $(".dc-q", li).textContent = q; return; }
      const b = $(".add", li); b.classList.toggle("has", !!q); b.innerHTML = q ? `<span class="q">${q}</span>` : "＋"; });
    $("#cartList").innerHTML = [...cart].map(([n, q]) => `
      <li data-n="${n}"><span class="cn"><i>${q}×</i> ${n}</span>
        <span class="qty"><button data-d="-1" aria-label="menos">−</button><b>${q}</b><button data-d="1" aria-label="más">＋</button></span>
        <span class="cp">${money(q * allItems.get(n).p)}</span></li>`).join("");
    libroSync();
    if (!count) closeDrawer();
  }
  const drawer = $("#drawer");
  const openDrawer = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); };
  function closeDrawer() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  function cartUi() {
    $("#cartFab").onclick = openDrawer;
    drawer.onclick = (e) => { if (e.target.closest("[data-close]")) closeDrawer(); const b = e.target.closest("[data-d]"); if (b) { const n = b.closest("li").dataset.n; setQty(n, cart.get(n) + +b.dataset.d); } };
    $("#cartClear").onclick = () => { cart.clear(); localStorage.removeItem("mfw-cart"); syncCart(); };
  }

  /* ---------------- tecla Esc ---------------- */
  function teclas() { addEventListener("keydown", (e) => e.key === "Escape" && closeDrawer()); }

  /* ---------------- horario / mapa ---------------- */
  function visit() {
    const order = [1, 2, 3, 4, 5, 6, 0], now = new Date(), today = now.getDay();
    const dayName = (d) => new Date(2024, 0, 7 + d).toLocaleDateString(locale(), { weekday: "long" });
    const fmt = (hm) => { const [h, m] = hm.split(":"); return new Date(2024, 0, 1, h, m).toLocaleTimeString(locale(), { hour: "numeric", minute: "2-digit" }); };
    $("#hours").innerHTML = order.map((d) => { const h = C.horario[d];
      return `<li class="${d === today ? "today" : ""}"><span>${dayName(d)}</span><span>${h ? fmt(h[0]) + " – " + fmt(h[1]) : t("closedDay")}</span></li>`; }).join("");
    const h = C.horario[today], mins = now.getHours() * 60 + now.getMinutes(), m = (s) => { const [a, b] = s.split(":"); return a * 60 + +b; };
    const open = h && mins >= m(h[0]) && mins < m(h[1]);
    const st = $("#status"); st.textContent = open ? t("open") : t("closed"); st.className = "status " + (open ? "open" : "closed");
    $("#addr").textContent = "📍 " + C.direccion;
    const tels = C.telefonos || (C.telefono ? [C.telefono] : []);
    $("#phones").innerHTML = tels.map((n) => `<a class="btn vis-ghost" href="tel:+51${n.replace(/\D/g, "").replace(/^51(?=\d{9}$)/, "")}">📞 ${n}</a>`).join("");
    const map = $("#map"), src = `https://www.google.com/maps?q=${encodeURIComponent(C.mapaBusqueda)}&z=18&output=embed`;
    if (map.src !== src) map.src = src;
    $("#visRoute").href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.mapaBusqueda)}`;
  }

  /* ---------------- redes ---------------- */
  const ICON = {
    facebook: '<svg viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.3V8.7a8.2 8.2 0 0 0 4.8 1.5V6.8z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="#e1306c"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
    whatsapp: '<svg viewBox="0 0 32 32" fill="#25d366"><path d="M16 3a13 13 0 0 0-11.3 19.4L3 29l6.8-1.8A13 13 0 1 0 16 3zm5.9 15.7c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5z"/></svg>',
  };
  function socials() {
    const r = { ...C.redes, whatsapp: wa(t("waHello")) };
    const names = { facebook: "Facebook", tiktok: "TikTok", instagram: "Instagram", whatsapp: "WhatsApp" };
    $("#socials").innerHTML = Object.entries(r).filter(([, u]) => u).map(([k, u]) => `<a class="soc reveal" href="${u}" target="_blank" rel="noopener">${ICON[k]}${names[k]}</a>`).join("");
  }

  /* ---------------- aplicar idioma ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $("#langBtn").textContent = lang === "es" ? "EN" : "ES";
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    const mq = t("marquee").map((s) => `<span>${s}</span><span>🐾</span>`).join("");
    $("#marquee").innerHTML = mq + mq;
    $("#delText").textContent = L(C.delivery);
    $("#btnDelivery").href = wa(t("waHello") + " ");
    $("#waMenu").innerHTML = WAS.map((n, i) => `<a href="${wa(t("waHello") + " ", i)}" target="_blank" rel="noopener">💬 ${n.slice(2).replace(/(\d{3})(?=\d)/g, "$1 ")}</a>`).join("");
    if (inv.activa) fillInvitation();
    renderMenu(); libroRender();
    slider(); visit(); socials(); reveals();
  }
  $("#waFab").onclick = (e) => { e.stopPropagation(); // con un solo número abre WhatsApp directo; con varios deja elegir
    if (WAS.length === 1) { open(wa(t("waHello") + " "), "_blank", "noopener"); return; }
    $("#waMenu").classList.toggle("open"); };
  addEventListener("click", (e) => !e.target.closest("#waMenu") && $("#waMenu").classList.remove("open"));
  $("#langBtn").onclick = () => { lang = lang === "es" ? "en" : "es"; localStorage.setItem("mfw-lang", lang); applyLang(); };

  /* ---------------- carta en forma de LIBRO ---------------- */
  // Se activa con CONFIG.cartaLibro (por defecto sí). Usa los mismos platos de data/carta.js y el mismo pedido.
  const BK = { on: C.cartaLibro !== false, pages: [], cats: {}, i: 0, open: false, one: false, busy: false };
  const FRASE = {
    casa: { es: "Lo mejor del wok, elegido por el chef.", en: "The best of the wok, chef's choice." },
    chaufas: { es: "Arroz salteado a fuego alto, con todo el sabor del wok.", en: "Rice tossed over high heat with true wok flavor." },
    aeropuertos: { es: "Chaufa + tallarín: despegue de sabor.", en: "Fried rice + noodles: flavor take-off." },
    trios: { es: "Tres sabores en un solo plato.", en: "Three flavors in one plate." },
    pollo: { es: "Pollo jugoso salteado al estilo oriental.", en: "Juicy chicken, oriental style." },
    chancho: { es: "Chancho dorado con las salsas de la casa.", en: "Golden pork with house sauces." },
    langostino: { es: "Langostinos crocantes y salteados.", en: "Crispy and stir-fried prawns." },
    carne: { es: "Carne tierna saltada al wok.", en: "Tender beef, wok-tossed." },
    sopas: { es: "Calientitas, para el alma.", en: "Warm bowls for the soul." },
    bebidas: { es: "Para refrescar o entrar en calor.", en: "To cool down or warm up." },
  };
  const bkMq = matchMedia("(max-width: 820px)");

  function bkBuild() {
    const R_ = $("#bkR"), w = R_.clientWidth, h = R_.clientHeight;
    const m = document.createElement("div"); m.className = "bk-pg r";
    m.style.cssText = `position:absolute;left:-9999px;top:0;width:${w}px;height:${h}px;visibility:hidden`;
    if (w && h) document.body.appendChild(m);
    const fits = (p) => { if (!m.isConnected) return p.items.length <= (p.items.some((x) => x.d) ? 4 : 5) - (p.first ? 1 : 0);
      m.innerHTML = bkHtml(p, 0); const ul = m.querySelector(".pg-list"); return ul.scrollHeight <= ul.clientHeight + 1; };
    const pages = [{ intro: true }]; BK.cats = {};
    CARTA.forEach((c) => {
      const items = c.grupos.flatMap((g) => g.items);
      BK.cats[c.id] = pages.length;
      for (let k = 0, first = true; k < items.length; first = false) {
        let n = 1; while (k + n < items.length && n < 5 && fits({ c, first, items: items.slice(k, k + n + 1) })) n++;
        pages.push({ c, first, items: items.slice(k, k + n) }); k += n;
      }
    });
    if (m.isConnected) m.remove();
    pages.push({ end: true });
    BK.pages = pages;
  }
  const bkIt = (it, c) => { const img = it.img || catPic(c);
    return `<li class="bk-it" data-n="${it.n}">
      <div class="bi-tx"><b class="bi-n">${it.n}</b>${it.d ? `<p class="bi-d">${L(it.d)}</p>` : ""}
        <div class="bi-f"><span class="bi-p"><small>S/</small>${it.p.toFixed(2)}</span>
          <span class="bi-q"><button class="bi-sub" aria-label="Quitar ${it.n}">−</button><em class="bi-c"></em>
          <button class="bi-add" aria-label="Agregar ${it.n}">＋<span> ${t("c.add")}</span></button></span></div></div>
      <span class="bi-pic"><img src="assets/img/${img}.webp" alt="" loading="lazy" class="${picCls(img)}"></span></li>`; };
  const bkPage = (k) => bkHtml(BK.pages[k], k);
  function bkHtml(p, k) {
    if (!p) return `<div class="pg-in blank"><span class="pg-seal">猫</span></div>`;
    const num = `<footer class="pg-f"><span>${k}</span><i>🐾</i></footer>`;
    if (p.intro) return `<div class="pg-in intro"><img class="pg-logo" src="assets/img/logo.webp" alt="">
      <p class="pg-zh">菜 单</p><h3>${t("bk.hi")}</h3><p class="pg-tip">${t("bk.tip")}</p>
      <ol class="pg-toc">${CARTA.map((c) => `<li><button data-go="${c.id}"><span>${L(c.corto || c.t)}</span><i></i><b>${BK.cats[c.id]}</b></button></li>`).join("")}</ol></div>`;
    if (p.end) return `<div class="pg-in end"><img src="assets/img/logo.webp" alt="" class="pg-logo"><h3>${t("bk.end")}</h3><p class="pg-zh">谢 谢</p>
      <p class="pg-tip">${C.direccion}</p></div>`;
    const c = p.c;
    return `<div class="pg-in">
      <header class="pg-h${p.first ? "" : " sm"}">${c.zh ? `<span class="pg-hz">${c.zh}</span>` : ""}<h3>${L(c.t)}${p.first ? "" : ` <small>· ${t("bk.cont")}</small>`}</h3>
        ${p.first && FRASE[c.id] ? `<p>${L(FRASE[c.id])}</p>` : ""}</header>
      <ul class="pg-list">${p.items.map((it) => bkIt(it, c)).join("")}</ul>${num}</div>`;
  }
  function libroSync() {
    $$(".bk-it").forEach((li) => { const q = cart.get(li.dataset.n) || 0;
      li.classList.toggle("has", !!q); $(".bi-c", li).innerHTML = q ? `<b>${q}</b><span> ${t("bk.inorder")}</span>` : ""; });
  }
  const bkSet = (el, k) => { el.innerHTML = bkPage(k); };
  function bkShow() {
    const L_ = $("#bkL"), R_ = $("#bkR");
    if (BK.one) { bkSet(R_, BK.i); L_.innerHTML = ""; }
    else { bkSet(L_, BK.i); bkSet(R_, BK.i + 1); }
    bkUi(); libroSync();
  }
  function bkUi() {
    const last = BK.pages.length - 1, vis = BK.one ? [BK.i] : [BK.i, BK.i + 1];
    const pv = vis.map((k) => BK.pages[k]).filter((p) => p && p.c), cat = (pv.find((p) => p.first) || pv[0])?.c.id || null;
    $$("#bkIdx button").forEach((b) => b.classList.toggle("on", b.dataset.go === cat));
    const on = $("#bkIdx button.on"); on.isConnected && bkMq.matches && $("#bkIdx").scrollTo({ left: on.offsetLeft - 20, behavior: "smooth" });
    $("#bkPrev").disabled = BK.i <= 0; $("#bkNext").disabled = BK.i + (BK.one ? 1 : 2) > last;
    $("#bkNum").textContent = BK.one ? `${BK.i + 1} / ${last + 1}` : (BK.i + 1 >= last ? `${BK.i + 1} / ${last + 1}` : `${BK.i + 1}–${BK.i + 2} / ${last + 1}`);
  }
  function bkLeaf(side, front, back) {
    const lf = document.createElement("div"); lf.className = "bk-leaf " + side;
    lf.innerHTML = `<div class="lf f bk-pg">${front}</div><div class="lf b bk-pg">${back}</div><i class="lf-sh"></i>`;
    $("#bk").appendChild(lf); libroSync(); return lf;
  }
  function bkFlip(target) {
    const last = BK.pages.length - 1;
    if (!BK.one) target -= target % 2;
    target = Math.max(0, Math.min(target, BK.one ? last : last - (last % 2)));
    if (BK.busy || target === BK.i) { bkUi(); return; }
    if (!BK.open) { bkOpen(() => bkFlip(target)); return; }
    BK.busy = true;
    const fwd = target > BK.i, L_ = $("#bkL"), R_ = $("#bkR"), dur = reduce ? 1 : 760;
    let lf, from, to, done;
    if (BK.one) {
      if (fwd) { lf = bkLeaf("one", bkPage(BK.i), ""); bkSet(R_, target); from = 0; to = -180; }
      else { lf = bkLeaf("one", bkPage(target), ""); from = -180; to = 0; }
      done = () => bkSet(R_, target);
    } else if (fwd) { lf = bkLeaf("r", bkPage(BK.i + 1), bkPage(target)); bkSet(R_, target + 1); from = 0; to = -180; done = () => bkSet(L_, target); }
    else { lf = bkLeaf("l", bkPage(BK.i), bkPage(target + 1)); bkSet(L_, target); from = 0; to = 180; done = () => bkSet(R_, target + 1); }
    BK.i = target; bkUi(); libroSync();
    const ease = "cubic-bezier(.35,.1,.25,1)";
    const a = lf.animate([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }], { duration: dur, easing: ease, fill: "forwards" });
    $(".lf-sh", lf).animate([{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: dur, easing: ease });
    if (BK.one) lf.animate(fwd ? [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 1 }], { duration: dur, fill: "forwards" });
    a.onfinish = () => { done(); lf.remove(); BK.busy = false; libroSync(); };
  }
  function bkOpen(then) {
    if (BK.open) { then && then(); return; }
    BK.open = true; const bk = $("#bk"), cv = $("#bkCover");
    bk.classList.add("opening");
    const dur = reduce ? 1 : 1100;
    const a = cv.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }], { duration: dur, easing: "cubic-bezier(.5,0,.2,1)", fill: "forwards" });
    if (BK.one) cv.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: dur, fill: "forwards" });
    a.onfinish = () => { bk.classList.remove("opening"); bk.classList.add("open"); cv.hidden = true; then && setTimeout(then, 120); };
  }
  function libroRender() {
    if (!BK.on || !$("#libro").isConnected) return;
    const keep = BK.pages[BK.i];
    BK.one = bkMq.matches; $("#bk").classList.toggle("one", BK.one); bkBuild();
    if (keep) { const k = BK.pages.findIndex((p) => p === keep || (p.c && keep.c && p.c === keep.c && p.items[0] === keep.items[0])); BK.i = Math.max(0, k); }
    if (!BK.one) BK.i -= BK.i % 2;
    $("#bkIdx").innerHTML = CARTA.map((c) => `<button data-go="${c.id}"><span class="ix-zh">${c.zh || "菜"}</span>${L(c.corto || c.t)}</button>`).join("");
    $("#bkOpenTxt").textContent = t("bk.open");
    $("#bk").classList.toggle("one", BK.one);
    $("#bkCoverBack").innerHTML = BK.one ? "" : bkPage(0);
    bkShow(); syncCart();
  }
  function libroInit() {
    if (!BK.on) return;
    $("#cTabs").remove(); $("#ccPanels").remove();
    const st = $("#libro"); st.hidden = false;
    st.addEventListener("click", (e) => {
      const go = e.target.closest("[data-go]"); if (go) { bkFlip(BK.cats[go.dataset.go]); history.replaceState(null, "", "#carta/" + go.dataset.go); return; }
      if (e.target.closest("#bkCover")) { bkOpen(); return; }
      if (e.target.closest("#bkPrev")) { bkFlip(BK.i - (BK.one ? 1 : 2)); return; }
      if (e.target.closest("#bkNext")) { bkFlip(BK.i + (BK.one ? 1 : 2)); return; }
      const li = e.target.closest(".bk-it"); if (!li) return; const n = li.dataset.n, q = cart.get(n) || 0;
      if (e.target.closest(".bi-sub")) setQty(n, q - 1);
      else if (e.target.closest(".bi-add")) { setQty(n, q + 1); toast(t("added")); const b = $(".bi-pic img", li); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
    // deslizar con el dedo para pasar la hoja
    let x0 = null, y0 = 0; const bk = $("#bk");
    bk.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    bk.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { if (!BK.open) bkOpen(); else bkFlip(BK.i + (dx < 0 ? 1 : -1) * (BK.one ? 1 : 2)); } });
    addEventListener("keydown", (e) => { if (!BK.open || e.target.closest("input,textarea")) return; const r = st.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === "ArrowRight") bkFlip(BK.i + (BK.one ? 1 : 2)); if (e.key === "ArrowLeft") bkFlip(BK.i - (BK.one ? 1 : 2)); });
    // el libro se queda cerrado (se ve el logo) hasta que el cliente lo toca
    let rw = innerWidth, rt; addEventListener("resize", () => { if (innerWidth === rw) return; rw = innerWidth; clearTimeout(rt);
      rt = setTimeout(() => { BK.busy = false; $$(".bk-leaf").forEach((l) => l.remove()); libroRender(); }, 250); });
    document.fonts && document.fonts.ready.then(() => libroRender());
    const route = () => { const h = location.hash.slice(1); if (h.startsWith("carta/") && BK.cats[h.slice(6)] != null) setTimeout(() => bkFlip(BK.cats[h.slice(6)]), 400); };
    addEventListener("hashchange", route); whenEntered(() => setTimeout(route, 300));
  }

  /* ---------------- carta para Google (datos estructurados, sale de data/carta.js) ---------------- */
  function cartaGoogle() {
    const base = siteUrl(), menu = { "@context": "https://schema.org", "@type": "Menu", "@id": base + "#carta", name: "Carta de Chifa MiFanWock", inLanguage: "es-PE",
      hasMenuSection: CARTA.map((c) => ({ "@type": "MenuSection", name: c.t.es, hasMenuItem: c.grupos.flatMap((g) => g.items).map((it) => ({ "@type": "MenuItem", name: it.n,
        ...(it.d ? { description: it.d.es } : {}), ...(it.img ? { image: base + "assets/img/" + it.img + ".webp" } : {}),
        offers: { "@type": "Offer", price: it.p.toFixed(2), priceCurrency: "PEN" } })) })) };
    const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(menu); document.head.appendChild(sc);
  }

  /* ---------------- arranque ---------------- */
  $("#year").textContent = new Date().getFullYear();
  invitation(); nav(); cartUi(); teclas(); libroInit(); applyLang(); cartaGoogle(); petals(); invModal(); cartaUi(); startIntro();
})();
