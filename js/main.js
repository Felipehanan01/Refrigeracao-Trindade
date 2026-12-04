/**
 * RT Refrigeração Trindade — Interações, Carrosséis, Animações e Integração WhatsApp
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ========================================================================
     1. Utilitário centralizado de WhatsApp
     ======================================================================== */
  const waModal = document.getElementById("wa-preview-modal");
  const waPreviewText = document.getElementById("wa-preview-text");
  const waCopyBtn = document.getElementById("wa-copy-btn");
  let lastPreviewMessage = "";

  function getConfiguredWhatsApp() {
    if (typeof RT_WHATSAPP !== "string") return "";
    return RT_WHATSAPP.replace(/\D/g, "");
  }

  function openWhatsApp(message) {
    const number = getConfiguredWhatsApp();
    if (number.length >= 10) {
      const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    // Modo pré-publicação: nunca abrir número aleatório
    lastPreviewMessage = message;
    if (waPreviewText) {
      waPreviewText.textContent = message;
    }
    if (waCopyBtn) {
      waCopyBtn.textContent = "Copiar mensagem";
    }
    openModal(waModal);
  }

  document.querySelectorAll("[data-wa-key]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const key = btn.getAttribute("data-wa-key") || "geral";
      const message =
        (typeof RT_MESSAGES !== "undefined" && RT_MESSAGES[key]) ||
        "Olá! Vim pelo site da RT Refrigeração Trindade e gostaria de solicitar um orçamento.";
      openWhatsApp(message);
    });
  });

  if (waCopyBtn) {
    waCopyBtn.addEventListener("click", async () => {
      if (!lastPreviewMessage) return;
      try {
        await navigator.clipboard.writeText(lastPreviewMessage);
        waCopyBtn.textContent = "Mensagem copiada";
      } catch {
        waCopyBtn.textContent = "Selecione e copie o texto acima";
      }
    });
  }

  /* ========================================================================
     2. Cabeçalho Sticky
     ======================================================================== */
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ========================================================================
     3. Menu Mobile Acessível
     ======================================================================== */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileNavClose = document.getElementById("mobile-nav-close");

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove("is-open");
    mobileNav.setAttribute("aria-hidden", "true");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add("is-open");
    mobileNav.setAttribute("aria-hidden", "false");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (mobileNavClose) mobileNavClose.focus();
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", openMobileNav);
    if (mobileNavClose) mobileNavClose.addEventListener("click", closeMobileNav);
    mobileNav.addEventListener("click", (e) => {
      if (e.target === mobileNav) closeMobileNav();
    });
    mobileNav.querySelectorAll("a, button[data-wa-key]").forEach((el) => {
      el.addEventListener("click", closeMobileNav);
    });
  }

  /* ========================================================================
     4. Carrossel do Hero
     ======================================================================== */
  const heroEl = document.getElementById("inicio");
  const slides = Array.from(document.querySelectorAll(".hero__slide"));
  const dots = Array.from(document.querySelectorAll(".hero__dot"));
  const captionEl = document.getElementById("hero-caption");
  const heroPrev = document.getElementById("hero-prev");
  const heroNext = document.getElementById("hero-next");

  let currentSlide = 0;
  let heroTimer = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === currentSlide;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    if (captionEl) {
      const cap = slides[currentSlide].getAttribute("data-caption") || "";
      captionEl.textContent = cap;
    }
  }

  function startHeroAutoplay() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopHeroAutoplay();
    heroTimer = window.setInterval(() => showSlide(currentSlide + 1), 6500);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  if (slides.length) {
    showSlide(0);
    startHeroAutoplay();

    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startHeroAutoplay();
      });
    }
    if (heroNext) {
      heroNext.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startHeroAutoplay();
      });
    }
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        showSlide(idx);
        startHeroAutoplay();
      });
    });

    if (heroEl) {
      heroEl.addEventListener("mouseenter", stopHeroAutoplay);
      heroEl.addEventListener("mouseleave", startHeroAutoplay);
      heroEl.addEventListener("focusin", stopHeroAutoplay);
      heroEl.addEventListener("focusout", startHeroAutoplay);
    }
  }

  /* ========================================================================
     5. Scroll Reveal (Animações suaves de entrada)
     ======================================================================== */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     6. Carrossel de Portfólio & Lightbox
     ======================================================================== */
  const portfolioTrack = document.getElementById("portfolio-track");
  const portfolioPrev = document.getElementById("portfolio-prev");
  const portfolioNext = document.getElementById("portfolio-next");

  if (portfolioTrack && portfolioPrev && portfolioNext) {
    const scrollAmount = () => Math.min(portfolioTrack.clientWidth * 0.8, 380);
    portfolioPrev.addEventListener("click", () => {
      portfolioTrack.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
    });
    portfolioNext.addEventListener("click", () => {
      portfolioTrack.scrollBy({ left: scrollAmount(), behavior: "smooth" });
    });
  }

  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  document.querySelectorAll(".portfolio-item, .detail-photo[data-lightbox]").forEach((item) => {
    const openItem = () => {
      const img = item.querySelector("img");
      const title =
        item.querySelector(".portfolio-item__title")?.textContent ||
        item.querySelector("figcaption")?.textContent ||
        "";
      const sub = item.querySelector(".portfolio-item__sub")?.textContent || "";
      if (img && lightboxImg) {
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = sub ? `${title} — ${sub}` : title;
      }
      openModal(lightboxModal);
    };

    item.addEventListener("click", openItem);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openItem();
      }
    });
  });

  /* ========================================================================
     7. Controle Genérico de Modais
     ======================================================================== */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
    modal.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(modal));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileNav();
      document.querySelectorAll(".modal.is-open").forEach(closeModal);
    }
  });

  /* ========================================================================
     8. FAQ Accordion
     ======================================================================== */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ========================================================================
     8.5 Abas e Cards Interativos de Serviços (Construção / Venda / Manutenção / Walk-in / Ilha)
     ======================================================================== */
  const serviceTabs = Array.from(document.querySelectorAll("[data-service-tab]"));
  const serviceCards = Array.from(document.querySelectorAll(".service-card[data-service-select]"));
  const servicePanels = {
    construcao: document.getElementById("panel-construcao"),
    venda: document.getElementById("panel-venda"),
    manutencao: document.getElementById("panel-manutencao"),
    walkin: document.getElementById("panel-walkin"),
    ilha: document.getElementById("panel-ilha"),
  };

  function activateService(key, shouldScroll) {
    if (!servicePanels[key]) return;
    serviceTabs.forEach((tab) => {
      const active = tab.getAttribute("data-service-tab") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    serviceCards.forEach((card) => {
      card.classList.toggle("is-selected", card.getAttribute("data-service-select") === key);
    });
    Object.entries(servicePanels).forEach(([panelKey, el]) => {
      if (el) el.classList.toggle("is-active", panelKey === key);
    });
    if (shouldScroll) {
      const box = document.getElementById("detalhes-servicos");
      if (box) box.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    }
  }

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateService(tab.getAttribute("data-service-tab"), false));
  });

  serviceCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-wa-key]")) return;
      activateService(card.getAttribute("data-service-select"), Boolean(e.target.closest(".service-card__more")));
    });
  });

  /* ========================================================================
     9. Formulário Curto — Montagem de Mensagem no WhatsApp
     ======================================================================== */
  const quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nomeInput = document.getElementById("campo-nome");
      const cidadeInput = document.getElementById("campo-cidade");
      const servicoInput = document.getElementById("campo-servico");
      const detalhesInput = document.getElementById("campo-detalhes");
      const servicoErr = document.getElementById("erro-servico");

      const nome = nomeInput ? nomeInput.value.trim() : "";
      const cidade = cidadeInput ? cidadeInput.value.trim() : "";
      const servico = servicoInput ? servicoInput.value.trim() : "";
      const detalhes = detalhesInput ? detalhesInput.value.trim() : "";

      if (!servico) {
        if (servicoErr) {
          servicoErr.textContent = "Selecione o tipo de atendimento desejado.";
        }
        if (servicoInput) servicoInput.focus();
        return;
      }

      if (servicoErr) servicoErr.textContent = "";

      const linhas = [
        "Olá! Vim pelo site da RT Refrigeração Trindade e gostaria de solicitar um orçamento.",
        `Tipo de atendimento: ${servico}.`,
      ];
      if (nome) linhas.push(`Nome: ${nome}.`);
      if (cidade) linhas.push(`Cidade/Estado: ${cidade}.`);
      if (detalhes) linhas.push(`Detalhes adicionais: ${detalhes}`);

      openWhatsApp(linhas.join("\n"));
    });
  }
})();
