if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.classList.add("reveal-pending");
      observer.observe(element);
    }
  });
}

const header = document.querySelector(".site-header");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const invitationButton = document.querySelector(".hero .button-light");
const invitation = document.getElementById("pozvani");

if (invitationButton && invitation) {
  invitationButton.addEventListener("click", (event) => {
    event.preventDefault();
    const headerOffset = reducedMotion.matches && header ? header.offsetHeight : 0;
    const top = window.scrollY + invitation.getBoundingClientRect().top - headerOffset;
    if (window.location.hash !== "#pozvani") {
      window.history.pushState(null, "", "#pozvani");
    }
    window.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
  });
}

if (header) {
  let lastScrollY = Math.max(0, window.scrollY);
  let hiddenPixels = 0;
  let headerHeight = header.offsetHeight;
  let framePending = false;
  document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);

  const renderHeader = () => {
    header.style.transform = `translateY(-${hiddenPixels / headerHeight * 100}%)`;
    framePending = false;
  };

  window.addEventListener("scroll", () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));
    const delta = scrollY - lastScrollY;
    lastScrollY = scrollY;

    if (reducedMotion.matches) return;

    hiddenPixels = scrollY === 0 ? 0 : Math.min(headerHeight, Math.max(0, hiddenPixels + delta));
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(renderHeader);
    }
  }, { passive: true });

  const updateHeaderHeight = () => {
    const newHeight = header.offsetHeight;
    hiddenPixels = hiddenPixels / headerHeight * newHeight;
    headerHeight = newHeight;
    document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);
    renderHeader();
  };

  window.addEventListener("resize", updateHeaderHeight);
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderHeight).observe(header);
  }

  header.addEventListener("focusin", () => {
    hiddenPixels = 0;
    renderHeader();
  });

  reducedMotion.addEventListener("change", () => {
    hiddenPixels = 0;
    lastScrollY = Math.max(0, window.scrollY);
    renderHeader();
  });
}
