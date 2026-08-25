const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "outputs-true-diversity-products.json"), "utf8"));

function esc(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function productPageSlug(slug) {
  return `product-${slug}-true-diversity-high-sound-quality-wireless-microphones`;
}

function localFileList(slug) {
  const dir = path.join(root, "src", "public", "images", "products", "true-diversity-microphones", slug);
  return fs
    .readdirSync(dir)
    .filter((name) => /\.(jpe?g|png|webp|gif)$/i.test(name))
    .sort()
    .map((name) => `./public/images/products/true-diversity-microphones/${slug}/${name}`);
}

function localFilesByPrefix(slug, prefix) {
  const dir = path.join(root, "src", "public", "images", "products", "true-diversity-microphones", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.startsWith(prefix) && /\.(jpe?g|png|webp|gif)$/i.test(name))
    .sort()
    .map((name) => `./public/images/products/true-diversity-microphones/${slug}/${name}`);
}

function listingFile(product) {
  return localFilesByPrefix(product.slug, "listing")[0] || heroFileList(product)[0] || "";
}

function normalizeUrl(value) {
  try {
    return new URL(value).pathname.replace(/-\d+x\d+(?=\.[^.]+$)/, "");
  } catch {
    return value.replace(/-\d+x\d+(?=\.[^.]+$)/, "");
  }
}

function isRemovedDetailImage(src) {
  return normalizeUrl(src).includes("/wireless-microphone_01-1.");
}

function heroFileList(product) {
  const mainFiles = localFilesByPrefix(product.slug, "main-");
  if (mainFiles.length) return mainFiles;
  return localFileList(product.slug).slice(0, 1);
}

function cleanDetailHtml(product) {
  const detailFiles = localFilesByPrefix(product.slug, "detail-");
  const mainSources = new Set((product.mainImages || []).map(normalizeUrl));
  const detailSources = new Set((product.detailImages || []).map(normalizeUrl));

  let imageIndex = 0;
  return String(product.detailHtml || "")
    .replace(/鈥\?/g, "•")
    .replace(/&nbsp;/g, " ")
    .replace(/\s(srcset|sizes|class|style|width|height)="[^"]*"/g, "")
    .replace(/<img([^>]*?)src="([^"]+)"([^>]*?)>/g, (_match, _before, src) => {
      const normalized = normalizeUrl(src);
      if (isRemovedDetailImage(src) || mainSources.has(normalized) || !detailSources.has(normalized)) {
        return "";
      }
      const local = detailFiles[imageIndex];
      if (!local) return "";
      imageIndex += 1;
      return `<img src="${local}" alt="${esc(product.title)} detail image ${imageIndex}" />`;
    });
}

function featureSummary(text) {
  const clean = String(text || "").replace(/鈥\?/g, "•").replace(/\s+/g, " ").trim();
  if (!clean) {
    return "True diversity wireless microphone system for professional conference, stage and commercial audio projects.";
  }
  const bullets = clean.replace(/^Features\s*/i, "").split("•").map((item) => item.trim()).filter(Boolean);
  return `${(bullets[0] || clean).replace(/\.$/, "")}.`;
}

function carouselScript() {
  return `      const matrixSlides = Array.from(document.querySelectorAll(".matrixHeroSlides img"));
      const matrixThumbs = Array.from(document.querySelectorAll(".matrixHeroThumbs button"));
      const matrixDots = Array.from(document.querySelectorAll(".matrixCarouselDots button"));
      const matrixPrev = document.querySelector(".matrixCarouselPrev");
      const matrixNext = document.querySelector(".matrixCarouselNext");
      let matrixSlideIndex = 0;
      let matrixSlideTimer;

      function showMatrixSlide(index) {
        matrixSlideIndex = (index + matrixSlides.length) % matrixSlides.length;
        matrixSlides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === matrixSlideIndex));
        matrixThumbs.forEach((thumb, thumbIndex) => thumb.classList.toggle("is-active", thumbIndex === matrixSlideIndex));
        matrixDots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === matrixSlideIndex));
      }

      function startMatrixCarousel() {
        window.clearInterval(matrixSlideTimer);
        matrixSlideTimer = window.setInterval(() => showMatrixSlide(matrixSlideIndex + 1), 3600);
      }

      matrixThumbs.forEach((thumb, index) => thumb.addEventListener("click", () => { showMatrixSlide(index); startMatrixCarousel(); }));
      matrixDots.forEach((dot, index) => dot.addEventListener("click", () => { showMatrixSlide(index); startMatrixCarousel(); }));
      matrixPrev?.addEventListener("click", () => { showMatrixSlide(matrixSlideIndex - 1); startMatrixCarousel(); });
      matrixNext?.addEventListener("click", () => { showMatrixSlide(matrixSlideIndex + 1); startMatrixCarousel(); });
      if (matrixSlides.length) startMatrixCarousel();`;
}

