"use strict";

const navLinks = document.querySelectorAll(".primary-nav a");

function updateNavigation() {
  const activeHash = window.location.hash || "#home";

  for (const link of navLinks) {
    if (link.hash === activeHash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", updateNavigation);
updateNavigation();

document.querySelector("#projects .banner-stack")?.insertAdjacentHTML("beforeend", `
  <a class="banner" href="https://neurotap.pages.dev/" target="_blank" rel="noopener noreferrer">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" srcset="assets/banners/animated/10_NeuroTap.gif">
      <img src="assets/banners/10_NeuroTap.jpg" width="960" height="208" alt="NeuroTap" loading="lazy" decoding="async">
    </picture>
  </a>
`);

document.querySelector('[aria-labelledby="project-details-title"] .detail-list')?.insertAdjacentHTML("beforeend", `
  <div>
    <dt>NeuroTap</dt>
    <dd>Camera-controlled rhythm game with fingertip gestures, 12 original tracks, and three difficulty levels</dd>
  </div>
`);

const ticker = document.querySelector(".ticker");
const tickerToggle = ticker.querySelector(".ticker__toggle");
const bannerToggle = document.querySelector(".banner-toggle");
const animatedSources = document.querySelectorAll(".banner picture source");
const animatedAds = ["facebook", "instagram", "gmail"].flatMap((name) => {
  const basePath = `assets/banners/social/${name}`;
  const image = document.querySelector(`.floating-ad img[src="${basePath}.png"]`);
  return image ? [{ image, basePath }] : [];
});
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let bannersMoving = !motionPreference.matches;

function setTickerMotion(moving) {
  const label = moving ? "Pause announcements" : "Resume announcements";
  ticker.dataset.moving = String(moving);
  tickerToggle.setAttribute("aria-label", label);
  tickerToggle.title = label;
}

tickerToggle.addEventListener("click", () => {
  setTickerMotion(ticker.dataset.moving !== "true");
});

function setBannerMotion(moving) {
  bannersMoving = moving;
  for (const source of animatedSources) {
    source.media = moving ? "all" : "not all";
  }
  const adFormat = moving ? "gif" : "png";
  for (const { image, basePath } of animatedAds) {
    image.src = `${basePath}.${adFormat}`;
  }
  bannerToggle.textContent = moving ? "Pause banners" : "Play banners";
}

bannerToggle.addEventListener("click", () => setBannerMotion(!bannersMoving));
motionPreference.addEventListener("change", (event) => {
  setTickerMotion(!event.matches);
  setBannerMotion(!event.matches);
});
setTickerMotion(!motionPreference.matches);
setBannerMotion(bannersMoving);
tickerToggle.hidden = false;
bannerToggle.hidden = false;

const adPlaceholders = [
  { selector: ".ad--inline", text: "More Project Soon", label: "Upcoming projects" },
  { selector: ".ad--rail-square, .ad--rail-tall", text: "Ad Space Available" },
];

for (const { selector, text, label } of adPlaceholders) {
  for (const ad of document.querySelectorAll(selector)) {
    const space = ad.querySelector(".ad__space:empty");
    if (!space) continue;

    ad.classList.add("ad--placeholder");
    space.textContent = text;
    space.removeAttribute("aria-hidden");
    if (label) ad.setAttribute("aria-label", label);
  }
}

const adButtons = Array.from(document.querySelectorAll("[data-close-ad]"));
const footerLink = document.querySelector("#back-to-top");

for (const [index, button] of adButtons.entries()) {
  const ad = button.closest("[data-ad]");
  button.addEventListener("click", () => {
    const returnFocus = button.matches(":focus-visible");
    ad.hidden = true;

    if (returnFocus) {
      const nextButton = adButtons.slice(index + 1).find((candidate) => candidate.getClientRects().length);
      (nextButton || footerLink).focus();
    }
  });
  ad.hidden = false;
}
