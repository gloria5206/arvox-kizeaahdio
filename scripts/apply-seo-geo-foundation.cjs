const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "src");
const site = "https://www.kizeaaudio.com";

const pageData = {
  "index.html": {
    url: "/",
    title: "ARVOX Audio Manufacturer | PA System, Conference System & OEM/ODM Supplier",
    description:
      "ARVOX is a professional audio manufacturer for public address systems, conference systems, microphone systems and professional sound systems with OEM/ODM support.",
    h1: "Professional Audio Manufacturer",
    keywords:
      "professional audio manufacturer, PA system manufacturer, conference system supplier, OEM ODM audio manufacturer, microphone system manufacturer",
    type: "home",
    image: "/public/images/home-carousel/01-public-address-system.jpg",
    faq: [
      {
        q: "What audio system products does ARVOX manufacture?",
        a: "ARVOX manufactures public address systems, conference systems, professional sound systems, microphone systems and OEM/ODM audio solutions."
      },
      {
        q: "Can ARVOX support OEM and ODM audio projects?",
        a: "Yes. ARVOX supports OEM/ODM cooperation from requirement analysis and solution design to sample development, production, packing and delivery."
      },
      {
        q: "Who is the ARVOX website designed for?",
        a: "The website is designed for distributors, system integrators, engineering buyers and B2B partners sourcing complete audio system products."
      }
    ]
  },
  "products-public-address-system.html": {
    url: "/products-public-address-system",
    title: "Public Address System Manufacturer | PA Speakers, PA Amplifiers & IP PA Systems",
    description:
      "Browse ARVOX public address system product groups including PA speakers, PA amplifiers, audio source equipment, IP PA systems and paging microphones.",
    h1: "Public Address System",
    keywords:
      "public address system manufacturer, PA speaker, PA amplifier, IP PA system, paging microphone, column speaker",
    type: "collection",
    image: "/public/images/system-cards/public-address-system.png",
    collectionName: "Public Address System Products",
    items: [
      "PA Speaker",
      "PA Amplifier",
      "Audio Source",
      "Intelligent Analog PA System",
      "IP PA System",
      "Paging Microphone"
    ],
    faq: [
      {
        q: "What is included in ARVOX public address systems?",
        a: "ARVOX public address systems include PA speakers, PA amplifiers, audio source units, IP PA systems and paging microphones for commercial and public projects."
      },
      {
        q: "Can I source PA products for OEM or distributor projects?",
        a: "Yes. ARVOX supports B2B sourcing, OEM/ODM cooperation and distributor project requirements for public address systems."
      },
      {
        q: "Which PA speaker categories are available?",
        a: "Available groups include ceiling speakers, wall-mounted speakers, horn speakers, column speakers, garden speakers and other PA speaker categories."
      }
    ]
  },
  "products-conference-system.html": {
    url: "/products-conference-system",
    title: "Conference System Manufacturer | Wired, Wireless & Interpretation Systems",
    description:
      "Explore ARVOX wired conference systems, wireless conference systems, discussion systems and simultaneous interpretation solutions for meeting projects.",
    h1: "Conference System",
    keywords:
      "conference system manufacturer, wired conference system, wireless conference system, discussion system, simultaneous interpretation system",
    type: "collection",
    image: "/public/images/system-cards/conference-system.png",
    collectionName: "Conference System Products",
    items: [
      "Wired Conference System",
      "Wireless Conference System",
      "Discussion System",
      "Simultaneous Interpretation System"
    ],
    faq: [
      {
        q: "What conference system types does ARVOX provide?",
        a: "ARVOX provides wired conference systems, wireless conference systems, discussion systems and simultaneous interpretation solutions."
      },
      {
        q: "Are ARVOX conference systems suitable for government or enterprise projects?",
        a: "Yes. ARVOX conference products are designed for meeting rooms, government halls, enterprise conference rooms and international project requirements."
      },
      {
        q: "Can ARVOX help select a conference system configuration?",
        a: "Yes. ARVOX can help B2B buyers match microphones, controllers, interpretation units and project accessories to the project scenario."
      }
    ]
  },
  "products-professional-sound-system.html": {
    url: "/products-professional-sound-system",
    title: "Professional Sound System Supplier | Speakers, Line Arrays & Pro Amplifiers",
    description:
      "Browse ARVOX professional sound system product groups including professional speakers, line arrays, power amplifiers and assistant equipment.",
    h1: "Professional Sound System",
    keywords:
      "professional sound system supplier, professional speakers, line array speaker, pro amplifier, venue sound system",
    type: "collection",
    image: "/public/images/system-cards/professional-audio-systems.png",
    collectionName: "Professional Sound System Products",
    items: [
      "Professional Speakers",
      "Linearray Column Speaker",
      "Passive Line Array Speakers",
      "Active Line Array Speakers",
      "Professional Power Amplifier",
      "Assistant Equipment"
    ],
    faq: [
      {
        q: "What professional sound products does ARVOX supply?",
        a: "ARVOX supplies professional speakers, line array speakers, professional power amplifiers and assistant equipment for venue audio projects."
      },
      {
        q: "Can professional sound systems be used for halls and venues?",
        a: "Yes. The product line supports halls, event venues, stages and multi-scenario professional audio reinforcement projects."
      },
      {
        q: "Does ARVOX provide factory support for pro audio projects?",
        a: "Yes. ARVOX provides product selection, OEM/ODM cooperation and technical support for overseas B2B pro audio buyers."
      }
    ]
  },
  "products-microphone-system.html": {
    url: "/products-microphone-system",
    title: "Wireless Microphone System Manufacturer | UHF & True Diversity Microphones",
    description:
      "Find ARVOX microphone system products including UHF wireless microphones and true diversity microphone systems for conference and performance use.",
    h1: "Microphone System",
    keywords:
      "wireless microphone system manufacturer, UHF wireless microphone, true diversity microphone, conference microphone, paging microphone",
    type: "collection",
    image: "/public/images/system-cards/microphone-system.png",
    collectionName: "Microphone System Products",
    items: ["UHF Wireless Microphone", "True Diversity Microphone"],
    faq: [
      {
        q: "Which microphone systems are available from ARVOX?",
        a: "ARVOX microphone system categories include UHF wireless microphone systems and true diversity microphone systems."
      },
      {
        q: "Are ARVOX microphones suitable for conference projects?",
        a: "Yes. ARVOX microphone products can be used for conference rooms, live speaking, public venues and audio system projects."
      },
      {
        q: "Can microphone products be customized?",
        a: "ARVOX supports OEM/ODM customization for selected microphone systems depending on project requirements and order quantity."
      }
    ]
  },
  "product-6-channel-audio-matrix-amplifier.html": {
    url: "/product-6-channel-audio-matrix-amplifier",
    title: "6 Channel Audio Matrix Amplifier | PA Mixer Amplifier with Remote Paging Mic",
    description:
      "ARVOX 6 Channel Audio Matrix Amplifier for professional sound, paging and commercial audio system projects.",
    h1: "6 Channel Audio Matrix Amplifier",
    keywords:
      "6 channel audio matrix amplifier, PA mixer amplifier, remote paging microphone, commercial audio amplifier",
    type: "product",
    productName: "6 Channel Audio Matrix Amplifier",
    image: "/public/images/products/mtx-6120/main/main-01.jpg",
    category: "Professional Power Amplifier",
    faq: [
      {
        q: "What is the 6 Channel Audio Matrix Amplifier used for?",
        a: "It is used for commercial audio, paging and professional sound projects that require multi-channel audio control."
      },
      {
        q: "Does it support remote paging microphone control?",
        a: "Yes. The amplifier product page includes remote paging microphone usage for project audio applications."
      },
      {
        q: "Can ARVOX supply this amplifier for B2B projects?",
        a: "Yes. ARVOX can support product selection, quotation and project supply for overseas B2B buyers."
      }
    ]
  },
  "product-power-mixer-amplifier-6ch-professional-pa-system.html": {
    url: "/product-power-mixer-amplifier-6ch-professional-pa-system",
    title: "Power Mixer Amplifier 6CH | 120W/240W Matrix PA System Amplifier",
    description:
      "Power Mixer Amplifier 6CH professional PA system amplifier for churches, schools, malls and hotels with matrix control and remote paging mic.",
    h1: "Power Mixer Amplifier 6CH Professional PA System Church Schools Malls Hotels 120W 240W Matrix Remote Paging Mic MP3 Console",
    keywords:
      "power mixer amplifier 6CH, 120W PA amplifier, 240W matrix amplifier, remote paging mic, PA system amplifier",
    type: "product",
    productName:
      "Power Mixer Amplifier 6CH Professional PA System Church Schools Malls Hotels 120W 240W Matrix Remote Paging Mic MP3 Console",
    image: "/public/images/products/mtx-6120/main/main-01.jpg",
    category: "Mixer Amplifier",
    faq: [
      {
        q: "Where can this 6CH power mixer amplifier be used?",
        a: "It is suitable for churches, schools, malls, hotels and commercial PA system projects."
      },
      {
        q: "Does the amplifier support matrix and paging functions?",
        a: "Yes. It supports matrix PA system use with remote paging microphone applications."
      },
      {
        q: "Can ARVOX provide quotation and OEM support?",
        a: "Yes. ARVOX provides B2B quotation, OEM/ODM support and project consultation for suitable orders."
      }
    ]
  },
  "product-r-e210-r-e220-r-e230-r-e240-column-speaker.html": {
    url: "/product-r-e210-r-e220-r-e230-r-e240-column-speaker",
    title: "R-E210/R-E220/R-E230/R-E240 Column Speaker | PA Column Speaker",
    description:
      "ARVOX R-E210, R-E220, R-E230 and R-E240 column speaker series for public address and commercial audio installation projects.",
    h1: "R-E210/R-E220/R-E230/R-E240 Column Speaker",
    keywords: "column speaker, PA column speaker, public address speaker, R-E210, R-E220, R-E230, R-E240",
    type: "product",
    productName: "R-E210/R-E220/R-E230/R-E240 Column Speaker",
    image: "/public/images/products/column-speaker/main/main-01.png",
    category: "Column Speaker",
    faq: [
      {
        q: "What projects are ARVOX column speakers suitable for?",
        a: "They are suitable for public address, commercial audio, corridors, schools and distributed speaker installations."
      },
      {
        q: "Which column speaker models are included?",
        a: "The product page covers the R-E210, R-E220, R-E230 and R-E240 column speaker series."
      },
      {
        q: "Can these speakers be matched with ARVOX PA amplifiers?",
        a: "Yes. ARVOX can help match PA speakers with suitable amplifiers for complete public address solutions."
      }
    ]
  },
  "product-rc-7930t-true-diversity-high-sound-quality-wireless-microphones.html": {
    url: "/product-rc-7930t-true-diversity-high-sound-quality-wireless-microphones",
    title: "RC-7930T True Diversity Wireless Microphone System | ARVOX",
    description:
      "ARVOX RC-7930T true diversity high sound quality wireless microphone system for professional conference and performance audio applications.",
    h1: "RC-7930T True Diversity High Sound Quality Wireless Microphones",
    keywords: "RC-7930T, true diversity wireless microphone, professional wireless microphone system",
    type: "product",
    productName: "RC-7930T True Diversity High Sound Quality Wireless Microphones",
    image: "/public/images/products/true-diversity-microphones/rc-7930t/main/main-01.jpg",
    category: "True Diversity Microphone",
    faq: microphoneFaq("RC-7930T")
  },
  "product-rc-7937t-true-diversity-high-sound-quality-wireless-microphones.html": {
    url: "/product-rc-7937t-true-diversity-high-sound-quality-wireless-microphones",
    title: "RC-7937T True Diversity Wireless Microphone System | ARVOX",
    description:
      "ARVOX RC-7937T true diversity high sound quality wireless microphone system for professional audio and conference projects.",
    h1: "RC-7937T True Diversity High Sound Quality Wireless Microphones",
    keywords: "RC-7937T, true diversity wireless microphone, high sound quality wireless microphones",
    type: "product",
    productName: "RC-7937T True Diversity High Sound Quality Wireless Microphones",
    image: "/public/images/products/true-diversity-microphones/rc-7937t/main/main-01.jpg",
    category: "True Diversity Microphone",
    faq: microphoneFaq("RC-7937T")
  },
  "product-rc-7960t-true-diversity-high-sound-quality-wireless-microphones.html": {
    url: "/product-rc-7960t-true-diversity-high-sound-quality-wireless-microphones",
    title: "RC-7960T True Diversity Wireless Microphone System | ARVOX",
    description:
      "ARVOX RC-7960T true diversity high sound quality wireless microphone system for B2B professional audio projects.",
    h1: "RC-7960T True Diversity High Sound Quality Wireless Microphones",
    keywords: "RC-7960T, true diversity wireless microphone system, ARVOX wireless microphones",
    type: "product",
    productName: "RC-7960T True Diversity High Sound Quality Wireless Microphones",
    image: "/public/images/products/true-diversity-microphones/rc-7960t/main/main-01.jpg",
    category: "True Diversity Microphone",
    faq: microphoneFaq("RC-7960T")
  },
  "product-rc-7981t-true-diversity-high-sound-quality-wireless-microphones.html": {
    url: "/product-rc-7981t-true-diversity-high-sound-quality-wireless-microphones",
    title: "RC-7981T True Diversity Wireless Microphone System | ARVOX",
    description:
      "ARVOX RC-7981T true diversity high sound quality wireless microphone system for professional speaking and audio installations.",
    h1: "RC-7981T True Diversity High Sound Quality Wireless Microphones",
    keywords: "RC-7981T, true diversity microphone, wireless microphone system manufacturer",
    type: "product",
    productName: "RC-7981T True Diversity High Sound Quality Wireless Microphones",
    image: "/public/images/products/true-diversity-microphones/rc-7981t/main/main-01.jpg",
    category: "True Diversity Microphone",
    faq: microphoneFaq("RC-7981T")
  },
  "preview-contact.html": {
    url: "/preview-contact",
    title: "Contact ARVOX | Audio System Manufacturer Sales Support",
    description:
      "Contact ARVOX for public address systems, conference systems, professional sound systems, microphone systems and OEM/ODM audio project quotation.",
    h1: "Build your next audio project with a source manufacturer",
    keywords: "contact ARVOX, audio manufacturer contact, OEM ODM audio quotation, PA system supplier contact",
    type: "contact",
    image: "/public/images/contact/contact-sales-support.png",
    faq: [
      {
        q: "How can I contact ARVOX for a project quotation?",
        a: "You can contact ARVOX by email, WhatsApp or the inquiry form with your product and project requirements."
      },
      {
        q: "What information should I provide for a quotation?",
        a: "Please provide product type, quantity, country, application scenario and any OEM/ODM customization requirements."
      },
      {
        q: "Does ARVOX support overseas B2B buyers?",
        a: "Yes. ARVOX supports distributors, project buyers, system integrators and OEM/ODM partners in overseas markets."
      }
    ]
  },
  "preview-b2b-inquiry-form.html": {
    url: "/preview-b2b-inquiry-form",
    title: "Request a Quote | ARVOX B2B Audio System Inquiry",
    description:
      "Submit your ARVOX B2B audio system inquiry for product selection, OEM/ODM cooperation, quotation and project support.",
    h1: "Build your next audio project with a source manufacturer",
    keywords: "audio system inquiry, request quote, B2B audio supplier, OEM ODM audio inquiry",
    type: "contact",
    image: "/public/images/contact/contact-sales-support.png",
    faq: [
      {
        q: "How fast does ARVOX reply to inquiries?",
        a: "ARVOX normally replies to B2B inquiries within one business day when complete project information is provided."
      },
      {
        q: "Can I submit OEM/ODM requirements through the form?",
        a: "Yes. You can submit OEM/ODM customization requests, target products, quantities and project timelines through the inquiry form."
      },
      {
        q: "What product categories can I request?",
        a: "You can request public address systems, conference systems, professional sound systems, microphone systems and accessories."
      }
    ]
  },
  "preview-blog.html": {
    url: "/preview-blog",
    title: "ARVOX Blog | Audio System Buying Guides & Project Insights",
    description:
      "Read ARVOX audio system buying guides and B2B project insights for public address systems, conference systems and professional sound solutions.",
    h1: "Audio System Insights",
    keywords: "audio system blog, PA system guide, conference system guide, professional sound buying guide",
    type: "blog",
    image: "/public/images/system-cards/public-address-system.png",
    faq: [
      {
        q: "What topics does the ARVOX blog cover?",
        a: "The blog covers PA system selection, conference system planning, professional sound projects and B2B audio sourcing."
      },
      {
        q: "Is the blog useful for distributors and project buyers?",
        a: "Yes. The content is written for overseas distributors, engineering buyers and system integrators."
      },
      {
        q: "Can ARVOX help after reading a buying guide?",
        a: "Yes. Buyers can contact ARVOX for project matching, product selection and quotation support."
      }
    ]
  },
  "preview-product-power-amplifier.html": {
    url: "/preview-product-power-amplifier",
    title: "Power Amplifier Preview | ARVOX Professional Audio Amplifier",
    description:
      "Preview ARVOX professional power amplifier information for audio system project evaluation and product selection.",
    h1: "Analog Single Channel Pure Power Amplifier",
    keywords: "power amplifier, professional audio amplifier, ARVOX amplifier preview",
    type: "product",
    productName: "Analog Single Channel Pure Power Amplifier",
    image: "/public/images/products/mtx-6120/main/main-01.jpg",
    category: "Power Amplifier",
    faq: [
      {
        q: "What is this power amplifier preview page for?",
        a: "It is a preview page for reviewing ARVOX power amplifier content and product presentation."
      },
      {
        q: "Can ARVOX provide amplifier recommendations?",
        a: "Yes. ARVOX can recommend amplifier models based on project type, speaker load and installation scenario."
      },
      {
        q: "Does ARVOX support B2B amplifier sourcing?",
        a: "Yes. ARVOX supports overseas distributors, system integrators and OEM/ODM buyers."
      }
    ]
  }
};

