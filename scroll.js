if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px" });

  for (const section of document.querySelectorAll("main > .wrap > .section")) {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(section);
    }
  }
}
const skyMotionToggle = document.querySelector(".sky-motion-toggle");
if (skyMotionToggle) {
  const sky = skyMotionToggle.closest(".hero-band");
  skyMotionToggle.hidden = false;
  skyMotionToggle.addEventListener("click", () => {
    const paused = sky.classList.toggle("sky-paused");
    skyMotionToggle.textContent = paused ? "Resume sky motion" : "Pause sky motion";
  });
}
