// @ts-check

/** @namespace FlashSale */
const FlashSale = {};

/**
 * @memberof FlashSale
 * @description End of the day timer */
function updateTimer() {
  /** @type {HTMLElement | null} */
  const htmlHours = document.getElementById("hours");
  /** @type {HTMLElement | null} */
  const htmlMinutes = document.getElementById("minutes");
  /** @type {HTMLElement | null} */
  const htmlSeconds = document.getElementById("seconds");

  if (!htmlHours || !htmlMinutes || !htmlSeconds) {
    return;
  }

  /** @type {Date} */
  const now = new Date();
  /** @type {Date} */
  const endTime = new Date(now);
  endTime.setHours(23, 59, 59, 999);

  /** @type {number} */
  const diff = endTime.getTime() - now.getTime();

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  htmlHours.textContent = String(hours).padStart(2, "0");
  htmlMinutes.textContent = String(minutes).padStart(2, "0");
  htmlSeconds.textContent = String(seconds).padStart(2, "0");
}

updateTimer();
setInterval(updateTimer, 1000);
