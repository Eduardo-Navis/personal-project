document.documentElement.classList.add("is-ready");

const topbar = document.querySelector(".topbar");
const hero = document.querySelector(".hero");

function updateHeaderState() {
  if (!topbar || !hero) return;
  topbar.classList.toggle("is-scrolled", window.scrollY > 12);
  topbar.classList.toggle("is-compact", hero.getBoundingClientRect().bottom <= 70);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("resize", updateHeaderState);
updateHeaderState();

const revealItems = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.setAttribute("data-reveal", "visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -6%" }
);

revealItems.forEach((item) => revealObserver.observe(item));

const goalCards = document.querySelectorAll(".goal-card");

goalCards.forEach((card) => {
  const trigger = card.querySelector(".goal-card__trigger");

  trigger.addEventListener("click", () => {
    const willOpen = !card.classList.contains("is-open");

    goalCards.forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".goal-card__trigger").setAttribute("aria-expanded", "false");
      item.querySelector(".goal-card__details").setAttribute("aria-hidden", "true");
    });

    if (willOpen) {
      card.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      card.querySelector(".goal-card__details").setAttribute("aria-hidden", "false");
    }
  });
});
