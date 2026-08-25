const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dataPath = path.join(root, "outputs-true-diversity-products.json");
const imageRoot = path.join(root, "src", "public", "images", "products", "true-diversity-microphones");
const uploadBase = "https://www.arvox-tech.com/wp-content/uploads/sites/2";

const detailImages = [
  `${uploadBase}/2021/06/wireless-microphone_18-1.jpg`,
  `${uploadBase}/2021/06/wireless-microphone_19-1.jpg`,
  `${uploadBase}/2021/01/conference-system_13-7.jpg`,
  `${uploadBase}/2021/01/conference-system_14-10.jpg`,
  `${uploadBase}/2021/01/conference-system_15-8.jpg`,
];

const plan = {
  "rc-7937t": {
    listingImage: `${uploadBase}/2021/08/wireless-microphone.jpg`,
    mainImages: [`${uploadBase}/2021/08/wireless-microphone.jpg`],
  },
  "rc-7960t": {
    listingImage: `${uploadBase}/2021/08/wireless-microphone-1-4.jpg`,
    mainImages: [
      `${uploadBase}/2021/08/wireless-microphone-1-4.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-2-4.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-9-3.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-13-1.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-12-2.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-11-3.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-6-4.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-8.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-3-2.jpg`,
    ],
  },
  "rc-7930t": {
    listingImage: `${uploadBase}/2021/08/wireless-microphone-1-3.jpg`,
    mainImages: [
      `${uploadBase}/2021/08/wireless-microphone-1-3.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-15.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-2-3.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-6-3.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-10-3.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-9-2.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-14.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-13.jpg`,
      `${uploadBase}/2021/08/wireless-microphone-5.jpg`,
    ],
  },
  "rc-7981t": {
    listingImage: `${uploadBase}/2021/08/13.jpg`,
    mainImages: [
      `${uploadBase}/2021/08/13.jpg`,
      `${uploadBase}/2021/08/12.jpg`,
      `${uploadBase}/2021/08/5.jpg`,
      `${uploadBase}/2021/08/10.jpg`,
      `${uploadBase}/2021/08/8.jpg`,
      `${uploadBase}/2021/08/9.jpg`,
      `${uploadBase}/2021/08/2.jpg`,
      `${uploadBase}/2021/08/4.jpg`,
      `${uploadBase}/2021/08/11.jpg`,
    ],
  },
};

function ext(url) {
  return path.extname(new URL(url).pathname) || ".jpg";
}

function mediaPath(slug, name) {
  return path.join(imageRoot, slug, name);
}

async function download(url, filePath) {
  const response = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buffer);
  return buffer.length;
}

(async () => {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  for (const product of data) {
    const itemPlan = plan[product.slug];
    if (!itemPlan) continue;
    product.listingImage = itemPlan.listingImage;
    product.mainImages = itemPlan.mainImages;
    product.detailImages = detailImages;

    const dir = path.join(imageRoot, product.slug);
    fs.mkdirSync(dir, { recursive: true });

    const listingSize = await download(itemPlan.listingImage, mediaPath(product.slug, `listing${ext(itemPlan.listingImage)}`));
    console.log(`${product.slug} listing ${listingSize}`);

    for (const [index, url] of itemPlan.mainImages.entries()) {
      const size = await download(url, mediaPath(product.slug, `main-${String(index + 1).padStart(2, "0")}${ext(url)}`));
      console.log(`${product.slug} main-${index + 1} ${size}`);
    }
    for (const [index, url] of detailImages.entries()) {
      const size = await download(url, mediaPath(product.slug, `detail-${String(index + 1).padStart(2, "0")}${ext(url)}`));
      console.log(`${product.slug} detail-${index + 1} ${size}`);
    }
  }
  fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
})();
