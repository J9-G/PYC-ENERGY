const menuButton =
  document.querySelector<HTMLButtonElement>("#mobile-menu-btn");
const mobileMenu = document.querySelector<HTMLElement>("#mobile-menu");

if (menuButton && mobileMenu) {
  mobileMenu.classList.remove("hidden");
  mobileMenu.style.maxHeight = "0";
  mobileMenu.style.overflow = "hidden";
  mobileMenu.style.transition = "max-height 0.3s ease-in-out";

  const setMenuOpen = (isOpen: boolean) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    mobileMenu.inert = !isOpen;
    mobileMenu.style.maxHeight = isOpen ? `${mobileMenu.scrollHeight}px` : "0";
  };

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });
}
