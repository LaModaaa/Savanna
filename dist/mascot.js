const mascot = document.querySelector(".hero-portrait");
const video = mascot.querySelector("video");
const touchHint = mascot.querySelector(".mascot-touch-hint");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function playMascot() {
  if (reducedMotion.matches || !video.paused) return;
  if (video.ended) video.currentTime = 0;
  video.play().catch(() => {});
}

video.addEventListener("canplay", () => {
  touchHint.hidden = false;
}, { once: true });

video.addEventListener("playing", () => {
  video.hidden = false;
});

mascot.addEventListener("pointerenter", event => {
  if (event.pointerType !== "touch") playMascot();
});

mascot.addEventListener("pointerup", event => {
  if (event.pointerType === "touch" && event.isPrimary) playMascot();
});

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) {
    video.pause();
    video.hidden = true;
  }
});

if ("IntersectionObserver" in window) {
  const mascotObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      playMascot();
      mascotObserver.disconnect();
    }
  }, { threshold: .25 });
  mascotObserver.observe(mascot);
} else {
  playMascot();
}
