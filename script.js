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

if (header) {
  let headerHeight = 0;
  const updateHeaderHeight = () => {
    headerHeight = header.offsetHeight;
    document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);
  };

  updateHeaderHeight();
  window.addEventListener("resize", updateHeaderHeight);
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderHeight).observe(header);
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let lastScrollY = Math.max(0, window.scrollY);

  window.addEventListener("scroll", () => {
    const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const scrollY = Math.min(maxScrollY, Math.max(0, window.scrollY));
    const difference = scrollY - lastScrollY;

    if (reducedMotion.matches || scrollY <= headerHeight) {
      header.classList.remove("is-hidden");
      lastScrollY = scrollY;
    } else if (Math.abs(difference) >= 8) {
      const keyboardFocus = header.contains(document.activeElement) &&
        document.activeElement.matches(":focus-visible");
      header.classList.toggle("is-hidden", difference > 0 && !keyboardFocus);
      lastScrollY = scrollY;
    }
  }, { passive: true });

  header.addEventListener("focusin", () => {
    header.classList.remove("is-hidden");
  });

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) header.classList.remove("is-hidden");
  });
}
