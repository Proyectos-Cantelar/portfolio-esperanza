const cards = document.querySelectorAll(".video-card");

if (cards.length && "IntersectionObserver" in window) {
  document.documentElement.classList.add("has-reveal");

  const reveal = (card) => card.classList.add("is-visible");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0, rootMargin: "0px 0px -30% 0px" }
  );

  cards.forEach((card) => observer.observe(card));
}

const facades = document.querySelectorAll(".video-card__facade");

facades.forEach((facade) => {
  facade.addEventListener("click", () => {
    const card = facade.closest(".video-card");
    const id = card.dataset.videoId;
    const start = Number(card.dataset.start || 0);
    const title = card.querySelector(".video-card__title").textContent.trim();

    const params = new URLSearchParams({ rel: "0", autoplay: "1" });
    if (start) params.set("start", String(start));

    const iframe = document.createElement("iframe");
    iframe.className = "video-card__embed";
    iframe.src = `https://www.youtube.com/embed/${id}?${params}`;
    iframe.title = title;
    iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;

    facade.replaceWith(iframe);
  });
});