function microphoneFaq(model) {
  return [
    {
      q: `What is the ${model} wireless microphone system used for?`,
      a: `${model} is designed for professional speaking, conference, venue and audio system applications that require stable wireless microphone performance.`
    },
    {
      q: `Is ${model} a true diversity microphone system?`,
      a: `Yes. ${model} belongs to the ARVOX true diversity high sound quality wireless microphone product line.`
    },
    {
      q: `Can ARVOX supply ${model} for B2B projects?`,
      a: `Yes. ARVOX can provide quotation, product support and project supply for qualified B2B buyers.`
    }
  ];
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function fullUrl(page) {
  return `${site}${page.url === "/" ? "/" : page.url}`;
}

function buildGraph(page) {
  const url = fullUrl(page);
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
        ...(page.url === "/"
          ? []
          : [{ "@type": "ListItem", position: 2, name: page.h1 || page.title, item: url }])
      ]
    }
  ];

  if (page.type === "home") {
    graph.push(
      {
        "@type": "Organization",
        name: "ARVOX",
        url: site + "/",
        logo: `${site}/favicon-full-logo.png`,
        email: "gloria@arvox-tech.com",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+86 13825021912",
            contactType: "sales",
            areaServed: "Worldwide",
            availableLanguage: ["English", "Chinese"]
          }
        ]
      },
      {
        "@type": "WebSite",
        name: "ARVOX",
        url: site + "/",
        potentialAction: {
          "@type": "SearchAction",
          target: `${site}/?s={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "SiteNavigationElement",
        name: ["Home", "Products", "Solutions", "OEM/ODM", "About", "Contact", "Blog"],
        url: [
          `${site}/`,
          `${site}/products-public-address-system`,
          `${site}/#solutions`,
          `${site}/#oem`,
          `${site}/#manufacturing`,
          `${site}/preview-contact`,
          `${site}/preview-blog`
        ]
      }
    );
  } else if (page.type === "collection") {
    graph.push({
      "@type": "CollectionPage",
      name: page.collectionName || page.h1,
      url,
      description: page.description,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: (page.items || []).map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name
        }))
      }
    });
  } else if (page.type === "product") {
    graph.push({
      "@type": "Product",
      name: page.productName || page.h1,
      image: page.image ? `${site}${page.image}` : undefined,
      description: page.description,
      brand: { "@type": "Brand", name: "ARVOX" },
      category: page.category,
      url
    });
  } else if (page.type === "contact") {
    graph.push({
      "@type": "ContactPage",
      name: page.h1,
      url,
      description: page.description,
      mainEntity: {
        "@type": "Organization",
        name: "ARVOX",
        email: "gloria@arvox-tech.com",
        telephone: "+86 13825021912",
        url: site + "/"
      }
    });
  } else if (page.type === "blog") {
    graph.push({
      "@type": "Blog",
      name: "ARVOX Blog",
      url,
      description: page.description
    });
  }

  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a
        }
      }))
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}

