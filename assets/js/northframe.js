(function () {
  "use strict";

  // 1. Sticky Header Border State
  const header = document.getElementById("nf-header");
  if (header) {
    const syncHeader = () => {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  }

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.add("hidden");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.classList.toggle("hidden", isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // 3. Hero Interactive Specimen Switcher
  const tabs = document.querySelectorAll("[data-specimen-tab]");
  const panels = document.querySelectorAll("[data-specimen-panel]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-specimen-tab");
      tabs.forEach((t) => {
        t.setAttribute("aria-selected", String(t === tab));
      });
      panels.forEach((panel) => {
        const match = panel.getAttribute("data-specimen-panel") === target;
        panel.hidden = !match;
      });
    });
  });

  // 4. Case Study Category Filter
  const filterButtons = document.querySelectorAll("[data-work-filter]");
  const workCards = document.querySelectorAll("[data-work-category]");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-work-filter");
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        if (active) {
          b.classList.add("bg-[#141413]", "text-[#FAF9F7]", "border-[#141413]");
          b.classList.remove("bg-transparent", "text-[#575550]", "border-[#DDD9D0]");
        } else {
          b.classList.remove("bg-[#141413]", "text-[#FAF9F7]", "border-[#141413]");
          b.classList.add("bg-transparent", "text-[#575550]", "border-[#DDD9D0]");
        }
      });

      workCards.forEach((card) => {
        const categories = (card.getAttribute("data-work-category") || "").split(" ");
        const visible = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !visible);
      });
    });
  });

  // 5. Accessible FAQ Accordion
  const faqItems = document.querySelectorAll(".nf-faq-item");
  faqItems.forEach((item) => {
    const button = item.querySelector(".nf-faq-trigger");
    if (!button) return;
    button.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      faqItems.forEach((other) => {
        other.setAttribute("data-open", "false");
        const otherBtn = other.querySelector(".nf-faq-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.setAttribute("data-open", "true");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 6. Client-Side Project Brief Form with Validation & Confirmation
  const form = document.getElementById("project-brief-form");
  const confirmation = document.getElementById("brief-confirmation");
  const resetBtn = document.getElementById("brief-reset-btn");
  const refCodeEl = document.getElementById("brief-ref-code");
  const summaryNameEl = document.getElementById("brief-summary-name");
  const summaryEmailEl = document.getElementById("brief-summary-email");

  if (form && confirmation) {
    const setError = (fieldId, message) => {
      const field = document.getElementById(fieldId);
      const err = document.getElementById(fieldId + "-error");
      if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
      if (err) {
        err.textContent = message || "";
        err.classList.toggle("hidden", !message);
      }
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;

      const name = (document.getElementById("brief-name")?.value || "").trim();
      const email = (document.getElementById("brief-email")?.value || "").trim();
      const message = (document.getElementById("brief-message")?.value || "").trim();

      if (name.length < 2) {
        setError("brief-name", "Please enter your name.");
        valid = false;
      } else {
        setError("brief-name", "");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError("brief-email", "Please enter a valid work email address.");
        valid = false;
      } else {
        setError("brief-email", "");
      }

      if (message.length < 16) {
        setError("brief-message", "Please share a brief summary of your project (at least 16 characters).");
        valid = false;
      } else {
        setError("brief-message", "");
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const refNumber = "NF-" + new Date().getFullYear() + "-" + String(Math.floor(100 + Math.random() * 899));
      if (refCodeEl) refCodeEl.textContent = refNumber;
      if (summaryNameEl) summaryNameEl.textContent = name;
      if (summaryEmailEl) summaryEmailEl.textContent = email;

      form.classList.add("hidden");
      confirmation.classList.remove("hidden");
      confirmation.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.setAttribute("aria-invalid", "false"));
        form.querySelectorAll("[id$='-error']").forEach((el) => el.classList.add("hidden"));
        confirmation.classList.add("hidden");
        form.classList.remove("hidden");
        document.getElementById("brief-name")?.focus();
      });
    }
  }

  // 7. Quick plan selection prefill from Pricing cards
  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-select-plan");
      const budgetSelect = document.getElementById("brief-budget");
      if (budgetSelect && plan) {
        budgetSelect.value = plan;
      }
      const formSection = document.getElementById("contact");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(() => {
        document.getElementById("brief-name")?.focus({ preventScroll: true });
      }, 450);
    });
  });

  // 8. Footer copyright year
  const yearEl = document.getElementById("nf-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