function productDetailPage(product) {
  const heroFiles = heroFileList(product);
  const slides = heroFiles
    .map((src, index) => `            <img${index === 0 ? ' class="is-active"' : ""} src="${src}" alt="${esc(product.title)} image ${index + 1}" />`)
    .join("\n");
  const dots = heroFiles
    .map((_, index) => `              <button${index === 0 ? ' class="is-active"' : ""} type="button" aria-label="Show image ${index + 1}"></button>`)
    .join("\n");
  const thumbs = heroFiles
    .map((src, index) => `            <button${index === 0 ? ' class="is-active"' : ""} type="button" aria-label="Show image ${index + 1}"><img src="${src}" alt="" /></button>`)
    .join("\n");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(product.title)} | ARVOX</title>
    <link rel="icon" type="image/png" href="/favicon-full-logo.png?v=20260703" />
    <link rel="shortcut icon" href="/favicon-full-logo.png?v=20260703" />
    <link rel="stylesheet" href="./app/globals.css" />
  </head>
  <body>
    <main class="productDetailPage">
      <header class="productDetailHeader">
        <a href="/" aria-label="ARVOX home"><img src="./public/images/logo.png" alt="ARVOX logo" /></a>
        <nav>
          <a href="/">Home</a>
          <a href="/products-microphone-system">Microphone System</a>
          <a href="/products-microphone-system#true-diversity-microphone-products">True Diversity Microphone</a>
          <a href="/preview-contact">Contact</a>
        </nav>
      </header>

      <section class="matrixProductHero">
        <div>
          <span>True Diversity Microphone</span>
          <h1 class="longProductTitle">${esc(product.title)}</h1>
          <p>${esc(featureSummary(product.text))}</p>
          <div class="productPanelActions">
            <a href="/preview-contact">Send Inquiry</a>
            <a href="https://wa.me/8613825021912" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <div class="matrixHeroCarousel" aria-label="${esc(product.title)} product images">
          <div class="matrixHeroSlides">
${slides}
            <button class="matrixCarouselControl matrixCarouselPrev" type="button" aria-label="Previous product image">&lsaquo;</button>
            <button class="matrixCarouselControl matrixCarouselNext" type="button" aria-label="Next product image">&rsaquo;</button>
            <div class="matrixCarouselDots" aria-label="Product image carousel progress">
${dots}
            </div>
          </div>
          <div class="matrixHeroThumbs" aria-label="Select product image">
${thumbs}
          </div>
        </div>
      </section>

      <section class="copiedProductContent">
        <div class="productGroupHead">
          <span>Product Details</span>
          <h2>${esc(product.title)}</h2>
        </div>
        <div class="copiedWpContent">
${cleanDetailHtml(product)}
        </div>
      </section>
    </main>
    <script>
${carouselScript()}
    </script>
    <script src="./public/whatsapp-float.js"></script>
  </body>
</html>
`;
}

for (const product of data) {
  fs.writeFileSync(path.join(root, "src", `${productPageSlug(product.slug)}.html`), productDetailPage(product), "utf8");
}

const listingCards = data
  .map((product) => {
    const cardImage = listingFile(product);
    return `          <a class="productListingCard" href="/${productPageSlug(product.slug)}">
            <img src="${cardImage}" alt="${esc(product.title)}" />
            <div>
              <span>${esc(product.slug.toUpperCase())}</span>
              <h3>${esc(product.title)}</h3>
              <p>${esc(featureSummary(product.text))}</p>
              <b>View Product</b>
            </div>
          </a>`;
  })
  .join("\n");

const productSection = `

      <section id="true-diversity-microphone-products" class="productGroupProductSection">
        <div class="productGroupHead">
          <span>True Diversity Microphone</span>
          <h2>Products</h2>
        </div>
        <div class="productListingGrid">
${listingCards}
        </div>
      </section>`;

const microphonePath = path.join(root, "src", "products-microphone-system.html");
let microphonePage = fs.readFileSync(microphonePath, "utf8");
if (microphonePage.includes('id="true-diversity-microphone-products" class="productGroupProductSection"')) {
  microphonePage = microphonePage.replace(
    /\n\s*<section id="true-diversity-microphone-products" class="productGroupProductSection">[\s\S]*?\n\s*<\/section>\s*(?=\n\s*<\/main>)/,
    productSection,
  );
} else {
  microphonePage = microphonePage.replace(/\n\s*<\/main>/, `${productSection}\n    </main>`);
}
fs.writeFileSync(microphonePath, microphonePage, "utf8");

console.log("Generated 4 True Diversity Microphone product pages and listing.");
