const bar = document.querySelector(".top");
const links = Array.from(document.querySelectorAll(".nav-items a"));
const sections = links.map(link => document.querySelector(link.hash));
let active, pending = false;
function syncNavigation() {
  pending = false;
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
