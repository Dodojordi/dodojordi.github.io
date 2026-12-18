const bar = document.querySelector(".top");
const links = Array.from(document.querySelectorAll('.nav-items a[href^="#"]'));
const sections = links.map(link => document.querySelector(link.hash));
let active, pending = false;
function syncNavigation() {
  pending = false;
  if (!sections.length) return;
  const threshold = bar.offsetHeight + 26;
  let selected = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) selected = index;
  });
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1) {
    const target = links.findIndex(link => link.hash === location.hash);
    selected = target >= 0 && sections[target].getBoundingClientRect().top >= 0 ? target : links.length - 1;
  }
  if (active === selected) return;
  active = selected;
  links.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
function updateNavigation() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(syncNavigation);
}
for (const event of ["resize", "scroll", "hashchange"]) {
  window.addEventListener(event, updateNavigation, {passive: true});
}
new ResizeObserver(() => {
  document.documentElement.style.setProperty("--header", bar.offsetHeight + "px");
  updateNavigation();
}).observe(bar);
syncNavigation();

// A native dialog supplies focus handling and Escape for both figures and WeChat.
const viewer = document.querySelector(".viewer");
const viewerImage = new Image();
function showImage(source, title, description, qr = false) {
  viewer.classList.toggle("qr", qr);
  viewer.querySelector("#viewer-title").textContent = title;
  viewerImage.alt = description;
  viewerImage.src = source;
  viewer.querySelector(".image-frame").replaceChildren(viewerImage);
  viewer.showModal();
}
for (const thumbnail of document.querySelectorAll(".teaser")) {
  thumbnail.addEventListener("click", () => {
    const figure = thumbnail.querySelector("img");
    const title = thumbnail.closest(".paper").querySelector("h4 a").textContent;
    showImage(figure.src, "Figure 1 · " + title, figure.alt);
  });
}
const wechat = document.querySelector(".wechat[data-qr]");
if (wechat) {
  wechat.addEventListener("click", () => showImage(wechat.dataset.qr, "WeChat", "Scan to add me on WeChat", true));
}
viewer.addEventListener("click", event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener("close", () => viewerImage.remove());

// Do not count local previews or send their details to analytics providers.
const counter = document.getElementById("page-views");
if (counter && location.origin === new URL(document.querySelector('link[rel="canonical"]').href).origin) {
  const badge = new Image();
  badge.alt = "Page views";
  badge.referrerPolicy = "no-referrer";
  badge.onload = () => {
    counter.append(badge);
    counter.hidden = false;
  };
  badge.src = "https://hits.sh/" + location.hostname + ".svg?label=views&color=687586&labelColor=505967";

  const id = counter.dataset.gaId;
  if (/^G-[A-Z0-9]+$/.test(id)) {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(tag);
  }
}

for (const heading of document.querySelectorAll('.prose :is(h2,h3,h4)[id]')) {
  const anchor = document.createElement('a');
  anchor.className = 'anchor';
  anchor.href = '#' + encodeURIComponent(heading.id);
  anchor.setAttribute('aria-label', 'Link to ' + heading.textContent);
  anchor.textContent = '#';
  heading.append(anchor);
}
