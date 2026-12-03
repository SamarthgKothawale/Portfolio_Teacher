  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  hamburgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Optional: Switch icon between ☰ and ✕
    hamburgerBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
  });
