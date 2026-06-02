document.addEventListener("DOMContentLoaded", () => {

  // --- Hamburger ---
  const hamburger = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    mobileMenu.classList.toggle("hidden");
  });

  // --- Dropdown desktop ---
  const ddBtn = document.getElementById("dropdownBtn");
  const ddMenu = document.getElementById("dropdownMenu");
  ddBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    ddMenu.classList.toggle("hidden");
  });

  // --- Dropdown mobile ---
  const mDdBtn = document.getElementById("mobileDropdownBtn");
  const mDdMenu = document.getElementById("mobileDropdownMenu");
  if (mDdBtn) {
    mDdBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mDdMenu.classList.toggle("hidden");
    });
  }

  // --- Cerrar todo al hacer clic fuera ---
  document.addEventListener("click", () => {
    ddMenu.classList.add("hidden");
    mobileMenu.classList.add("hidden");
    if (mDdMenu) mDdMenu.classList.add("hidden");
  });
});
