/* ==========================================================================
   PORTFOLIO CÁ NHÂN TRẦN HOÀNG VIỆT — DỮ LIỆU & TƯƠNG TÁC TINH TẾ
   Tự tối ưu hiệu năng trên máy yếu, màn hình cảm ứng và prefers-reduced-motion
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA || {};

  /* ------------------------------------------------------------------------
     1. PHÁT HIỆN MÁY YẾU / GIẢM CHUYỂN ĐỘNG (PERF-LITE)
     ------------------------------------------------------------------------ */
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const cores = typeof navigator.hardwareConcurrency === "number" ? navigator.hardwareConcurrency : 4;
  const memGb = typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : 4;

  const isPerfLite =
    reducedMotionQuery.matches ||
    !finePointerQuery.matches ||
    cores <= 2 ||
    memGb <= 2;

  if (isPerfLite) {
    document.documentElement.classList.add("perf-lite");
  }

  /* ------------------------------------------------------------------------
     2. BIỂU TƯỢNG SVG ĐỒNG NHẤT (NÉT 1.5PX — KHÔNG DÙNG EMOJI)
     ------------------------------------------------------------------------ */
  const SVG_NS = "http://www.w3.org/2000/svg";

  function makeSvg(paths, viewBox = "0 0 24 24", className = "") {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);

    paths.forEach((def) => {
      const el = document.createElementNS(SVG_NS, def.tag || "path");
      Object.keys(def).forEach((key) => {
        if (key !== "tag") el.setAttribute(key, def[key]);
      });
      svg.appendChild(el);
    });
    return svg;
  }

  const ICONS = {
    gmail: () =>
      makeSvg([
        { tag: "rect", x: "3", y: "5", width: "18", height: "14", rx: "2" },
        { d: "M3.5 6.5L12 13l8.5-6.5" }
      ]),
    facebook: () =>
      makeSvg([
        { tag: "rect", x: "3", y: "3", width: "18", height: "18", rx: "4" },
        { d: "M15 8h-1.8a2.2 2.2 0 0 0-2.2 2.2V21" },
        { d: "M9 13.5h5.5" }
      ]),
    zalo: () =>
      makeSvg([
        { d: "M4.5 17.5L3.5 21l3.8-1.1A8.5 8.5 0 1 0 4.5 17.5Z" },
        { d: "M8.8 9.2h6.4l-6.4 5.6h6.4" }
      ]),
    discord: () =>
      makeSvg([
        { d: "M8.5 17.5c-1.8-.4-3.3-1.2-4.3-2.3.2-3.4 1-6.5 2.4-9 1.2-.8 2.5-1.2 3.8-1.4l.7 1.4a11 11 0 0 1 1.8 0l.7-1.4c1.3.2 2.6.6 3.8 1.4 1.4 2.5 2.2 5.6 2.4 9-1 1.1-2.5 1.9-4.3 2.3l-.9-1.5" },
        { d: "M8.5 17.5l.9-1.5" },
        { tag: "circle", cx: "9.5", cy: "12.2", r: "1.1" },
        { tag: "circle", cx: "14.5", cy: "12.2", r: "1.1" }
      ]),
    external: () =>
      makeSvg([
        { d: "M7 17L17 7" },
        { d: "M9 7h8v8" }
      ], "0 0 24 24", "contact-arrow"),
    copy: () =>
      makeSvg([
        { tag: "rect", x: "9", y: "9", width: "11", height: "11", rx: "2" },
        { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }
      ]),
    /* Biểu tượng hình học cổ phong tối giản cho khung Lưu bạch */
    emptyIntro: () =>
      makeSvg([
        { tag: "circle", cx: "12", cy: "12", r: "8.8" },
        { d: "M5.4 15.2l4.2-4.6 3.2 3.1 2.4-2.2 3.4 3.7" },
        { d: "M7 17.6h10" }
      ], "0 0 24 24", "luu-bach-icon"),
    emptySkills: () =>
      makeSvg([
        { tag: "rect", x: "3.5", y: "3.5", width: "17", height: "17", rx: "1.5" },
        { tag: "rect", x: "7.5", y: "7.5", width: "9", height: "9", rx: "1" },
        { d: "M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4" }
      ], "0 0 24 24", "luu-bach-icon"),
    emptyAchievements: () =>
      makeSvg([
        { d: "M6.5 5.5h11a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 17V7a1.5 1.5 0 0 1 1.5-1.5Z" },
        { d: "M9 9.5h6M9 12.5h6M9 15.5h3.5" },
        { d: "M3 7.5v9M21 7.5v9" }
      ], "0 0 24 24", "luu-bach-icon")
  };

  /* ------------------------------------------------------------------------
     3. THÔNG BÁO NỔI (TOAST)
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-open");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-open");
    }, 2800);
  }

  function copyToClipboard(text, feedback) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(feedback || "Đã sao chép"))
        .catch(() => fallbackCopy(text, feedback));
    } else {
      fallbackCopy(text, feedback);
    }
  }

  function fallbackCopy(text, feedback) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(feedback || "Đã sao chép");
    } catch (_) {
      showToast("Không thể sao chép tự động");
    }
    document.body.removeChild(area);
  }

  /* ------------------------------------------------------------------------
     4. KẾT XUẤT NỘI DUNG TỪ PORTFOLIO_DATA (LƯU BẠCH HOẶC ĐẦY ĐỦ)
     ------------------------------------------------------------------------ */
  function createLuuBach(iconFactory, text) {
    const box = document.createElement("div");
    box.className = "luu-bach";
    box.appendChild(iconFactory());

    const p = document.createElement("p");
    p.className = "luu-bach-text";
    p.textContent = text;
    box.appendChild(p);
    return box;
  }

  function renderIdentity() {
    const name = DATA.name || "Trần Hoàng Việt";
    const seal = DATA.sealChar || "越";

    ["hero-title", "nav-name", "footer-name"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = name;
    });

    ["hero-seal-char", "nav-seal", "footer-seal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = seal;
    });

    const epigraphEl = document.getElementById("hero-epigraph");
    if (epigraphEl) {
      if (DATA.epigraph && DATA.epigraph.trim()) {
        epigraphEl.textContent = DATA.epigraph.trim();
        epigraphEl.hidden = false;
      } else {
        epigraphEl.hidden = true;
      }
    }

    const avatarSlot = document.getElementById("hero-avatar-slot");
    if (avatarSlot) {
      if (DATA.avatar && DATA.avatar.trim()) {
        const frame = document.createElement("div");
        frame.className = "hero-avatar-frame";
        const img = document.createElement("img");
        img.src = DATA.avatar.trim();
        img.alt = DATA.avatarAlt || name;
        frame.appendChild(img);
        avatarSlot.replaceChildren(frame);
        avatarSlot.hidden = false;
      } else {
        avatarSlot.hidden = true;
      }
    }
  }

  function renderIntro() {
    const container = document.getElementById("intro-body");
    if (!container) return;

    const intro = DATA.intro || {};
    const paragraphs = Array.isArray(intro.paragraphs)
      ? intro.paragraphs.filter((p) => typeof p === "string" && p.trim())
      : [];
    const meta = Array.isArray(intro.meta)
      ? intro.meta.filter((m) => m && m.label && m.value)
      : [];

    if (paragraphs.length === 0 && meta.length === 0) {
      container.replaceChildren(
        createLuuBach(
          ICONS.emptyIntro,
          intro.emptyText || "Khoảng lưu bạch — Phần giới thiệu bản thân đang được chuẩn bị."
        )
      );
      return;
    }

    const frag = document.createDocumentFragment();

    if (paragraphs.length > 0) {
      const prose = document.createElement("div");
      prose.className = "intro-prose";
      paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        prose.appendChild(p);
      });
      frag.appendChild(prose);
    }

    if (meta.length > 0) {
      const dl = document.createElement("dl");
      dl.className = "intro-meta";
      meta.forEach((item) => {
        const wrap = document.createElement("div");
        wrap.className = "intro-meta-item";
        const dt = document.createElement("dt");
        dt.className = "intro-meta-label";
        dt.textContent = item.label;
        const dd = document.createElement("dd");
        dd.className = "intro-meta-value";
        dd.style.margin = "0";
        dd.textContent = item.value;
        wrap.appendChild(dt);
        wrap.appendChild(dd);
        dl.appendChild(wrap);
      });
      frag.appendChild(dl);
    }

    container.replaceChildren(frag);
  }

  function renderContacts() {
    const list = document.getElementById("contact-list");
    if (!list) return;

    const contacts = Array.isArray(DATA.contacts) ? DATA.contacts : [];
    const frag = document.createDocumentFragment();

    contacts.forEach((c) => {
      const li = document.createElement("li");
      li.className = "contact-item";

      const link = document.createElement("a");
      link.className = "contact-link";
      link.href = c.href;
      if (c.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.setAttribute("aria-label", `${c.label}: ${c.display}`);

      const iconWrap = document.createElement("span");
      iconWrap.className = "contact-icon";
      const iconFn = ICONS[c.id] || ICONS.external;
      iconWrap.appendChild(iconFn());

      const textWrap = document.createElement("span");
      textWrap.className = "contact-text";
      const labelEl = document.createElement("span");
      labelEl.className = "contact-label";
      labelEl.textContent = c.label;
      const valEl = document.createElement("span");
      valEl.className = "contact-value";
      valEl.textContent = c.display;
      textWrap.appendChild(labelEl);
      textWrap.appendChild(valEl);

      link.appendChild(iconWrap);
      link.appendChild(textWrap);
      link.appendChild(ICONS.external());
      li.appendChild(link);

      if (c.copyValue) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "copy-btn";
        btn.setAttribute("aria-label", `Sao chép ${c.label}`);
        btn.appendChild(ICONS.copy());
        const span = document.createElement("span");
        span.textContent = "Sao chép";
        btn.appendChild(span);
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          copyToClipboard(c.copyValue, c.copyFeedback);
        });
        li.appendChild(btn);
      }

      frag.appendChild(li);
    });

    list.replaceChildren(frag);
  }

  function renderSkills() {
    const container = document.getElementById("skills-body");
    if (!container) return;

    const skills = DATA.skills || {};
    const items = Array.isArray(skills.items)
      ? skills.items.filter((s) => s && s.name)
      : [];

    if (items.length === 0) {
      container.replaceChildren(
        createLuuBach(
          ICONS.emptySkills,
          skills.emptyText || "Đang cập nhật — Danh mục kỹ năng sẽ được bổ sung tại đây."
        )
      );
      return;
    }

    const ul = document.createElement("ul");
    ul.className = "skill-ledger";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "skill-row";

      const top = document.createElement("div");
      top.className = "skill-row-top";
      const h3 = document.createElement("h3");
      h3.className = "skill-name";
      h3.textContent = item.name;
      top.appendChild(h3);

      if (item.category) {
        const cat = document.createElement("span");
        cat.className = "skill-cat";
        cat.textContent = item.category;
        top.appendChild(cat);
      }

      li.appendChild(top);

      if (item.detail) {
        const p = document.createElement("p");
        p.className = "skill-detail";
        p.textContent = item.detail;
        li.appendChild(p);
      }
      ul.appendChild(li);
    });

    container.replaceChildren(ul);
  }

  function renderAchievements() {
    const container = document.getElementById("achievements-body");
    if (!container) return;

    const ach = DATA.achievements || {};
    const items = Array.isArray(ach.items)
      ? ach.items.filter((a) => a && a.title)
      : [];

    if (items.length === 0) {
      container.replaceChildren(
        createLuuBach(
          ICONS.emptyAchievements,
          ach.emptyText || "Đang cập nhật — Các cột mốc và thành tích sẽ được ghi nhận tại đây."
        )
      );
      return;
    }

    const ul = document.createElement("ul");
    ul.className = "achievement-ledger";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "achievement-row";

      const year = document.createElement("span");
      year.className = "achievement-year";
      year.textContent = item.year || "—";

      const body = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "achievement-title";
      h3.textContent = item.title;
      body.appendChild(h3);

      if (item.issuer) {
        const issuer = document.createElement("p");
        issuer.className = "achievement-issuer";
        issuer.textContent = item.issuer;
        body.appendChild(issuer);
      }

      if (item.detail) {
        const detail = document.createElement("p");
        detail.className = "achievement-detail";
        detail.textContent = item.detail;
        body.appendChild(detail);
      }

      li.appendChild(year);
      li.appendChild(body);
      ul.appendChild(li);
    });

    container.replaceChildren(ul);
  }

  renderIdentity();
  renderIntro();
  renderContacts();
  renderSkills();
  renderAchievements();

  /* ------------------------------------------------------------------------
     5. THANH ĐIỀU HƯỚNG, CUỘN ĐÁNH DẤU MỤC & MENU DI ĐỘNG
     ------------------------------------------------------------------------ */
  const headerEl = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function clearActiveNav() {
    navLinks.forEach((l) => l.classList.remove("is-active"));
  }

  function updateHeaderScroll() {
    if (!headerEl) return;
    headerEl.classList.toggle("is-scrolled", window.scrollY > 18);
    if (window.scrollY < 160) {
      clearActiveNav();
    }
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Đóng trình đơn điều hướng" : "Mở trình đơn điều hướng");
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sections = ["gioi-thieu", "lien-he", "ky-nang", "thanh-tich"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          clearActiveNav();
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((l) => {
              l.classList.toggle("is-active", l.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     6. TƯƠNG TÁC ẤN TRIỆN CHU SA
     ------------------------------------------------------------------------ */
  const heroSeal = document.getElementById("hero-seal");
  const rippleLayer = document.getElementById("ripple-layer");

  function spawnRipple(x, y, cinnabar = false) {
    if (isPerfLite || !rippleLayer) return;
    if (rippleLayer.childElementCount >= 4) {
      rippleLayer.firstElementChild.remove();
    }
    const ring = document.createElement("span");
    ring.className = cinnabar ? "water-ripple is-cinnabar" : "water-ripple";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.addEventListener("animationend", () => ring.remove(), { once: true });
    rippleLayer.appendChild(ring);
  }

  if (heroSeal) {
    heroSeal.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = heroSeal.getBoundingClientRect();
      spawnRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
      showToast(DATA.sealNote || "Vũ quá thiên thanh vân phá xứ — Trời xanh sau mưa nơi mây tan.");
    });
  }

  /* ------------------------------------------------------------------------
     7. VẦNG KHÓI LAM BÁM TRỎ CHUỘT, GỢN SÓNG MẶT NƯỚC & PARALLAX SƯƠNG MÙ
     (Tự ngủ vòng lặp rAF khi chuột đứng yên — 0% CPU khi nhàn rỗi)
     ------------------------------------------------------------------------ */
  if (!isPerfLite) {
    const mistEl = document.getElementById("cursor-mist");
    const heroImg = document.getElementById("hero-parallax-img");
    const heroMist = document.getElementById("hero-mist-veil");
    const heroSec = document.getElementById("mo-dau");

    let heroVisible = true;
    if ("IntersectionObserver" in window && heroSec) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0].isIntersecting;
        },
        { threshold: 0 }
      );
      heroObs.observe(heroSec);
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let curX = targetX;
    let curY = targetY;
    let parallaxX = 0;
    let parallaxY = 0;
    let rafId = null;
    let hasPointer = false;

    function tick() {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;

      if (mistEl) {
        mistEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }

      if (heroVisible) {
        const normX = curX / Math.max(window.innerWidth, 1) - 0.5;
        const normY = curY / Math.max(window.innerHeight, 1) - 0.5;
        parallaxX += (normX - parallaxX) * 0.1;
        parallaxY += (normY - parallaxY) * 0.1;

        if (heroImg) {
          const ix = (-parallaxX * 18).toFixed(2);
          const iy = (-parallaxY * 12).toFixed(2);
          heroImg.style.transform = `translate3d(${ix}px, ${iy}px, 0) scale(1.03)`;
        }
        if (heroMist) {
          const mx = (parallaxX * 26).toFixed(2);
          const my = (parallaxY * 16).toFixed(2);
          heroMist.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        }
      }

      const settled =
        Math.abs(targetX - curX) < 0.35 &&
        Math.abs(targetY - curY) < 0.35;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function wakeLoop() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!hasPointer) {
          hasPointer = true;
          curX = targetX;
          curY = targetY;
          if (mistEl) mistEl.classList.add("is-visible");
        }
        wakeLoop();
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      if (mistEl) mistEl.classList.remove("is-visible");
    });

    document.addEventListener("pointerenter", () => {
      if (hasPointer && mistEl) mistEl.classList.add("is-visible");
    });

    document.addEventListener(
      "click",
      (e) => {
        if (e.button !== 0) return;
        // Tạo gợn sóng nước thanh nhẹ tại điểm nhấn chuột
        spawnRipple(e.clientX, e.clientY, false);
      },
      { passive: true }
    );
  }
})();