function metaBlock(page) {
  const type = page.type === "product" ? "product" : "website";
  const url = fullUrl(page);
  const image = page.image ? `${site}${page.image}` : `${site}/favicon-full-logo.png`;
  return [
    `    <meta name="description" content="${esc(page.description)}">`,
    `    <meta name="keywords" content="${esc(page.keywords)}">`,
    `    <link rel="canonical" href="${esc(url)}">`,
    `    <meta property="og:title" content="${esc(page.title)}">`,
    `    <meta property="og:description" content="${esc(page.description)}">`,
    `    <meta property="og:type" content="${type}">`,
    `    <meta property="og:url" content="${esc(url)}">`,
    `    <meta property="og:image" content="${esc(image)}">`,
    `    <meta name="twitter:card" content="summary_large_image">`
  ].join("\n");
}

function faqSection(page, file) {
  if (!page.faq?.length) return "";
  const slug = file.replace(/\.html$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  return `
    <section class="seoFaq" aria-labelledby="faq-${slug}">
      <div class="seoFaqInner">
        <span class="eyebrow">Buyer FAQ</span>
        <h2 id="faq-${slug}">Frequently Asked Questions</h2>
        <div class="seoFaqGrid">
${page.faq
  .map(
    (item) => `          <details>
            <summary>${esc(item.q)}</summary>
            <p>${esc(item.a)}</p>
          </details>`
  )
  .join("\n")}
        </div>
      </div>
    </section>
`;
}

function updateHead(html, page) {
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(page.title)}</title>`);
  html = html.replace(/\n\s*<meta name="description"[\s\S]*?>/gi, "");
  html = html.replace(/\n\s*<meta name="keywords"[\s\S]*?>/gi, "");
  html = html.replace(/\n\s*<link rel="canonical"[\s\S]*?>/gi, "");
  html = html.replace(/\n\s*<meta property="og:[\s\S]*?>/gi, "");
  html = html.replace(/\n\s*<meta name="twitter:[\s\S]*?>/gi, "");
  html = html.replace(/\n\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");
  html = html.replace(/(<title>[\s\S]*?<\/title>)/i, `$1\n${metaBlock(page)}`);
  const json = JSON.stringify(buildGraph(page), null, 2).replace(/</g, "\\u003c");
  html = html.replace(/<\/head>/i, `    <script type="application/ld+json">\n${json}\n    </script>\n  </head>`);
  return html;
}

function updateH1(html, page) {
  if (!page.h1) return html;
  return html.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/i, `<h1$1>${esc(page.h1)}</h1>`);
}

function addFaq(html, page, file) {
  if (!page.faq?.length || html.includes("class=\"seoFaq\"")) return html;
  const section = faqSection(page, file);
  if (file === "index.html" && html.includes("<section id=\"contact\"")) {
    return html.replace(/\n\s*<section id="contact"/i, `${section}\n    <section id="contact"`);
  }
  return html.replace(/\n\s*<\/main>/i, `${section}\n  </main>`);
}

function fillMissingAlt(html, page) {
  return html.replace(/<img\b(?![^>]*\balt=)([^>]*?)>/gi, (match, attrs) => {
    const decorative = /class="[^"]*(?:dot|thumb|icon)[^"]*"/i.test(match);
    const alt = decorative ? "" : page.h1 || "ARVOX audio system";
    return `<img${attrs} alt="${esc(alt)}">`;
  });
}

for (const [file, page] of Object.entries(pageData)) {
  const filePath = path.join(srcDir, file);
  if (!fs.existsSync(filePath)) {
    console.warn(`Skip missing ${file}`);
    continue;
  }
  let html = fs.readFileSync(filePath, "utf8");
  html = updateHead(html, page);
  html = updateH1(html, page);
  html = addFaq(html, page, file);
  html = fillMissingAlt(html, page);
  fs.writeFileSync(filePath, html, "utf8");
  console.log(`Updated ${file}`);
}
