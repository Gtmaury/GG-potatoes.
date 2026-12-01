const WHATSAPP_E164 = ""; // digits only, country code, no plus. Not provided in the copy deck.

const WA_MESSAGES = {
  general: "¡Hola, GG Global Foods! Me gustaría recibir información sobre sus productos.",
  producto: "¡Hola! Quisiera conocer las presentaciones y precios de sus papas fritas congeladas.",
  distribucion: "¡Hola! Estoy interesado en comercializar las papas GG en mi negocio. Quisiera recibir información sobre las condiciones de compra al mayor."
};

function wireWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach((link) => {
    const message = WA_MESSAGES[link.getAttribute("data-wa")];
    if (!message) return;
    if (WHATSAPP_E164) {
      link.href = "https://wa.me/" + WHATSAPP_E164 + "?text=" + encodeURIComponent(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = window.location.pathname.endsWith("/contacto.html") && document.getElementById("contact-form")
        ? "#contact-form"
        : "contacto.html";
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
    slides.forEach((slide, i) => {
      const pos = (i - index + slides.length) % slides.length;
      const show = pos < count;
      slide.hidden = !show;
      slide.style.order = String(pos);
      slide.querySelectorAll("video").forEach((video) => {
        if (!show || reduce) {
          video.pause();
          return;
        }
        video.play().catch(() => {});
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
  const videos = [...document.querySelectorAll(".hero-video")];
  if (!videos.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    videos.forEach((video) => {
      video.removeAttribute("autoplay");
      video.pause();
    });
    return;
  }

  const intro = document.querySelector(".hero-video-intro");
  const loop = document.querySelector(".hero-video-loop");
  if (!intro || !loop) return;

  let handedOff = false;
  function activateLoop() {
    if (handedOff) return;
    handedOff = true;
    loop.currentTime = 0;
    const playPromise = loop.play();
    const finishHandoff = () => {
      requestAnimationFrame(() => {
        intro.classList.add("is-done");
        intro.pause();
      });
    };
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(finishHandoff).catch(() => {});
    } else {
      finishHandoff();
    }
  }

  if (intro.ended) {
    activateLoop();
    return;
  }

  intro.addEventListener("ended", activateLoop, { once: true });
  intro.addEventListener("timeupdate", () => {
    if (intro.duration && intro.duration - intro.currentTime <= 0.04) {
      activateLoop();
    }
  });
  intro.addEventListener("error", activateLoop, { once: true });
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

function wireContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const feedback = form.querySelector("[data-contact-feedback]");
  const summaryEl = form.querySelector("[data-contact-summary]");
  const copyBtn = form.querySelector("[data-copy-summary]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = [
      "¡Hola, GG Global Foods! Me interesa información al mayor:",
      `• Nombre: ${String(data.get("nombre") || "").trim()}`,
      `• Negocio: ${String(data.get("negocio") || "").trim()}`,
      `• Tipo: ${String(data.get("tipo") || "").trim()}`,
      `• Presentación: ${String(data.get("presentacion") || "").trim()}`
    ];
    const ciudad = String(data.get("ciudad") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();
    if (ciudad) lines.push(`• Ubicación: ${ciudad}`);
    if (mensaje) lines.push(`• Detalles: ${mensaje}`);
    const text = lines.join("\n");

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
        copyBtn.textContent = "¡Mensaje copiado!";
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      }).catch(() => {});
    });
  }
}

function wireHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const sync = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  window.addEventListener("scroll", sync, { passive: true });
  sync();
}

wireWhatsApp();
wireNav();
wireHeaderScroll();
wireActiveSection();
wireCarousel();
wireHeroVideo();
wireVideoModal();
wireGalleryModal();
wireContactForm();
