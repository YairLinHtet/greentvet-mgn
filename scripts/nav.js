export function initNavbarEvents(headerEl) {
  const navMenu = headerEl.querySelector("#navMenu");
  const openBtn = headerEl.querySelector(".menu-toggle");
  const allcloseBtn = headerEl.querySelectorAll(".close-btn");

  if (openBtn && navMenu) {
    openBtn.addEventListener("click", () => {
      navMenu.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
    });
  }

  if (allcloseBtn && navMenu) {
    allcloseBtn.forEach((button) => {
      button.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        openBtn?.setAttribute("aria-expanded", "false");
      });
    });
  }

  headerEl.querySelectorAll(".has-dropdown > .nav-links").forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      const parent = toggle.closest(".has-dropdown");
      const isOpen = parent.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

export function highlightActiveNav(headerEl) {
  const currentPath = window.location.pathname;

  headerEl.querySelectorAll(".nav-menu a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    const isExactMatch = currentPath === href;
    const isHomeMatch =
      (href === "/index.html" || href === "/") &&
      (currentPath === "/" || currentPath === "/index.html");

    if (isExactMatch || isHomeMatch) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");

      const parentDropdown = link.closest(".has-dropdown");
      if (parentDropdown) {
        parentDropdown.querySelector(".nav-links")?.classList.add("active");
      }
    }
  });

  if (
    currentPath.startsWith("/pages/departments/") ||
    currentPath.startsWith("/pages/campaign/")
  ) {
    headerEl.querySelector(".cam-choose")?.classList.add("active");
  }
}
