
/* ============================================================
   Application logic — everything below renders from
   CLINIC_CONFIG + I18N. No clinic data is hardcoded here.
   ============================================================ */
(function () {
  "use strict";

  const LANGS = ["mr", "hi", "en"];
  const cfg = CLINIC_CONFIG;

  /* ---------- Helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  // Escape dynamic text before injecting into HTML (XSS-safe rendering)
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Indian number format: 1499 -> ₹1,499 (identical in every language)
  function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function rateById(id) {
    return cfg.rates.find((r) => r.id === id) || null;
  }

  function waLink(message) {
    return "https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent(message);
  }

  /* ---------- Language state (session only — no patient data stored) ---------- */
  let lang = cfg.defaultLanguage;
  try {
    const saved = sessionStorage.getItem("clinic-lang-v2");
    if (LANGS.includes(saved)) lang = saved;
  } catch (e) { /* sessionStorage unavailable — fall back to default */ }
  let rateLang = lang; // rate card has its own toggle, synced on global switch

  const t = () => I18N[lang];
  const tr = (obj, l) => (obj && (obj[l || lang] || obj.en)) || "";

  /* ---------- Static config bindings ---------- */
  function applyConfig() {
    const values = {
      clinicName: cfg.clinicName,
      city: cfg.city,
      cityShort: cfg.cityShort,
      specialty: tr(cfg.specialtyLocal),
      openingHoursShort: tr(cfg.openingHoursShort),
      consultationPrice: "₹" + ((cfg.rates.find((r) => r.id === "general-consultation") || {}).price || 500).toLocaleString("en-IN"),
      address: cfg.address,
      phoneDisplay: cfg.phoneDisplay,
      email: cfg.email,
      openingHours: cfg.openingHours,
      weeklyClosingDay: cfg.weeklyClosingDay,
      lastRateUpdate: cfg.lastRateUpdate,
      invoiceNumber: cfg.invoice.number,
      invoiceDate: cfg.invoice.date,
      patientName: cfg.invoice.patientName
    };
    $$("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (key in values) el.textContent = values[key];
    });
    $$("[data-config-src]").forEach((el) => { el.src = cfg.logo; });

    const hrefs = {
      phoneHref: "tel:" + cfg.phone,
      emailHref: "mailto:" + cfg.email,
      mapUrl: cfg.mapUrl,
      whatsappHref: waLink(t().whatsappGreeting)
    };
    $$("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      if (key in hrefs) el.href = hrefs[key];
    });

    const floatBtn = $("#whatsappFloat");
    if (floatBtn) floatBtn.href = waLink(t().whatsappGreeting);

    document.title = cfg.clinicName + ", Baner, Pune — " + cfg.tagline;
    $("#currentYear").textContent = new Date().getFullYear();
  }

  /* ---------- Icons in static HTML ---------- */
  function hydrateIcons(root) {
    $$("[data-icon]", root).forEach((el) => {
      if (!el.firstChild) el.innerHTML = icon(el.getAttribute("data-icon"));
    });
  }

  /* ---------- Dynamic sections ---------- */
  function renderFacilities() {
    $("#facilityList").innerHTML = cfg.facilities
      .map((f) => "<li>" + iconSpan("check") + "<span>" + esc(tr(f)) + "</span></li>")
      .join("");
  }

  function iconSpan(name) {
    return '<span data-icon="' + esc(name) + '">' + icon(name) + "</span>";
  }

  function renderGallery() {
    $("#gallery").innerHTML = cfg.gallery.map((g) =>
      '<figure data-lightbox tabindex="0" role="button" aria-label="' + esc(tr(g.caption)) + '" data-caption="' + esc(tr(g.caption)) + '">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" width="1000" height="750">' +
      "<figcaption>" + esc(tr(g.caption)) + "</figcaption></figure>"
    ).join("");
  }

  function renderDoctors() {
    const d = t();
    $("#doctorGrid").innerHTML = cfg.doctors.map((doc) =>
      '<article class="doctor-card reveal">' +
        '<div class="doctor-card__photo">' +
          '<img src="' + esc(doc.photo) + '" alt="' + esc(doc.photoAlt) + '" loading="lazy" width="800" height="1000">' +
        "</div>" +
        '<div class="doctor-card__body">' +
          "<h3>" + esc(doc.name) + "</h3>" +
          '<p class="doctor-card__title">' + esc(tr(doc.title)) + "</p>" +
          '<ul class="doctor-card__meta">' +
            metaRow("badge-check", d.qualifications, doc.qualifications) +
            metaRow("stethoscope", d.specialization, tr(doc.specialization)) +
            metaRow("activity", d.experience, tr(doc.experience)) +
            metaRow("shield-check", d.council, doc.council) +
            metaRow("file-text", d.registrationNo, doc.registrationNo) +
            metaRow("clock", d.availability, tr(doc.availability)) +
          "</ul>" +
          '<a class="btn btn--primary btn--sm" href="#appointment" data-doctor="' + esc(doc.name) + '">' +
            iconSpan("calendar") + "<span>" + esc(d.bookAppointment) + "</span></a>" +
        "</div>" +
      "</article>"
    ).join("");

    // Pre-select the doctor in the appointment form
    $$("[data-doctor]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const select = $("#fDoctor");
        if (select) select.value = btn.getAttribute("data-doctor");
      });
    });
  }

  function metaRow(iconName, label, value) {
    return "<li>" + iconSpan(iconName) + "<span><strong>" + esc(label) + ":</strong> " + esc(value) + "</span></li>";
  }

  function renderServices() {
    const d = t();
    $("#serviceGrid").innerHTML = cfg.services.map((s) => {
      const rate = rateById(s.rateId);
      const price = rate
        ? '<div class="service-card__price"><small>' + esc(d.perVisit) + "</small>" + money(rate.price) + "</div>"
        : "<span></span>";
      return '<article class="service-card reveal">' +
        '<span class="service-card__icon">' + icon(s.icon) + "</span>" +
        "<h3>" + esc(tr(s.name)) + "</h3>" +
        "<p>" + esc(tr(s.desc)) + "</p>" +
        '<div class="service-card__foot">' + price +
          '<button type="button" class="service-card__details" data-rate-target="' + esc(s.rateId) + '">' +
            "<span>" + esc(d.viewDetails) + "</span>" + iconSpan("arrow-right") +
          "</button>" +
        "</div></article>";
    }).join("");

    // View Details -> scroll to rate card and highlight the matching row
    $$("[data-rate-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-rate-target");
        document.getElementById("rate-card").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          const row = document.getElementById("rate-" + id);
          if (!row) return;
          $$(".rate-row.is-highlight").forEach((r) => r.classList.remove("is-highlight"));
          row.classList.add("is-highlight");
          setTimeout(() => row.classList.remove("is-highlight"), 2600);
        }, 550);
      });
    });
  }

  /* Rate card — own language toggle; prices identical in all languages */
  function renderRateCard() {
    const d = I18N[rateLang];
    $("#rateCardBody").innerHTML = cfg.rateCategories.map((cat) => {
      const rows = cfg.rates.filter((r) => r.category === cat.id).map((r) =>
        '<div class="rate-row" id="rate-' + esc(r.id) + '">' +
          '<div class="rate-row__text"><strong>' + esc(tr(r.name, rateLang)) + "</strong>" +
          "<small>" + esc(tr(r.desc, rateLang)) + "</small></div>" +
          '<div class="rate-row__price">' + money(r.price) +
            "<small>" + esc(d.perVisit) + "</small></div>" +
        "</div>"
      ).join("");
      return rows
        ? '<div class="rate-group"><h3 class="rate-group__title">' + esc(tr(cat.name, rateLang)) + "</h3>" + rows + "</div>"
        : "";
    }).join("");

    // Rate-card chrome follows the rate language too
    const foot = $(".rate-card__foot");
    if (foot) {
      foot.querySelector("p").textContent = d.rateNote;
    }
    const updatedLabel = $(".rate-card__updated");
    if (updatedLabel) {
      updatedLabel.childNodes[0].textContent = d.lastUpdated + ": ";
    }
    $$("[data-rate-lang]").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.getAttribute("data-rate-lang") === rateLang));
    });
  }

  function renderBill() {
    const d = t();
    let subtotal = 0;
    $("#invoiceBody").innerHTML = cfg.billItems.map((item) => {
      const rate = rateById(item.rateId);
      if (!rate) return "";
      const lineTotal = rate.price * item.qty;
      subtotal += lineTotal;
      return "<tr><td>" + esc(tr(rate.name)) + '</td><td class="num">' + item.qty +
        '</td><td class="num">' + money(rate.price) + '</td><td class="num">' + money(lineTotal) + "</td></tr>";
    }).join("");
    $("#invoiceFoot").innerHTML =
      '<tr class="invoice__subtotal"><td colspan="3">' + esc(d.subtotal) + '</td><td class="num">' + money(subtotal) + "</td></tr>" +
      '<tr class="invoice__total"><td colspan="3">' + esc(d.total) + '</td><td class="num">' + money(subtotal) + "</td></tr>";
  }

  function renderTransparency() {
    $("#transparencyGrid").innerHTML = t().transparencyCards.map((c) =>
      '<article class="info-card reveal"><span class="info-card__icon">' + icon(c.icon) + "</span>" +
      "<h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p></article>"
    ).join("");
  }

  function renderRights() {
    $("#rightsGrid").innerHTML = t().rights.map((r, i) =>
      '<article class="right-card reveal"><span class="right-card__num" aria-hidden="true">' + (i + 1) + "</span>" +
      "<div><h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></div></article>"
    ).join("");
  }

  function renderFaqs() {
    $("#faqList").innerHTML = t().faqs.map((f, i) =>
      '<div class="faq-item">' +
        '<h3><button type="button" class="faq-item__q" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '">' +
          "<span>" + esc(f.q) + "</span>" + iconSpan("chevron-down") +
        "</button></h3>" +
        '<div class="faq-item__a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '">' +
          "<p>" + esc(f.a) + "</p></div>" +
      "</div>"
    ).join("");

    $$(".faq-item__q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const panel = item.querySelector(".faq-item__a");
        const isOpen = item.classList.contains("is-open");
        // Close others (accordion behaviour)
        $$(".faq-item.is-open").forEach((open) => {
          open.classList.remove("is-open");
          open.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
          open.querySelector(".faq-item__a").style.maxHeight = "0px";
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  function renderSocial() {
    const links = [];
    if (cfg.socialLinks.instagram) {
      links.push('<a href="' + esc(cfg.socialLinks.instagram) + '" target="_blank" rel="noopener noreferrer">Instagram</a>');
    }
    if (cfg.socialLinks.facebook) {
      links.push('<a href="' + esc(cfg.socialLinks.facebook) + '" target="_blank" rel="noopener noreferrer">Facebook</a>');
    }
    $("#socialLinks").innerHTML = links.join("");
  }

  /* ---------- Appointment form ---------- */
  function renderFormOptions() {
    const d = t();
    const keep = {
      time: $("#fTime").value, doctor: $("#fDoctor").value, type: $("#fType").value
    };
    const emptyOption = '<option value="">' + esc(d.selectOption) + "</option>";
    $("#fTime").innerHTML = emptyOption + cfg.timeSlots
      .map((s) => '<option value="' + esc(s) + '">' + esc(s) + "</option>").join("");
    $("#fDoctor").innerHTML = emptyOption + cfg.doctors
      .map((doc) => '<option value="' + esc(doc.name) + '">' + esc(doc.name) + " — " + esc(tr(doc.specialization)) + "</option>").join("");
    $("#fType").innerHTML = emptyOption + cfg.appointmentTypes
      .map((a) => '<option value="' + esc(tr(a)) + '">' + esc(tr(a)) + "</option>").join("");
    if (keep.time) $("#fTime").value = keep.time;
    if (keep.doctor) $("#fDoctor").value = keep.doctor;
    if (keep.type) $("#fType").value = keep.type;
  }

  function setError(input, errorEl, message) {
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
      return false;
    }
    errorEl.hidden = true;
    input.removeAttribute("aria-invalid");
    return true;
  }

  function validateForm() {
    const d = t();
    const name = $("#fName"), phone = $("#fPhone"), date = $("#fDate");
    const time = $("#fTime"), doctor = $("#fDoctor"), type = $("#fType");
    let firstInvalid = null;
    const check = (input, errId, message) => {
      const ok = setError(input, document.getElementById(errId), message);
      if (!ok && !firstInvalid) firstInvalid = input;
      return ok;
    };

    check(name, "errName", name.value.trim() ? "" : d.errRequired);

    const digits = phone.value.replace(/[\s()-]/g, "").replace(/^\+91/, "").replace(/^91(?=\d{10}$)/, "");
    check(phone, "errPhone",
      !phone.value.trim() ? d.errRequired : (/^[6-9]\d{9}$/.test(digits) ? "" : d.errPhone));

    let dateMsg = "";
    if (!date.value) dateMsg = d.errRequired;
    else {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const chosen = new Date(date.value + "T00:00:00");
      if (isNaN(chosen) || chosen < today) dateMsg = d.errDatePast;
    }
    check(date, "errDate", dateMsg);
    check(time, "errTime", time.value ? "" : d.errRequired);
    check(doctor, "errDoctor", doctor.value ? "" : d.errRequired);
    check(type, "errType", type.value ? "" : d.errRequired);

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function buildWhatsAppUrl() {
    const d = t();
    const niceDate = new Date($("#fDate").value + "T00:00:00")
      .toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const lines = [
      d.whatsappGreeting,
      "",
      d.fieldName + ": " + $("#fName").value.trim(),
      d.fieldPhone + ": " + $("#fPhone").value.trim(),
      d.fieldDate + ": " + niceDate,
      d.fieldTime + ": " + $("#fTime").value,
      d.fieldDoctor + ": " + $("#fDoctor").value,
      d.fieldType + ": " + $("#fType").value
    ];
    return waLink(lines.join("\n"));
  }

  function initForm() {
    const form = $("#appointmentForm");
    const dateInput = $("#fDate");
    dateInput.min = new Date().toISOString().split("T")[0];

    // Clear an error as soon as the patient fixes the field
    $$("input, select", form).forEach((input) => {
      input.addEventListener("input", () => input.removeAttribute("aria-invalid"));
      input.addEventListener("change", () => input.removeAttribute("aria-invalid"));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm()) return;
      // Opens WhatsApp with a prefilled enquiry. The appointment is
      // confirmed only when the clinic replies — stated on the form.
      window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
    });
  }

  /* ---------- Logo reveal splash ---------- */
  function initSplash() {
    const splash = $("#splash");
    if (!splash) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = () => { splash.classList.add("is-done"); setTimeout(() => splash.remove(), 550); };
    if (reduced) { splash.remove(); return; }
    splash.addEventListener("click", done, { once: true });
    setTimeout(done, 1550);
  }

  /* ---------- Bottom nav scrollspy ---------- */
  function initBottomNav() {
    const tabs = $$(".bottom-nav__tab[data-spy]");
    if (!tabs.length || !("IntersectionObserver" in window)) return;
    const byId = {};
    tabs.forEach((tab) => { byId[tab.getAttribute("data-spy")] = tab; });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          tabs.forEach((tab) => tab.classList.toggle("is-active", tab === byId[entry.target.id]));
        }
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    Object.keys(byId).forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
  }

  /* ---------- Language switching ---------- */
  function applyLanguage() {
    const d = t();
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof d[key] === "string") el.textContent = d[key];
    });
    $$("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
    applyConfig();
    renderFacilities();
    renderGallery();
    renderDoctors();
    renderServices();
    renderRateCard();
    renderBill();
    renderTransparency();
    renderRights();
    renderFaqs();
    renderFormOptions();
    initReveal();
  }

  function setLanguage(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    rateLang = next; // keep rate card in sync with the site language
    try { sessionStorage.setItem("clinic-lang-v2", lang); } catch (e) { /* ignore */ }
    applyLanguage();
  }


  /* ---------- Photo lightbox (tap any photo to preview) ---------- */
  function initLightbox() {
    if (document.getElementById("lightbox")) return;
    const box = document.createElement("div");
    box.className = "lightbox"; box.id = "lightbox";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Photo preview");
    box.innerHTML =
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close photo preview">' + icon("x") + "</button>" +
      '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous photo">' + icon("chevron-left") + "</button>" +
      '<img alt="">' +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next photo">' + icon("chevron-right") + "</button>" +
      '<p class="lightbox__caption"></p><p class="lightbox__count"></p>';
    document.body.appendChild(box);
    const img = box.querySelector("img");
    const cap = box.querySelector(".lightbox__caption");
    const count = box.querySelector(".lightbox__count");
    let items = [], idx = 0, lastFocus = null;

    function collect() {
      items = $$("[data-lightbox]").map((el) => {
        const im = el.tagName === "IMG" ? el : el.querySelector("img");
        return { el, src: im ? im.getAttribute("src") : "", caption: el.getAttribute("data-caption") || (im ? im.alt : "") };
      }).filter((i) => i.src);
    }
    function show(i) {
      idx = (i + items.length) % items.length;
      img.src = items[idx].src; img.alt = items[idx].caption;
      cap.textContent = items[idx].caption;
      count.textContent = (idx + 1) + " / " + items.length;
    }
    function open(el) {
      collect();
      const start = items.findIndex((i) => i.el === el);
      lastFocus = document.activeElement;
      show(start >= 0 ? start : 0);
      box.classList.add("is-open");
      document.body.classList.add("lightbox-open");
      box.querySelector(".lightbox__close").focus();
    }
    function close() {
      box.classList.remove("is-open");
      document.body.classList.remove("lightbox-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-lightbox]");
      if (el) { open(el); }
    });
    document.addEventListener("keydown", (e) => {
      if (!box.classList.contains("is-open")) {
        if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute("data-lightbox")) {
          e.preventDefault(); open(document.activeElement);
        }
        return;
      }
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    box.querySelector(".lightbox__close").addEventListener("click", close);
    box.querySelector(".lightbox__prev").addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
    box.querySelector(".lightbox__next").addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    let touchX = null;
    box.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  /* ---------- Header / navigation ---------- */
  function initNav() {
    const header = $("#siteHeader");
    const hamburger = $("#hamburger");
    const nav = $("#mainNav");

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const closeNav = () => {
      nav.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open menu");
      hamburger.innerHTML = iconSpan("menu");
    };
    hamburger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      hamburger.setAttribute("aria-expanded", String(open));
      hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      hamburger.innerHTML = iconSpan(open ? "x" : "menu");
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", closeNav));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(); });
    document.addEventListener("click", (e) => {
      // composedPath() (not e.target): the hamburger handler swaps its icon,
      // which detaches the original click target before this handler runs.
      const path = e.composedPath ? e.composedPath() : [];
      if (nav.classList.contains("is-open") && !path.includes(header)) closeNav();
    });
  }

  /* ---------- Print (rate card / bill only) ---------- */
  function printSection(className) {
    document.body.classList.add(className);
    const cleanup = () => document.body.classList.remove(className);
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1000); // fallback if afterprint does not fire
  }

  /* ---------- Info modal ---------- */
  let lastFocused = null;
  function openModal(kind) {
    const map = {
      privacy: t().modalPrivacy,
      terms: t().modalTerms,
      appointmentInfo: t().modalAppointment,
      patientInfo: t().modalPatient
    };
    const content = map[kind];
    if (!content) return;
    $("#modalTitle").textContent = content.title;
    $("#modalBody").innerHTML = content.body.map((p) => "<p>" + esc(p) + "</p>").join("");
    lastFocused = document.activeElement;
    $("#infoModal").hidden = false;
    document.body.classList.add("modal-open");
    $(".modal__close").focus();
  }
  function closeModal() {
    $("#infoModal").hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }
  function initModal() {
    $$("[data-modal]").forEach((btn) =>
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-modal"))));
    $("#patientInfoBtn").addEventListener("click", () => openModal("patientInfo"));
    $$("[data-modal-close]").forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#infoModal").hidden) closeModal();
    });
  }

  /* ---------- Back to top + reveal animations ---------- */
  function initBackToTop() {
    const btn = $("#backToTop");
    window.addEventListener("scroll", () => {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  let revealObserver = null;
  function initReveal() {
    const items = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Boot ---------- */
  function init() {
    hydrateIcons(document);
    $$("[data-lang]").forEach((btn) =>
      btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang"))));
    $$("[data-rate-lang]").forEach((btn) =>
      btn.addEventListener("click", () => { rateLang = btn.getAttribute("data-rate-lang"); renderRateCard(); }));
    $("#printRateBtn").addEventListener("click", () => printSection("print-rate"));
    $("#printBillBtn").addEventListener("click", () => printSection("print-bill"));
    initSplash();
    initBottomNav();
    initLightbox();
    initNav();
    initForm();
    initModal();
    initBackToTop();
    renderSocial();
    applyLanguage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
