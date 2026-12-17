/*
 * Transición entre tarjeta y portada, y encabezado que se oculta al bajar.
 * Las apariciones al scrollear viven en `global.css` y `BaseLayout.astro`.
 */

/* ---------- Shared-element page transition ---------- */

/* Only the clicked card carries the name, so its frame alone morphs into the next page. */
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a");
  const image = link?.querySelector<HTMLElement>("[data-vt]");
  if (image) image.style.viewTransitionName = image.dataset.vt ?? "";
});

/* ---------- Header: hides going down, returns going up ---------- */

const header = document.querySelector<HTMLElement>("[data-header]");
let lastY = window.scrollY;

/* Light text over images and dark or deep-coloured sections, dark text elsewhere. */
const toneUnderHeader = () => {
  if (!header) return;
  const y = header.offsetHeight / 2;
  const below = document
    .elementsFromPoint(window.innerWidth / 2, y)
    .find((el) => !header.contains(el));
  const surface = below?.closest("[data-tone], .on-ink, .ink-light, .ink-dark, .media, img");
  const tone =
    surface instanceof HTMLElement && surface.dataset.tone
      ? surface.dataset.tone
      : surface?.matches(".on-ink, .ink-light, .media, img")
        ? "dark"
        : "light";
  header.dataset.tone = tone;
  /* The bar takes the colour of the section below; over images it falls back to the tone. */
  let paint = "";
  const overImage = surface?.matches(".media, img");
  for (let el: Element | null | undefined = below; el && !overImage; el = el.parentElement) {
    const color = getComputedStyle(el).backgroundColor;
    if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") {
      paint = color;
      break;
    }
  }
  header.style.setProperty("--surface", paint || "var(--bg)");
};

let toneQueued = false;
window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    if (header && Math.abs(y - lastY) > 4) {
      header.toggleAttribute("data-hidden", y > lastY && y > 240);
      lastY = y;
    }
    if (!toneQueued) {
      toneQueued = true;
      requestAnimationFrame(() => {
        toneQueued = false;
        toneUnderHeader();
      });
    }
  },
  { passive: true },
);
window.addEventListener("resize", toneUnderHeader);
toneUnderHeader();
