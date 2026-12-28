document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Animation d'apparition au scroll
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));

  // Ouverture du texte complet dans une fenêtre dédiée ("Voir plus")
  const modal = document.getElementById("aboutModal");
  const modalTitle = document.getElementById("aboutModalTitle");
  const modalContent = document.getElementById("aboutModalContent");
  const modalClose = document.getElementById("aboutModalClose");
  const modalBackdrop = document.getElementById("aboutModalBackdrop");

  function closeAboutModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".toggle-text-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".detail-card");
      const fullTextEl = card ? card.querySelector(".detail-full-text") : null;
      if (!modal || !fullTextEl || !modalTitle || !modalContent) return;

      modalTitle.textContent = btn.dataset.title || "Détails";
      modalContent.textContent = fullTextEl.textContent.trim();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeAboutModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeAboutModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAboutModal();
  });

  // Affichage du message uniquement au clic sur le bouton JA.
  const jaBtn = document.getElementById("jaBtn");
  const jaPopover = document.getElementById("jaPopover");
  const jaPopoverClose = document.getElementById("jaPopoverClose");

  if (jaBtn && jaPopover) {
    jaPopover.hidden = true;
    jaBtn.setAttribute("aria-expanded", "false");

    jaBtn.addEventListener("click", () => {
      const willOpen = jaPopover.hidden;
      jaPopover.hidden = !willOpen;
      jaBtn.setAttribute("aria-expanded", String(willOpen));
    });

    if (jaPopoverClose) {
      jaPopoverClose.addEventListener("click", () => {
        jaPopover.hidden = true;
        jaBtn.setAttribute("aria-expanded", "false");
      });
    }
  }
});
