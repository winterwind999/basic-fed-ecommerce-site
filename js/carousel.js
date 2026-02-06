// @ts-check

/** @namespace Carousel */
const Carousel = {};

/** @type {HTMLElement | null} */
const track = document.querySelector(".carousel-track");
/** @type {NodeListOf<HTMLElement>} */
const slides = document.querySelectorAll(".slide");
/** @type {NodeListOf<HTMLElement>} */
const dots = document.querySelectorAll(".dot");
/** @type {number} */
let currentIndex = 0;

/**
 * @memberof Carousel
 * @description Update current slide */
function updateCarousel() {
  if (!track) {
    return;
  }

  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  dots.forEach((dot) => dot.classList.remove("active"));
  dots[currentIndex].classList.add("active");
}

/** @default Next Slide */
document.querySelector(".arrow.right")?.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
});

/** @description Previous Slide */
document.querySelector(".arrow.left")?.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel();
});

/** @description Dots Navigation */
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    updateCarousel();
  });
});

/** @description Auto slide */
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
}, 5000);
