const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const pages = [
  {
    file: 'products-public-address-system.html',
    oldHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Public Address System</h1>
          <p>Browse ARVOX public address product groups for PA speakers, amplifiers, audio source equipment, IP PA systems and paging microphones.</p>
        </div>
        <img src="./public/images/mega-public-address-full.jpg" alt="ARVOX public address system product range" />
      </section>`,
    newHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Public Address System</h1>
          <p>Source complete PA systems for schools, hotels, malls, offices and public spaces, including PA speakers, mixer amplifiers, IP PA systems, audio source equipment and paging microphones.</p>
          <div class="categoryHeroLinks" aria-label="Public address quick links">
            <a href="#pa-speaker-groups">PA Speaker Groups</a>
            <a href="#pa-amplifier-groups">PA Amplifiers</a>
            <a href="#mixer-amplifier-products">Mixer Amplifier Products</a>
          </div>
        </div>
        <img src="./public/images/mega-public-address-full.jpg" alt="ARVOX public address system product range" />
      </section>`,
    guide: `<section class="categoryBuyerGuide" aria-labelledby="public-address-buyer-guide">
        <div class="categoryBuyerGuideHeader">
          <span>B2B Buyer Guide</span>
          <h2 id="public-address-buyer-guide">How to choose a public address system for overseas projects</h2>
          <p>Start from venue type, speaker zones, coverage area and required audio sources. ARVOX helps overseas buyers match amplifiers, speakers and paging control for stable installation and bulk supply.</p>
        </div>
        <div class="categoryBuyerGuideGrid">
          <article>
            <span>01</span>
            <h3>Match speakers to the building layout</h3>
            <p>Use ceiling speakers for corridors and offices, wall-mounted speakers for commercial spaces, horn speakers for outdoor paging and column speakers for clear voice coverage.</p>
            <div class="categoryGuideLinks">
              <a href="#pa-speaker-groups">View PA speaker groups</a>
              <a href="#column-speaker-products">Column speaker product</a>
            </div>
          </article>
          <article>
            <span>02</span>
            <h3>Confirm amplifier power and zone control</h3>
            <p>For projects with multiple rooms or floors, choose mixer amplifiers or multi-zone PA amplifiers according to speaker load, input sources and remote paging requirements.</p>
            <div class="categoryGuideLinks">
              <a href="#pa-amplifier-groups">View amplifier groups</a>
              <a href="#mixer-amplifier-products">Mixer amplifier product</a>
            </div>
          </article>
          <article>
            <span>03</span>
            <h3>Plan OEM/ODM supply before bulk orders</h3>
            <p>Distributors and project buyers can prepare logo, packing, voltage, language label and documentation requirements early to shorten quotation and sample confirmation.</p>
            <div class="categoryGuideLinks">
              <a href="/#oem">OEM/ODM workflow</a>
              <a href="/#contact">Send project requirement</a>
            </div>
          </article>
        </div>
      </section>`
  },
  {
    file: 'products-conference-system.html',
    oldHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Conference System</h1>
          <p>Browse ARVOX wired, wireless and simultaneous interpretation conference system groups for project buyers and distributors.</p>
        </div>
        <img src="./public/images/mega-conference-full.jpg" alt="ARVOX conference system product range" />
      </section>`,
    newHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Conference System</h1>
          <p>Build conference rooms with wired microphones, wireless discussion systems, interpretation equipment and accessories for government halls, hotels, boardrooms and training centers.</p>
          <div class="categoryHeroLinks" aria-label="Conference system quick links">
            <a href="#wired-conference-system">Wired Systems</a>
            <a href="#wireless-conference-system">Wireless Systems</a>
            <a href="#simultaneously-interpretation-system">Interpretation</a>
          </div>
        </div>
        <img src="./public/images/mega-conference-full.jpg" alt="ARVOX conference system product range" />
      </section>`,
    guide: `<section class="categoryBuyerGuide" aria-labelledby="conference-buyer-guide">
        <div class="categoryBuyerGuideHeader">
          <span>B2B Buyer Guide</span>
          <h2 id="conference-buyer-guide">Conference system selection guide for integrators and distributors</h2>
          <p>Conference projects depend on room layout, microphone quantity, speaking mode, interpretation needs and signal wiring. ARVOX supports complete system matching from controller to delegate units.</p>
        </div>
        <div class="categoryBuyerGuideGrid">
          <article>
            <span>01</span>
            <h3>Choose wired or wireless by room usage</h3>
            <p>Wired systems suit fixed meeting rooms and stable conference tables. Wireless systems are easier for flexible layouts, temporary events and rooms where cabling is limited.</p>
            <div class="categoryGuideLinks">
              <a href="#wired-conference-system">Wired conference system</a>
              <a href="#wireless-conference-system">Wireless conference system</a>
            </div>
          </article>
          <article>
            <span>02</span>
            <h3>Confirm microphone roles and capacity</h3>
            <p>Plan chairman units, delegate units, voting, discussion mode and expansion capacity before quotation, so the system supports current and future room upgrades.</p>
            <div class="categoryGuideLinks">
              <a href="#peripheral-equipment">Peripheral equipment</a>
              <a href="/#contact">Ask for configuration</a>
            </div>
          </article>
          <article>
            <span>03</span>
            <h3>Add interpretation when projects are international</h3>
            <p>For multilingual conferences, combine interpretation units, audio distribution and room speakers early in the design stage to avoid compatibility issues on site.</p>
            <div class="categoryGuideLinks">
              <a href="#simultaneously-interpretation-system">Interpretation systems</a>
              <a href="/products-public-address-system">PA system support</a>
            </div>
          </article>
        </div>
      </section>`
  },
  {
    file: 'products-professional-sound-system.html',
    oldHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Professional Sound System</h1>
          <p>Browse ARVOX pro audio product groups for professional speakers, line arrays, power amplifiers and assistant equipment.</p>
        </div>
        <img src="./public/images/mega-pro-audio-full.jpg" alt="ARVOX professional sound system product range" />
      </section>`,
    newHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Professional Sound System</h1>
          <p>Source professional sound reinforcement products for halls, churches, schools, event venues and commercial projects, including pro speakers, line arrays, power amplifiers and support equipment.</p>
          <div class="categoryHeroLinks" aria-label="Professional sound quick links">
            <a href="#professional-speakers">Professional Speakers</a>
            <a href="#passive-line-array-speakers">Line Arrays</a>
            <a href="#professional-power-amplifier">Power Amplifiers</a>
          </div>
        </div>
        <img src="./public/images/mega-pro-audio-full.jpg" alt="ARVOX professional sound system product range" />
      </section>`,
    guide: `<section class="categoryBuyerGuide" aria-labelledby="professional-sound-buyer-guide">
        <div class="categoryBuyerGuideHeader">
          <span>B2B Buyer Guide</span>
          <h2 id="professional-sound-buyer-guide">Pro audio buying guide for venues and system integrators</h2>
          <p>Professional sound projects need clear coverage, reliable output and matched equipment. ARVOX helps buyers select speaker types, amplifier power and accessories for repeatable installations.</p>
        </div>
        <div class="categoryBuyerGuideGrid">
          <article>
            <span>01</span>
            <h3>Start with venue size and coverage</h3>
            <p>Small halls may use professional speakers or column speakers, while larger venues and performance spaces often require passive or active line array speaker systems.</p>
            <div class="categoryGuideLinks">
              <a href="#professional-speakers">Professional speakers</a>
              <a href="#linearray-column-speaker">Column speaker systems</a>
            </div>
          </article>
          <article>
            <span>02</span>
            <h3>Match speakers with amplifier headroom</h3>
            <p>Power amplifiers should be selected by speaker impedance, rated power, room usage and expected SPL, leaving enough headroom for stable long-term operation.</p>
            <div class="categoryGuideLinks">
              <a href="#professional-power-amplifier">Professional power amplifier</a>
              <a href="/products-public-address-system#pa-amplifier-groups">PA amplifier category</a>
            </div>
          </article>
          <article>
            <span>03</span>
            <h3>Prepare a complete project package</h3>
            <p>For tenders and channel sales, combine speaker models, amplifier choices, accessory lists, packing requirements and technical documents before confirming bulk orders.</p>
            <div class="categoryGuideLinks">
              <a href="#assistant-equipment">Assistant equipment</a>
              <a href="/#contact">Request project support</a>
            </div>
          </article>
        </div>
      </section>`
  },
  {
    file: 'products-microphone-system.html',
    oldHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Microphone System</h1>
          <p>Browse ARVOX professional microphone product groups for UHF wireless microphone and true diversity microphone solutions.</p>
        </div>
        <img src="./public/images/mega-menu/microphone-system.png" alt="ARVOX professional wireless microphone system" />
      </section>`,
    newHero: `<section class="productGroupHero">
        <div>
          <span>Product Center</span>
          <h1>Microphone System</h1>
          <p>Source UHF wireless microphone and true diversity microphone systems for conference rooms, stages, speeches, schools, hotels and commercial audio installations.</p>
          <div class="categoryHeroLinks" aria-label="Microphone system quick links">
            <a href="#uhf-wireless-microphone-products">UHF Wireless Microphone</a>
            <a href="#true-diversity-microphone-products">True Diversity Microphone</a>
            <a href="/products-conference-system">Conference Systems</a>
          </div>
        </div>
        <img src="./public/images/mega-menu/microphone-system.png" alt="ARVOX professional wireless microphone system" />
      </section>`,
    guide: `<section class="categoryBuyerGuide" aria-labelledby="microphone-buyer-guide">
        <div class="categoryBuyerGuideHeader">
          <span>B2B Buyer Guide</span>
          <h2 id="microphone-buyer-guide">Wireless microphone buying guide for B2B audio projects</h2>
          <p>Wireless microphone selection depends on venue size, frequency environment, receiver stability, channel quantity and whether the system will connect with PA or conference audio equipment.</p>
        </div>
        <div class="categoryBuyerGuideGrid">
          <article>
            <span>01</span>
            <h3>Choose stable reception for busy venues</h3>
            <p>True diversity microphone systems help reduce dropouts in hotels, stages and meeting rooms where wireless interference and long-distance use are common.</p>
            <div class="categoryGuideLinks">
              <a href="#true-diversity-microphone-products">True diversity products</a>
              <a href="/product-rc-7937t-true-diversity-high-sound-quality-wireless-microphones">RC-7937T details</a>
            </div>
          </article>
          <article>
            <span>02</span>
            <h3>Plan microphone quantity and receiver channels</h3>
            <p>Confirm handheld, lapel or podium use, then match receiver channels, antenna layout and frequency range to the project site before placing bulk orders.</p>
            <div class="categoryGuideLinks">
              <a href="#uhf-wireless-microphone-products">UHF wireless microphone</a>
              <a href="/#contact">Ask for model matching</a>
            </div>
          </article>
          <article>
            <span>03</span>
            <h3>Integrate microphones with complete audio systems</h3>
            <p>For schools, conference rooms and public venues, microphone systems should be matched with amplifiers, speakers and processors for clear voice pickup and output.</p>
            <div class="categoryGuideLinks">
              <a href="/products-public-address-system">PA systems</a>
              <a href="/products-conference-system">Conference systems</a>
            </div>
          </article>
        </div>
      </section>`
  }
];

for (const page of pages) {
  const fullPath = path.join(root, 'src', page.file);
  let html = fs.readFileSync(fullPath, 'utf8');

  const heroPattern = /      <section class="productGroupHero">[\s\S]*?      <\/section>/;
  if (!heroPattern.test(html)) {
    throw new Error(`Hero block not found in ${page.file}`);
  }

  html = html.replace(heroPattern, page.newHero);
  html = html.replace(/\s*<section class="categoryBuyerGuide"[\s\S]*?<\/section>\s*(?=<section class="seoFaq"|    <section class="seoFaq")/g, '\n');

  const faqPattern = /(\s*)<section class="seoFaq"/;
  if (!faqPattern.test(html)) {
    throw new Error(`FAQ insertion point not found in ${page.file}`);
  }

  html = html.replace(faqPattern, `$1${page.guide}\n$1<section class="seoFaq"`);
  fs.writeFileSync(fullPath, html, 'utf8');
}

console.log(`Updated ${pages.length} product category pages.`);
