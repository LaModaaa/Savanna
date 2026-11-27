if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealing");
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: .12 });

  document.querySelectorAll(".price-list > li, .work-grid > .work, .contacts")
    .forEach(card => revealObserver.observe(card));
}
