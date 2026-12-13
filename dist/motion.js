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

const viewer = document.querySelector(".work-viewer");
if (typeof viewer.showModal === "function") {
  const fullPhoto = viewer.querySelector("img");
  const caption = viewer.querySelector("p");
  for (const work of document.querySelectorAll(".work-grid .work")) {
    const photo = work.querySelector("img");
    const title = work.querySelector("figcaption").textContent;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "work-open";
    button.setAttribute("aria-label", "Увеличить фото: " + title);
    button.setAttribute("aria-haspopup", "dialog");
    photo.replaceWith(button);
    button.append(photo);
    button.addEventListener("click", () => {
      fullPhoto.src = photo.src;
      fullPhoto.alt = photo.alt;
      caption.textContent = title;
      viewer.showModal();
    });
  }
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
