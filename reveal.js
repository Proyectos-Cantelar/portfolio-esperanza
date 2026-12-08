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
