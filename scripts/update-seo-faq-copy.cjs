const fs = require("fs");
const path = require("path");

const srcRoot = path.join(__dirname, "..", "src");

const pages = {
  "index.html": {
    id: "faq-index",
    faqs: [
      {
        q: "Where can B2B buyers source complete ARVOX audio systems?",
        a: "Overseas distributors, system integrators and project buyers can source public address systems, conference systems, microphone systems and professional sound systems directly from ARVOX with factory support.",
      },
      {
        q: "Does ARVOX provide OEM/ODM audio manufacturing for private label projects?",
        a: "Yes. ARVOX supports OEM/ODM audio projects including requirement analysis, product selection, logo customization, packing design, sample development, mass production and delivery.",
      },
      {
        q: "How does ARVOX support overseas audio project buyers?",
        a: "ARVOX provides product recommendation, quotation support, technical communication, warranty service and remote after-sales support for commercial audio projects worldwide.",
      },
    ],
  },
  "products-public-address-system.html": {
    id: "faq-products-public-address-system",
    faqs: [
      {
        q: "Which public address system products can I source from ARVOX?",
        a: "B2B buyers can source PA speakers, PA amplifiers, mixer amplifiers, IP PA systems, audio source equipment and paging microphones for schools, hotels, malls, offices and public spaces.",
      },
      {
        q: "Can ARVOX supply PA systems for distributors and installation projects?",
        a: "Yes. ARVOX supports distributors, contractors and system integrators with product selection, OEM/ODM options, bulk supply, technical documents and project quotation support.",
      },
      {
        q: "How do I choose the right PA amplifier or speaker for a project?",
        a: "Share the venue size, speaker quantity, zoning needs and application scenario. ARVOX can recommend suitable PA amplifiers, ceiling speakers, wall-mounted speakers, column speakers or IP PA systems.",
      },
    ],
  },
  "products-conference-system.html": {
    id: "faq-products-conference-system",
    faqs: [
      {
        q: "What conference system solutions does ARVOX manufacture?",
        a: "ARVOX manufactures wired conference systems, wireless conference systems, discussion systems, chairman and delegate microphones, interpretation solutions and conference room accessories.",
      },
      {
        q: "Are ARVOX conference systems suitable for government, hotel and enterprise meeting rooms?",
        a: "Yes. The conference system range is designed for council rooms, boardrooms, hotels, training centers, government halls and international meeting projects.",
      },
      {
        q: "Can ARVOX help configure a complete conference audio system?",
        a: "Yes. ARVOX can help match conference microphones, controllers, speakers, amplifiers, interpretation devices and accessories according to the room layout and project requirements.",
      },
    ],
  },
  "products-professional-sound-system.html": {
    id: "faq-products-professional-sound-system",
    faqs: [
      {
        q: "What professional sound system products does ARVOX offer?",
        a: "ARVOX offers professional speakers, line array speakers, column speakers, professional power amplifiers, audio processors and assistant equipment for halls, venues and performance spaces.",
      },
      {
        q: "Can ARVOX support pro audio projects for venues and system integrators?",
        a: "Yes. ARVOX supports overseas B2B buyers with product selection, system matching, OEM/ODM cooperation, project quotation and technical support for professional sound reinforcement.",
      },
      {
        q: "Which applications are suitable for ARVOX professional sound systems?",
        a: "ARVOX professional sound systems are suitable for auditoriums, churches, event halls, conference venues, schools, hotels and multi-purpose commercial audio projects.",
      },
    ],
  },
  "products-microphone-system.html": {
    id: "faq-products-microphone-system",
    faqs: [
      {
        q: "Which microphone system categories are available from ARVOX?",
        a: "ARVOX supplies UHF wireless microphone systems and true diversity microphone systems for conference rooms, stages, speeches, public venues and commercial audio projects.",
      },
      {
        q: "Can ARVOX microphones be used with PA and conference systems?",
        a: "Yes. ARVOX microphone systems can be matched with PA amplifiers, conference systems, speakers and audio processors to build complete audio solutions.",
      },
      {
        q: "Does ARVOX support OEM/ODM customization for microphone systems?",
        a: "Yes. Selected microphone systems can support logo, packing and project customization according to order quantity, target market and technical requirements.",
      },
    ],
  },
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const buildSection = ({ id, faqs }) => `    <section class="seoFaq" aria-labelledby="${id}">
      <div class="seoFaqInner">
        <span class="eyebrow">Buyer FAQ</span>
        <h2 id="${id}">Frequently Asked Questions</h2>
        <div class="seoFaqGrid">
${faqs
  .map(
    (faq) => `          <details>
            <summary>${escapeHtml(faq.q)}</summary>
            <p>${escapeHtml(faq.a)}</p>
          </details>`
  )
  .join("\n")}
        </div>
      </div>
    </section>`;

for (const [filename, config] of Object.entries(pages)) {
  const filePath = path.join(srcRoot, filename);
  let html = fs.readFileSync(filePath, "utf8");

  const sectionPattern =
    /    <section class="seoFaq" aria-labelledby="[^"]+">[\s\S]*?    <\/section>/;
  if (!sectionPattern.test(html)) {
    throw new Error(`FAQ section not found in ${filename}`);
  }
  html = html.replace(sectionPattern, buildSection(config));

  const scriptPattern =
    /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/;
  html = html.replace(scriptPattern, (match, rawJson) => {
    const data = JSON.parse(rawJson);
    const graph = Array.isArray(data["@graph"]) ? data["@graph"] : [];
    const faqPage = graph.find((item) => item["@type"] === "FAQPage");

    if (faqPage) {
      faqPage.mainEntity = config.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      }));
    }

    return `<script type="application/ld+json">
      ${JSON.stringify(data, null, 2).replace(/\n/g, "\n      ")}
    </script>`;
  });

  fs.writeFileSync(filePath, html);
  console.log(`Updated ${filename}`);
}
