(() => {
  const data = window.SITE_CONTENT;
  if (!data) return;

  const ICONS = {
    tea: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`,
    home: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
    spark: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/></svg>`,
    heart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    camera: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  };

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? "";
  };

  const setSrc = (id, src, fallback) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.src = src || fallback || "";
    el.onerror = () => {
      if (fallback && el.getAttribute("src") !== fallback) {
        el.src = fallback;
      }
    };
  };

  const createPlaceholder = (item, label) => {
    const [c1, c2] = item.palette || ["#D8C7BE", "#A98F82"];
    const box = document.createElement("div");
    box.className = "photo-placeholder";
    box.style.background = `linear-gradient(145deg, ${c1}, ${c2})`;
    box.innerHTML = `${ICONS.camera}<span>${label}</span>`;
    return box;
  };

  const buildVisual = (item, label) => {
    if (item.photo && item.photo.trim() !== "") {
      const img = document.createElement("img");
      img.src = item.photo;
      img.alt = item.caption || label;
      img.loading = "lazy";
      img.onerror = () => {
        img.replaceWith(createPlaceholder(item, label));
      };
      return img;
    }
    return createPlaceholder(item, label);
  };

  // ============================================================
  //  POPULATE PORTAL
  // ============================================================
  document.title = data.general.siteTitle;
  setText("portal-eyebrow", data.general.eyebrow);
  setText("portal-title", data.general.headline);
  setText("portal-subtitle", data.general.subtitle);
  setText("portal-footer-note", data.general.footerNote);

  const wireVideoLink = (linkId, labelId, url, label) => {
    const link = document.getElementById(linkId);
    if (!link) return;
    if (url && url.trim() !== "") {
      link.href = url;
      setText(labelId, label);
    } else {
      link.hidden = true;
    }
  };

  const vid = data.general.video || {};
  wireVideoLink("portal-video-link", "portal-video-label", vid.url, vid.portalLabel || vid.buttonLabel);
  wireVideoLink("mami-video-link", "mami-video-label", vid.url, vid.buttonLabel);
  wireVideoLink("papi-video-link", "papi-video-label", vid.url, vid.buttonLabel);

  setSrc("portal-mami-art", data.mami.heroArt);
  setText("portal-mami-badge", data.mami.badge);
  setText("portal-mami-label", data.mami.label);
  setText("portal-mami-date", data.mami.dateLabel);
  setText("portal-mami-tagline", data.mami.portalTagline);
  setText("portal-mami-cta", data.mami.portalCta);

  setSrc("portal-papi-art", data.papi.heroArt);
  setText("portal-papi-badge", data.papi.badge);
  setText("portal-papi-label", data.papi.label);
  setText("portal-papi-date", data.papi.dateLabel);
  setText("portal-papi-tagline", data.papi.portalTagline);
  setText("portal-papi-cta", data.papi.portalCta);

  // ============================================================
  //  POPULATE MAMI ROOM
  // ============================================================
  const m = data.mami;
  setText("mami-nav-label", `${m.badge} · ${m.label}`);
  setText("mami-hero-badge", `${m.badge} · ${m.dateLabel}`);
  setText("mami-hero-greeting", m.heroGreeting);
  setText("mami-hero-name", m.heroName);
  setText("mami-hero-subtitle", m.heroSubtitle);
  setSrc("mami-hero-image", m.heroPhoto || m.heroArt, m.heroArt);
  setText("mami-date-stamp", `Untuk ${m.label}, dengan cinta`);

  setText("mami-letter-eyebrow", m.letter.eyebrow);
  setText("mami-letter-title", m.letter.title);
  setText("mami-letter-salutation", m.letter.salutation);
  const mamiLetterBody = document.getElementById("mami-letter-paragraphs");
  m.letter.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    mamiLetterBody.appendChild(p);
  });
  setText("mami-letter-closing", m.letter.closing);
  setText("mami-letter-signature", m.letter.signature || data.general.senderName);

  setText("mami-memories-eyebrow", m.memories.eyebrow);
  setText("mami-memories-title", m.memories.title);
  setText("mami-memories-subtitle", m.memories.subtitle);
  const mamiMemGrid = document.getElementById("mami-memories-grid");
  m.memories.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "memory-card";
    card.innerHTML = `<div class="memory-card__icon">${ICONS[item.icon] || ICONS.heart}</div>`;
    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    const p = document.createElement("p");
    p.textContent = item.text;
    card.append(h3, p);
    mamiMemGrid.appendChild(card);
  });

  setText("mami-gallery-eyebrow", m.gallery.eyebrow);
  setText("mami-gallery-title", m.gallery.title);
  setText("mami-gallery-subtitle", m.gallery.subtitle);
  const mamiGalleryGrid = document.getElementById("mami-gallery-grid");
  m.gallery.items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid";
    const frame = document.createElement("div");
    frame.className = "polaroid__photo";
    frame.appendChild(buildVisual(item, "Tambah Foto"));
    const date = document.createElement("p");
    date.className = "polaroid__date";
    date.textContent = item.date;
    const cap = document.createElement("p");
    cap.className = "polaroid__caption";
    cap.textContent = item.caption;
    btn.append(frame, date, cap);
    btn.addEventListener("click", () => openLightbox(item, "Foto Bersama Mami"));
    mamiGalleryGrid.appendChild(btn);
  });

  setText("mami-surprise-eyebrow", m.surprise.eyebrow);
  setText("mami-surprise-title", m.surprise.title);
  setText("mami-surprise-subtitle", m.surprise.subtitle);
  setText("mami-surprise-btn-label", m.surprise.buttonLabel);
  setText("mami-secret-note", m.surprise.secretNote);
  setText("mami-footer-quote", `"${m.footerQuote}"`);

  // ============================================================
  //  POPULATE PAPI ROOM
  // ============================================================
  const p = data.papi;
  setText("papi-nav-label", `${p.badge} · ${p.label}`);
  setText("papi-hero-badge", `${p.badge} · ${p.dateLabel}`);
  setText("papi-hero-greeting", p.heroGreeting);
  setText("papi-hero-name", p.heroName);
  setText("papi-hero-subtitle", p.heroSubtitle);
  setSrc("papi-hero-image", p.heroPhoto || p.heroArt, p.heroArt);
  setText("papi-date-stamp", `Untuk ${p.label}, dengan hormat`);

  setText("papi-letter-eyebrow", p.letter.eyebrow);
  setText("papi-letter-title", p.letter.title);
  setText("papi-letter-salutation", p.letter.salutation);
  const papiLetterBody = document.getElementById("papi-letter-paragraphs");
  p.letter.paragraphs.forEach((text) => {
    const para = document.createElement("p");
    para.textContent = text;
    papiLetterBody.appendChild(para);
  });
  setText("papi-letter-closing", p.letter.closing);
  setText("papi-letter-signature", p.letter.signature || data.general.senderName);

  setText("papi-lessons-eyebrow", p.lessons.eyebrow);
  setText("papi-lessons-title", p.lessons.title);
  setText("papi-lessons-subtitle", p.lessons.subtitle);
  const papiLessonsList = document.getElementById("papi-lessons-list");
  p.lessons.items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "timeline-item";
    const num = document.createElement("span");
    num.className = "timeline-item__num";
    num.textContent = item.number;
    const body = document.createElement("div");
    body.className = "timeline-item__body";
    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    const desc = document.createElement("p");
    desc.textContent = item.text;
    body.append(h3, desc);
    li.append(num, body);
    papiLessonsList.appendChild(li);
  });

  setText("papi-gallery-eyebrow", p.gallery.eyebrow);
  setText("papi-gallery-title", p.gallery.title);
  setText("papi-gallery-subtitle", p.gallery.subtitle);
  const papiGalleryGrid = document.getElementById("papi-gallery-grid");
  p.gallery.items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "archive-card";
    const frame = document.createElement("div");
    frame.className = "archive-card__photo";
    frame.appendChild(buildVisual(item, "Tambah Foto"));
    const meta = document.createElement("div");
    const date = document.createElement("p");
    date.className = "archive-card__date";
    date.textContent = item.date;
    const cap = document.createElement("p");
    cap.className = "archive-card__caption";
    cap.textContent = item.caption;
    meta.append(date, cap);
    btn.append(frame, meta);
    btn.addEventListener("click", () => openLightbox(item, "Foto Bersama Papi"));
    papiGalleryGrid.appendChild(btn);
  });

  setText("papi-surprise-eyebrow", p.surprise.eyebrow);
  setText("papi-surprise-title", p.surprise.title);
  setText("papi-surprise-subtitle", p.surprise.subtitle);
  setText("papi-surprise-btn-label", p.surprise.buttonLabel);
  setText("papi-secret-note", p.surprise.secretNote);
  setText("papi-footer-quote", `"${p.footerQuote}"`);

  // ============================================================
  //  SURPRISE NOTE REVEAL
  // ============================================================
  function wireSurprise(btnId, labelId, contentId, openedText, theme) {
    const btn = document.getElementById(btnId);
    const content = document.getElementById(contentId);
    if (!btn || !content) return;
    btn.addEventListener("click", () => {
      if (!content.hidden) return;
      content.hidden = false;
      btn.classList.add("is-opened");
      setText(labelId, openedText);
      spawnBurst(btn, theme, 32);
    });
  }

  wireSurprise("mami-surprise-btn", "mami-surprise-btn-label", "mami-surprise-content", m.surprise.openedLabel, "mami");
  wireSurprise("papi-surprise-btn", "papi-surprise-btn-label", "papi-surprise-content", p.surprise.openedLabel, "papi");

  function spawnBurst(originEl, theme, count = 16) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors =
      theme === "mami"
        ? ["#B35A58", "#E8C6BE", "#8FA18C", "#D9A066"]
        : ["#D4A359", "#F3EEE3", "#8E7041", "#5A6C7E"];

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "burst-piece";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 120;
      piece.style.left = `${cx}px`;
      piece.style.top = `${cy}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 20}px`);
      piece.style.setProperty("--rot", `${(Math.random() - 0.5) * 320}deg`);
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1000);
    }
  }

  // ============================================================
  //  LIGHTBOX
  // ============================================================
  const lightbox = document.getElementById("lightbox");
  const lightboxVisual = document.getElementById("lightbox-visual");

  function openLightbox(item, fallbackLabel) {
    lightboxVisual.innerHTML = "";
    lightboxVisual.appendChild(buildVisual(item, fallbackLabel));
    setText("lightbox-date", item.date);
    setText("lightbox-caption", item.caption);
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // ============================================================
  //  ROUTING (#, #mami, #papi)
  // ============================================================
  const views = {
    portal: document.getElementById("view-portal"),
    mami: document.getElementById("view-mami"),
    papi: document.getElementById("view-papi"),
  };

  let currentView = "portal";

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  function refreshReveals(activeEl) {
    activeEl.querySelectorAll(".reveal").forEach((el) => {
      el.classList.remove("is-visible");
      observer.observe(el);
    });
  }

  function showView(name, pushHash = true) {
    const target = views[name] ? name : "portal";
    currentView = target;
    document.body.dataset.view = target;

    Object.entries(views).forEach(([key, el]) => {
      el.hidden = key !== target;
    });

    if (pushHash) {
      const nextHash = target === "portal" ? "" : `#${target}`;
      if (window.location.hash !== nextHash) {
        history.pushState(null, "", nextHash || window.location.pathname + window.location.search);
      }
    }

    document.title =
      target === "mami"
        ? `Selamat Hari Ibu, ${data.mami.label}`
        : target === "papi"
          ? `Selamat Hari Ayah, ${data.papi.label}`
          : data.general.siteTitle;

    window.scrollTo({ top: 0, behavior: "instant" });
    refreshReveals(views[target]);
    initParticles(target);
  }

  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => showView(btn.dataset.go));
  });

  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace("#", "").toLowerCase();
    if (h === "mami" || h === "papi") showView(h, false);
    else if (h === "") showView("portal", false);
  });

  // ============================================================
  //  AMBIENT CANVAS PARTICLES
  // ============================================================
  const canvas = document.getElementById("ambientCanvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles(mode) {
    if (reduceMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const count = mode === "portal" ? 16 : 24;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: mode === "mami" ? 3.5 + Math.random() * 4.5 : 1.5 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * (mode === "mami" ? 0.35 : 0.16),
      vy: mode === "mami" ? 0.25 + Math.random() * 0.45 : -0.15 - Math.random() * 0.22,
      a: 0.16 + Math.random() * 0.28,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.015,
    }));
  }

  function drawParticles() {
    if (!reduceMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.rot += pt.vr;

        if (pt.y > canvas.height + 20) pt.y = -20;
        if (pt.y < -20) pt.y = canvas.height + 20;
        if (pt.x > canvas.width + 20) pt.x = -20;
        if (pt.x < -20) pt.x = canvas.width + 20;

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.globalAlpha = pt.a;

        if (currentView === "mami") {
          ctx.fillStyle = "#D99E9A";
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.r, pt.r * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (currentView === "papi") {
          ctx.fillStyle = "#D4A359";
          ctx.beginPath();
          ctx.arc(0, 0, pt.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#C6B6A6";
          ctx.beginPath();
          ctx.arc(0, 0, pt.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });
    }
    rafId = requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles(currentView);
  });

  // Boot initial view from URL hash
  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  showView(initialHash === "mami" || initialHash === "papi" ? initialHash : "portal", false);
  if (!rafId && !reduceMotion) drawParticles();
})();
