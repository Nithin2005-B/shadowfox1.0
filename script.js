
// Toggle mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Animate skill bars when visible
const skillBars = document.querySelectorAll(".bar span");

window.addEventListener("scroll", () => {
  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.width === 0) {
      const targetWidth = bar.style.width;
      bar.style.width = "0"; // reset
      setTimeout(() => {
        bar.style.width = targetWidth;
      }, 200);
    }
  });
});