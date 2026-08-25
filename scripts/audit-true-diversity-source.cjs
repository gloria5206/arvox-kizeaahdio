const urls = [
  "https://www.arvox-tech.com/product/rc-7937t-true-diversity-high-sound-quality-wireless-microphones/",
  "https://www.arvox-tech.com/product/rc-7960t-true-diversity-high-sound-quality-wireless-microphones/",
  "https://www.arvox-tech.com/product/rc-7930t-true-diversity-high-sound-quality-wireless-microphones/",
  "https://www.arvox-tech.com/product/rc-7981t-true-diversity-high-sound-quality-wireless-microphones/",
];

function stripSize(url) {
  return url.replace(/-\d+x\d+(?=\.[a-z]+$)/i, "");
}

function uniq(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = stripSize(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

(async () => {
  for (const url of urls) {
    const response = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0" },
    });
    const html = await response.text();
    const title = (html.match(/<title>(.*?)<\/title>/i) || [])[1] || "";
    const model = (title.match(/RC-\d+T/i) || [url.match(/rc-\d+t/i)?.[0]])[0];
    const imageUrls = uniq(
      [...html.matchAll(/<img[^>]+(?:src|data-src|data-large_image)=["']([^"']+)["'][^>]*>/gi)]
        .map((match) => match[1])
        .filter((src) => src.includes("/wp-content/uploads/"))
        .map((src) => src.replace(/^\/\//, "https://"))
    );

    console.log(`\n# ${model} ${response.status}`);
    console.log(title);
    const galleryStart = html.search(/woocommerce-product-gallery/i);
    const summaryStart = html.search(/<div[^>]+class=["'][^"']*summary/i);
    const detailStart = html.search(/woocommerce-Tabs-panel--description|id=["']tab-description/i);
    const relatedStart = html.search(/related products|class=["'][^"']*related/i);
    console.log("blocks", { galleryStart, summaryStart, detailStart, relatedStart });
    imageUrls.forEach((src, index) => {
      const pos = html.indexOf(src);
      const zone =
        galleryStart >= 0 && summaryStart >= 0 && pos >= galleryStart && pos < summaryStart
          ? "gallery"
          : detailStart >= 0 && pos >= detailStart && (relatedStart < 0 || pos < relatedStart)
            ? "detail"
            : relatedStart >= 0 && pos >= relatedStart
              ? "related"
              : "other";
      console.log(`${String(index + 1).padStart(2, "0")} [${zone}] ${src}`);
    });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
