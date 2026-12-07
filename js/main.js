const WHATSAPP_E164 = ""; // digits only, country code, no plus. Not provided in the copy deck.

const WA_MESSAGES = {
  general: "¡Hola, GG Global Foods! Me gustaría recibir información sobre sus productos.",
  producto: "¡Hola! Quisiera conocer las presentaciones y precios de sus papas fritas congeladas.",
  distribucion: "¡Hola! Estoy interesado en comercializar las papas GG en mi negocio. Quisiera recibir información sobre las condiciones de compra al mayor.",
  comprar: "¡Hola, GG Global Foods! Quiero comprar sus papas fritas congeladas y saber cómo coordinar la entrega en mi ciudad.",
  international: "Hello GG Global Foods International Sales! I am interested in importing/ordering your 10 cm frozen French fries."
};

function tText(key, vars, fallback = "") {
  const out = window.GG_I18N ? window.GG_I18N.t(key, vars) : "";
  return out || fallback;
}

function wireWhatsApp() {
  const path = window.location.pathname;
  document.querySelectorAll("[data-wa]").forEach((link) => {
    const key = link.getAttribute("data-wa");
    const message = key === "international"
      ? WA_MESSAGES.international
      : tText(`rt.wa.${key}`, null, WA_MESSAGES[key] || "");
    if (!message) return;
    if (WHATSAPP_E164) {
      link.href = "https://wa.me/" + WHATSAPP_E164 + "?text=" + encodeURIComponent(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      if (key === "comprar" || key === "international") {
        link.href = path.endsWith("/comprar.html")
          ? (key === "international" ? "#intl-form" : "#buy-form")
          : (key === "international" ? "comprar.html?tab=international" : "comprar.html");
      } else {
        link.href = path.endsWith("/contacto.html") && document.getElementById("contact-form")
          ? "#contact-form"
          : "contacto.html";
      }
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });
}

function isHomePath(pathname) {
  return pathname === "/" || pathname.endsWith("/index.html");
}

function wireActiveSection() {
  const header = document.querySelector(".site-header");
  const here = window.location.pathname;
  const items = [...document.querySelectorAll(".site-nav a")].flatMap((link) => {
    const href = link.getAttribute("href");
    if (!href || !href.includes("#")) return [];
    const url = new URL(href, window.location.href);
    const samePage = url.pathname === here || (isHomePath(url.pathname) && isHomePath(here));
    const section = samePage ? document.getElementById(url.hash.slice(1)) : null;
    return section ? [{ link, section }] : [];
  });
  if (items.length < 2) return;
  items.sort((a, b) => a.section.offsetTop - b.section.offsetTop);

  function setActive(current) {
    items.forEach((item) => {
      const on = item === current;
      item.link.classList.toggle("is-active", on);
      if (on) item.link.setAttribute("aria-current", "page");
      else item.link.removeAttribute("aria-current");
    });
  }

  function update() {
    const offset = (header ? header.offsetHeight : 0) + 32;
    const y = window.scrollY + offset;
    let current = items[0];
    items.forEach((item) => {
      if (item.section.offsetTop <= y) current = item;
    });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    setActive(atBottom ? items[items.length - 1] : current);
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function wireNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    if (header) header.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (header && !header.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

const autoplayGestureVideos = new Set();
let autoplayGestureBound = false;

function unlockMutedAutoplayOnGesture() {
  autoplayGestureBound = false;
  window.removeEventListener("touchstart", unlockMutedAutoplayOnGesture);
  window.removeEventListener("pointerdown", unlockMutedAutoplayOnGesture);
  window.removeEventListener("click", unlockMutedAutoplayOnGesture);
  autoplayGestureVideos.forEach((video) => {
    if (video.isConnected && !video.ended && video.paused) {
      video.play().catch(() => {});
    }
  });
  autoplayGestureVideos.clear();
}

function playMutedInline(video) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");

  const tryPlay = () => {
    if (video.ended || !video.paused) return;
    const promise = video.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {
        autoplayGestureVideos.add(video);
        if (!autoplayGestureBound) {
          autoplayGestureBound = true;
          window.addEventListener("touchstart", unlockMutedAutoplayOnGesture, { once: true, passive: true });
          window.addEventListener("pointerdown", unlockMutedAutoplayOnGesture, { once: true, passive: true });
          window.addEventListener("click", unlockMutedAutoplayOnGesture, { once: true, passive: true });
        }
      });
    }
  };

  if (!video.dataset.autoplayBound) {
    video.dataset.autoplayBound = "1";
    video.addEventListener("playing", () => autoplayGestureVideos.delete(video));
    if (video.readyState < 2) {
      video.addEventListener("loadeddata", tryPlay, { once: true });
      video.addEventListener("canplay", tryPlay, { once: true });
    }
  }

  tryPlay();
}

function wireCarousel() {
  document.querySelectorAll("[data-carousel]").forEach(wireOneCarousel);
}

function wireOneCarousel(root) {
  const slides = [...root.querySelectorAll(".slide")];
  const next = root.querySelector("[data-carousel-next]");
  const prev = root.querySelector("[data-carousel-prev]");
  if (!slides.length || !next || !prev) return;
  let index = 0;

  function visibleCount() {
    const preferred = Number(root.dataset.visible) || 3;
    if (window.innerWidth < 721) return 1;
    if (window.innerWidth < 980) return Math.min(2, preferred);
    return preferred;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function render() {
    const count = visibleCount();
    const reduce = reduceMotion.matches;
    const canStep = slides.length > count;
    next.hidden = !canStep;
    prev.hidden = !canStep;
    slides.forEach((slide, i) => {
      const pos = (i - index + slides.length) % slides.length;
      const show = pos < count;
      slide.hidden = !show;
      slide.style.order = String(pos);
      slide.querySelectorAll("video").forEach((video) => {
        if (!show || reduce) {
          autoplayGestureVideos.delete(video);
          video.pause();
          return;
        }
        playMutedInline(video);
      });
    });
  }

  function step(delta) {
    index = (index + delta + slides.length) % slides.length;
    render();
  }

  next.addEventListener("click", () => step(1));
  prev.addEventListener("click", () => step(-1));
  window.addEventListener("resize", render);
  render();
}

function wireHeroVideo() {
  const video = document.querySelector(".hero-video");
  if (!video) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) {
    video.loop = false;
    video.removeAttribute("loop");
    video.removeAttribute("autoplay");
    video.pause();
    return;
  }
  video.loop = true;
  video.setAttribute("loop", "");
  playMutedInline(video);
  window.addEventListener("pageshow", () => {
    if (!reduceMotion.matches) playMutedInline(video);
  });
}

function wireVideoModal() {
  const dialog = document.getElementById("video-modal");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const player = dialog.querySelector(".video-modal-player");
  const closeBtn = dialog.querySelector("[data-video-close]");
  const triggers = [...document.querySelectorAll("[data-video-modal]")];
  if (!player || !triggers.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function pausePreviews(paused) {
    document.querySelectorAll(".work .slide video").forEach((video) => {
      if (paused || video.closest(".slide")?.hidden || reduceMotion.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    });
  }

  function openModal(trigger) {
    const preview = trigger.querySelector("video");
    if (!preview) return;
    const src = preview.currentSrc || preview.getAttribute("src");
    if (!src) return;
    player.src = src;
    player.poster = preview.getAttribute("poster") || "";
    player.muted = false;
    player.volume = 1;
    player.currentTime = 0;
    pausePreviews(true);
    dialog.showModal();
    player.play().catch(() => {});
  }

  function cleanup() {
    player.pause();
    player.removeAttribute("src");
    player.removeAttribute("poster");
    player.load();
    pausePreviews(false);
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => dialog.close());
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", cleanup);
}

function wireGalleryModal() {
  const dialog = document.getElementById("gallery-modal");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const modalImg = dialog.querySelector(".gallery-modal-img");
  const captionEl = dialog.querySelector("[data-gallery-caption]");
  const countEl = dialog.querySelector("[data-gallery-count]");
  const closeBtn = dialog.querySelector("[data-gallery-close]");
  const prevBtn = dialog.querySelector("[data-gallery-prev]");
  const nextBtn = dialog.querySelector("[data-gallery-next]");
  const items = [...document.querySelectorAll("[data-gallery-item]")];
  if (!modalImg || !items.length) return;

  let activeIndex = 0;

  function showSlide(i) {
    activeIndex = (i + items.length) % items.length;
    const item = items[activeIndex];
    const img = item.querySelector("img");
    if (!img) return;
    modalImg.src = img.currentSrc || img.getAttribute("src") || "";
    modalImg.alt = img.getAttribute("alt") || "";
    if (captionEl) captionEl.textContent = item.getAttribute("data-caption") || img.getAttribute("alt") || "";
    if (countEl) countEl.textContent = `${activeIndex + 1} de ${items.length}`;
  }

  items.forEach((item, i) => {
    item.addEventListener("click", () => {
      showSlide(i);
      dialog.showModal();
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(activeIndex + 1));
  if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
    if (event.key === "ArrowRight") showSlide(activeIndex + 1);
  });
}

function wireMessageForm(formId, buildMessage) {
  const form = document.getElementById(formId);
  if (!form) return null;
  const feedback = form.querySelector("[data-contact-feedback]");
  const summaryEl = form.querySelector("[data-contact-summary]");
  const copyBtn = form.querySelector("[data-copy-summary]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const text = buildMessage(new FormData(form), form);

    if (WHATSAPP_E164) {
      window.open(
        "https://wa.me/" + WHATSAPP_E164 + "?text=" + encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    if (summaryEl && feedback) {
      summaryEl.textContent = text;
      feedback.hidden = false;
      feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  if (copyBtn && summaryEl) {
    copyBtn.addEventListener("click", () => {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(summaryEl.textContent || "").then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = formId === "intl-form" ? "Message copied!" : tText("rt.copied", null, "¡Mensaje copiado!");
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      }).catch(() => {});
    });
  }

  return form;
}

function wireContactForm() {
  wireMessageForm("contact-form", (data) => {
    const isEn = window.GG_I18N?.getLang() === "en";
    const lines = isEn
      ? [
          "Hello GG Global Foods! I'm interested in wholesale information:",
          `• Name: ${String(data.get("nombre") || "").trim()}`,
          `• Business: ${String(data.get("negocio") || "").trim()}`,
          `• Type: ${String(data.get("tipo") || "").trim()}`,
          `• Pack size: ${String(data.get("presentacion") || "").trim()}`
        ]
      : [
          "¡Hola, GG Global Foods! Me interesa información al mayor:",
          `• Nombre: ${String(data.get("nombre") || "").trim()}`,
          `• Negocio: ${String(data.get("negocio") || "").trim()}`,
          `• Tipo: ${String(data.get("tipo") || "").trim()}`,
          `• Presentación: ${String(data.get("presentacion") || "").trim()}`
        ];
    const ciudad = String(data.get("ciudad") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();
    if (ciudad) lines.push(`• ${isEn ? "Location" : "Ubicación"}: ${ciudad}`);
    if (mensaje) lines.push(`• ${isEn ? "Details" : "Detalles"}: ${mensaje}`);
    return lines.join("\n");
  });
}

function wireChipGroup(form, group, focusOnSelect) {
  const input = form.querySelector(`[data-chip-target="${group}"]`);
  const chips = [...form.querySelectorAll(`[data-chip-for="${group}"]`)];
  if (!input || !chips.length) return;

  const customChip = chips.find((chip) => chip.hasAttribute("data-chip-custom"));

  const sync = (val) => {
    const norm = (val || "").trim().toLowerCase();
    let matched = false;
    chips.forEach((chip) => {
      if (chip === customChip) return;
      const target = (chip.getAttribute("data-chip-value") || "").trim().toLowerCase();
      const on = norm !== "" && norm === target;
      if (on) matched = true;
      chip.classList.toggle("is-selected", on);
    });
    if (customChip) {
      customChip.classList.toggle("is-selected", !matched && (norm !== "" || document.activeElement === input));
    }
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip === customChip) {
        input.value = "";
        sync("");
        customChip.classList.add("is-selected");
        input.focus();
        return;
      }
      input.value = chip.getAttribute("data-chip-value") || "";
      sync(input.value);
      if (focusOnSelect) {
        const nextField = form.querySelector(focusOnSelect);
        if (nextField && !nextField.value.trim()) nextField.focus();
      }
    });
  });

  input.addEventListener("input", () => sync(input.value));
}

function wireGeolocation(form, focusSelector, forceEnglish = false) {
  const focusInput = form.querySelector(focusSelector);
  const geoBtn = form.querySelector("[data-geo-btn]");
  const geoStatus = form.querySelector("[data-geo-status]");
  const coordsInput = form.querySelector("[data-geo-coords]");
  if (!geoBtn || !geoStatus || !coordsInput) return;

  const msg = (esKey, enText, vars) => {
    if (!forceEnglish) return tText(esKey, vars, enText);
    let out = enText;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => { out = out.replaceAll(`{${k}}`, String(v)); });
    }
    return out;
  };

  geoBtn.addEventListener("click", () => {
    if (!("geolocation" in navigator)) {
      geoStatus.textContent = msg("rt.geoUnsupported", "Your browser cannot detect GPS automatically; enter your destination below.");
      geoStatus.hidden = false;
      if (focusInput) focusInput.focus();
      return;
    }

    geoBtn.disabled = true;
    geoStatus.textContent = msg("rt.geoRequesting", "Requesting location permission...");
    geoStatus.hidden = false;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        coordsInput.value = `${lat},${lng}`;
        geoBtn.disabled = false;
        geoBtn.classList.add("is-located");
        geoStatus.textContent = msg("rt.geoReady", `GPS ready (${lat}, ${lng}). Map pin will be attached in WhatsApp.`, { lat, lng });
        if (focusInput && !focusInput.value.trim()) focusInput.focus();
      },
      () => {
        geoBtn.disabled = false;
        geoStatus.textContent = msg("rt.geoDenied", "GPS was not enabled. Enter your country and city below to coordinate via WhatsApp.");
        if (focusInput) focusInput.focus();
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

function wireBuyForm() {
  const form = wireMessageForm("buy-form", (data) => {
    const isEn = window.GG_I18N?.getLang() === "en";
    const perfil = String(data.get("perfil") || "").trim();
    const corte = String(data.get("corte") || "").trim();
    const volumen = String(data.get("volumen") || "").trim();
    const ciudad = String(data.get("ciudad") || "").trim();
    const zona = String(data.get("zona") || "").trim();
    const ubicacion = [ciudad, zona].filter(Boolean).join(" — ");
    const coords = String(data.get("coords") || "").trim();
    const nombre = String(data.get("nombre") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();

    const lines = isEn
      ? [
          "Hello GG Global Foods! I want to place an order / check availability:",
          `• Buyer type: ${perfil || "Not specified"}`,
          `• Fry cut / type: ${corte || "TBD"}`,
          `• Pack / Volume: ${volumen || "TBD"}`,
          `• Location: ${ubicacion || "TBD"}`
        ]
      : [
          "¡Hola, GG Global Foods! Quiero hacer una compra / consultar disponibilidad:",
          `• Perfil: ${perfil || "No especificado"}`,
          `• Corte / Tipo: ${corte || "Por definir"}`,
          `• Volumen / Presentación: ${volumen || "Por definir"}`,
          `• Ubicación: ${ubicacion || "Por confirmar"}`
        ];
    if (coords) lines.push(`• ${isEn ? "GPS Map" : "Mapa GPS"}: https://maps.google.com/?q=${coords}`);
    if (nombre) lines.push(`• ${isEn ? "Name / Business" : "Nombre / Local"}: ${nombre}`);
    if (mensaje) lines.push(`• ${isEn ? "Notes" : "Notas"}: ${mensaje}`);
    return lines.join("\n");
  });
  if (!form) return;

  ["perfil", "corte", "volumen"].forEach((group) => wireChipGroup(form, group));
  wireChipGroup(form, "ciudad", "[data-zone-input]");
  wireGeolocation(form, '[data-chip-target="ciudad"]', false);
}

function wireIntlForm() {
  const form = wireMessageForm("intl-form", (data) => {
    const perfil = String(data.get("intl_perfil") || "").trim();
    const corte = String(data.get("intl_corte") || "").trim();
    const volumen = String(data.get("intl_volumen") || "").trim();
    const pais = String(data.get("intl_pais") || "").trim();
    const ciudad = String(data.get("intl_ciudad") || "").trim();
    const coords = String(data.get("coords") || "").trim();
    const nombre = String(data.get("intl_nombre") || "").trim();
    const mensaje = String(data.get("intl_mensaje") || "").trim();

    const lines = [
      "Hello GG Global Foods International Sales! Export order inquiry:",
      `• Buyer profile: ${perfil || "Not specified"}`,
      `• Cut / Spec: ${corte || "9×9 mm Cut (10 cm length)"}`,
      `• Order volume / Incoterm: ${volumen || "TBD"}`,
      `• Destination: ${[pais, ciudad].filter(Boolean).join(" — ") || "TBD"}`
    ];
    if (coords) lines.push(`• GPS Pin: https://maps.google.com/?q=${coords}`);
    if (nombre) lines.push(`• Company / Contact: ${nombre}`);
    if (mensaje) lines.push(`• Notes: ${mensaje}`);
    return lines.join("\n");
  });
  if (!form) return;

  ["intl_perfil", "intl_corte", "intl_volumen"].forEach((group) => wireChipGroup(form, group));
  wireChipGroup(form, "intl_pais", '[name="intl_ciudad"]');
  wireGeolocation(form, '[data-chip-target="intl_pais"]', true);
}

function wireBuyTabs() {
  const tabs = [...document.querySelectorAll("[data-buy-tab]")];
  const panels = [...document.querySelectorAll("[data-buy-panel]")];
  const asides = [...document.querySelectorAll("[data-buy-aside]")];
  if (!tabs.length || !panels.length) return;

  function setTab(name) {
    tabs.forEach((tab) => {
      const on = tab.getAttribute("data-buy-tab") === name;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-buy-panel") !== name;
    });
    asides.forEach((aside) => {
      aside.hidden = aside.getAttribute("data-buy-aside") !== name;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-buy-tab");
      if (target) setTab(target);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const wantIntl = params.get("tab") === "international" || window.location.hash === "#international";
  setTab(wantIntl ? "international" : "national");
}

function wireHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const sync = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  window.addEventListener("scroll", sync, { passive: true });
  sync();
}

wireWhatsApp();
if (window.GG_I18N) window.GG_I18N.onLangChange(wireWhatsApp);
wireNav();
wireHeaderScroll();
wireActiveSection();
wireCarousel();
wireHeroVideo();
wireVideoModal();
wireGalleryModal();
wireContactForm();
wireBuyForm();
wireIntlForm();
wireBuyTabs();
