const navbar = document.querySelector<HTMLElement>(".glass-nav--hero");

if (navbar) {
  const navbarInner = navbar.querySelector<HTMLElement>("#navbar-inner");
  const navbarLogo = navbar.querySelector<HTMLImageElement>("#navbar-logo");

  const updateNavbar = () => {
    const isScrolled = window.scrollY > 8;
    navbar.classList.toggle("is-transparent", !isScrolled);
    navbar.classList.toggle("is-scrolled", isScrolled);

    if (navbarInner) {
      navbarInner.classList.toggle("h-26", !isScrolled);
      navbarInner.classList.toggle("sm:h-26", !isScrolled);
      navbarInner.classList.toggle("h-20", isScrolled);
      navbarInner.classList.toggle("sm:h-20", isScrolled);
    }

    if (navbarLogo) {
      navbarLogo.classList.toggle("w-62", !isScrolled);
      navbarLogo.classList.toggle("h-62", !isScrolled);
      navbarLogo.classList.toggle("w-32", isScrolled);
      navbarLogo.classList.toggle("h-20", isScrolled);
    }
  };

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });
}
