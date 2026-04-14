// GSAP setup
gsap.registerPlugin(ScrollTrigger);

// CUSTOM CURSOR
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

document.querySelectorAll("a, .hover-target, .card").forEach(el => {
  el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
});

// HERO ANIMATION
gsap.to(".hero-title span", {
  y: 0,
  opacity: 1,
  stagger: 0.2,
  duration: 1,
  ease: "power3.out"
});

// SCROLL ANIMATIONS
gsap.utils.toArray(".fade-up").forEach(el => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 80%"
    },
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power2.out"
  });
});