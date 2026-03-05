/* ===== MINDMARKET REPLICA - MAIN JS ===== */

// ===== ROUTER =====
const routes = {
  '/': 'home',
  '/services': 'services',
  '/methodology': 'methodology',
  '/sectors': 'sectors',
  '/network': 'network',
  '/about-us': 'about',
  '/contact-us': 'contact',
};

function navigate(path) {
  const content = document.getElementById('page-content');
  content.classList.add('is-transitioning');

  setTimeout(() => {
    window.scrollTo(0, 0);
    history.pushState({}, '', path);
    renderPage(path);
    content.classList.remove('is-transitioning');
    updateActiveNav(path);
    document.body.classList.add('is-loaded');
    initAnimations();
  }, 300);
}

function renderPage(path) {
  const pageId = routes[path] || 'home';
  const content = document.getElementById('page-content');
  const renderer = pageRenderers[pageId];
  if (renderer) {
    content.innerHTML = renderer();
  }
}

function updateActiveNav(path) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('is-active');
    if (link.getAttribute('data-path') === path) {
      link.classList.add('is-active');
    }
  });
}

// ===== SHARED COMPONENTS =====
function renderLogo() {
  return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="8" r="4" fill="#8ED462"/>
    <path d="M8 36 C8 20 16 12 20 12 C24 12 20 24 24 24 C28 24 24 12 28 12 C32 12 36 20 36 36" stroke="#8ED462" stroke-width="5" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function renderNav() {
  return `
    <nav class="nav" id="main-nav">
      <div class="nav-bar">
        <a href="/" class="nav-logo" onclick="event.preventDefault(); navigate('/')">
          ${renderLogo()}
          <span>MindMarket</span>
        </a>
        <div class="nav-links">
          <a href="/services" class="nav-link" data-path="/services" onclick="event.preventDefault(); navigate('/services')">Services</a>
          <div class="nav-item" style="position:relative">
            <a href="/methodology" class="nav-link" data-path="/methodology" onclick="event.preventDefault(); navigate('/methodology')">
              Methodology
              <svg class="chevron" viewBox="0 0 10 10"><path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
            </a>
            <div class="nav-dropdown">
              <div class="nav-dropdown-grid">
                ${['Online Bulletin Boards','Focus Groups, Dyads & Triads','Taste Testing','Central Location Testing','Customer Intercept','Online Diary','Mystery Shopping','Shop-Along','UX Research','In-depth Interviews','Ethnographic Research'].map(m =>
                  `<a href="/methodology" class="nav-dropdown-link" onclick="event.preventDefault(); navigate('/methodology')">${m}</a>`
                ).join('')}
              </div>
            </div>
          </div>
          <div class="nav-item" style="position:relative">
            <a href="/sectors" class="nav-link" data-path="/sectors" onclick="event.preventDefault(); navigate('/sectors')">
              Industry Sectors
              <svg class="chevron" viewBox="0 0 10 10"><path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
            </a>
            <div class="nav-dropdown">
              <div class="nav-dropdown-grid">
                ${['Automotive','Technology','Sports','Gaming','FMCG','Food & Beverage','Financial Services','Beauty & Cosmetics','Crypto','Hospitality','Consulting','Pharmaceutical'].map(s =>
                  `<a href="/sectors" class="nav-dropdown-link" onclick="event.preventDefault(); navigate('/sectors')">${s}</a>`
                ).join('')}
              </div>
            </div>
          </div>
          <a href="/network" class="nav-link" data-path="/network" onclick="event.preventDefault(); navigate('/network')">Network</a>
          <button class="nav-hamburger" onclick="toggleMobileMenu()">
            <svg viewBox="0 0 18 14" fill="none"><line x1="1" y1="1" x2="17" y2="1" stroke="white" stroke-width="2" stroke-linecap="round"/><line x1="1" y1="7" x2="17" y2="7" stroke="white" stroke-width="2" stroke-linecap="round"/><line x1="1" y1="13" x2="17" y2="13" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
        </div>
      </div>
      <div class="nav-cta-wrap">
        <a href="/contact-us" class="nav-cta" onclick="event.preventDefault(); navigate('/contact-us')">
          Get a quote
          <div class="nav-cta-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M15 10L11 6M15 10L11 14" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
        </a>
      </div>
    </nav>`;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="footer-top">
        <div class="container">
          <div class="footer-top-grid">
            <div>
              <p class="footer-top-text">Have a project in mind? We'd love to hear what you're working on and show you how we can help. Whether you're exploring a new market or launching your next product, we're ready when you are.</p>
              <a href="/contact-us" class="btn btn-secondary" onclick="event.preventDefault(); navigate('/contact-us')" style="color:white; border-color: rgba(255,255,255,0.2);">
                Get a quote
                <span class="btn-arrow"><svg viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="#2C2E2A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              </a>
            </div>
            <div class="footer-nav">
              <ul class="footer-nav-list">
                <li><a href="/services" class="footer-nav-link" onclick="event.preventDefault(); navigate('/services')">Services</a></li>
                <li><a href="/methodology" class="footer-nav-link" onclick="event.preventDefault(); navigate('/methodology')">Methodology</a></li>
                <li><a href="/sectors" class="footer-nav-link" onclick="event.preventDefault(); navigate('/sectors')">Industry Sectors</a></li>
                <li><a href="/network" class="footer-nav-link" onclick="event.preventDefault(); navigate('/network')">Network</a></li>
                <li><a href="/about-us" class="footer-nav-link" onclick="event.preventDefault(); navigate('/about-us')">About Us</a></li>
              </ul>
              <ul class="footer-nav-list">
                <li><a href="#" class="footer-nav-link">Insights</a></li>
                <li><a href="/contact-us" class="footer-nav-link" onclick="event.preventDefault(); navigate('/contact-us')">Contact</a></li>
                <li><a href="#" class="footer-nav-link">Privacy Policy</a></li>
                <li><button class="footer-nav-link" style="font-size:15px;opacity:0.6">Cookie Preferences</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <div class="footer-connect-title">
            <span>Let's</span>
            <span class="underline-wave">Connect</span>
          </div>
          <div class="footer-offices">
            <div class="footer-office">
              <h4>Dubai</h4>
              <p>Dubai Silicon Oasis, DDP,<br>Building A2, 341041 Dubai, UAE<br>Mon-Fri 10:00 am - 7:00 pm (GST)</p>
            </div>
            <div class="footer-office">
              <h4>London</h4>
              <p>3rd Floor, 86-90 Paul Street,<br>London EC2A 4NE, UK<br>Mon-Fri 9:00 am - 6:00 pm (GMT)</p>
            </div>
            <div class="footer-office">
              <p><a href="mailto:curious@mindmarket.com"><strong>curious@mindmarket.com</strong></a></p>
            </div>
          </div>
          <div class="footer-bar">
            <span>Copyright &copy; 2026 MindMarket International</span>
            <div class="footer-social">
              <a href="https://www.linkedin.com/company/the-mindmarket" target="_blank">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>`;
}

function arrowSvg() {
  return `<svg viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// ===== PAGE RENDERERS =====
const pageRenderers = {
  home: renderHome,
  services: renderServices,
  methodology: renderMethodology,
  sectors: renderSectors,
  network: renderNetwork,
  about: renderAbout,
  contact: renderContact,
};

function renderHome() {
  return `
    <!-- HERO -->
    <section class="hero-home">
      <div class="hero-home-content container">
        <h1 class="anim-fade-up">Real human<br>insights</h1>
        <h2 class="anim-fade-up delay-1">One global partner</h2>
      </div>
      <div class="hero-illustration">
        <div class="hero-characters">
          ${renderHeroIllustration()}
        </div>
      </div>
      ${renderDecorativeClouds()}
    </section>

    <!-- INTRO -->
    <section class="intro-section">
      <div class="container">
        <div class="intro-grid">
          <div>
            <div class="intro-text anim-fade-up">
              <p>MindMarket delivers global qualitative market research through real people who understand local cultures. We connect you with the voices that matter&mdash; wherever they are &mdash; to help you make smarter, faster business decisions with confidence.</p>
            </div>
            <a href="/contact-us" class="btn btn-primary anim-fade-up delay-1" onclick="event.preventDefault(); navigate('/contact-us')">
              Get a quote
              <span class="btn-arrow">${arrowSvg()}</span>
            </a>
          </div>
          <div class="intro-illustration anim-fade-up delay-2">
            ${renderIntroIllustration()}
          </div>
        </div>
      </div>
    </section>

    <!-- TIMELINE -->
    <section class="timeline-section" id="timeline">
      ${renderTimelineBackground()}
      <div class="timeline-cards container" style="padding-top:100px; padding-bottom:100px;">
        <div class="timeline-card anim-fade-up">
          <h3>No more chaos.</h3>
          <p>Managing multiple vendors, juggling time zones, translating insights across cultures &mdash; it adds up fast. At MindMarket, we bring it all under one roof. No misalignment, no friction, just seamless collaboration from start to finish.</p>
          <a href="/services" class="btn btn-outline" onclick="event.preventDefault(); navigate('/services')">
            Services <span class="btn-arrow">${arrowSvg()}</span>
          </a>
        </div>
        <div class="timeline-card anim-fade-up">
          <h3>One brief. One team.</h3>
          <p>You brief us once and we take it from there. From methodology design and recruitment to local moderation and reporting, everything is managed by a single point of contact who leads your study from start to finish.</p>
          <a href="/methodology" class="btn btn-outline" onclick="event.preventDefault(); navigate('/methodology')">
            Methodology <span class="btn-arrow">${arrowSvg()}</span>
          </a>
        </div>
        <div class="timeline-card anim-fade-up">
          <h3>Speak their language.</h3>
          <p>From gaming to fintech, hospitality to consumer goods, each industry speaks its own language. Our in-market experts don't just understand people, they understand the context.</p>
          <a href="/sectors" class="btn btn-outline" onclick="event.preventDefault(); navigate('/sectors')">
            Industry Sectors <span class="btn-arrow">${arrowSvg()}</span>
          </a>
        </div>
        <div class="timeline-card anim-fade-up">
          <h3>Global, for real.</h3>
          <p>Whether you're researching one market or launching in ten, we scale with you. One partner. Global reach. Consistent quality. Our global network spans regions and industries.</p>
          <a href="/network" class="btn btn-outline" onclick="event.preventDefault(); navigate('/network')">
            Our Network <span class="btn-arrow">${arrowSvg()}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA - Ready when you are -->
    <section class="cta-section">
      <div class="container">
        <h2 class="anim-fade-up">Ready when<br>you are!</h2>
        <p class="cta-description anim-fade-up delay-1">Whether you're launching in one market or ten, we're here to make your research simple, smart, and human from day one. Let's talk about your next project.</p>
        <a href="/contact-us" class="btn btn-secondary anim-fade-up delay-2" onclick="event.preventDefault(); navigate('/contact-us')">
          Get a quote
          <span class="btn-arrow">${arrowSvg()}</span>
        </a>
        <div class="cta-pills anim-fade-up delay-3">
          <span class="cta-pill">Fast, high-quality insights</span>
          <span class="cta-pill">One seamless project lead</span>
          <span class="cta-pill">Built for multi-market studies</span>
        </div>
      </div>
    </section>

    <!-- CONNECTING -->
    <section class="connecting-section">
      <div class="container" style="position:relative">
        <div class="connecting-image">
          <div style="font-size:80px; opacity:0.3;">&#128106;</div>
        </div>
        <div class="connecting-text left" style="color:var(--charcoal); font-style:italic">Connecting you</div>
        <div class="connecting-text right" style="color:var(--charcoal); font-style:italic">to your audience</div>
      </div>
    </section>

    <!-- NUMBERS -->
    <section class="numbers-section">
      <div class="container">
        <div class="numbers-grid">
          <div class="numbers-header anim-fade-up">
            <h2>A few numbers behind the <strong>insights</strong> we deliver</h2>
            <p>These numbers are more than just milestones. They represent the strength of our connections, the consistency of our work, and the real-world impact we help create for you.</p>
          </div>
          <div class="numbers-cards">
            <div class="number-card anim-fade-up">
              <div class="number-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
              </div>
              <div class="number-card-stat">55+</div>
              <p class="number-card-desc">Our network spans over 55 countries, giving you local insight with global consistency.</p>
            </div>
            <div class="number-card anim-fade-up">
              <div class="number-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="2"/></svg>
              </div>
              <div class="number-card-stat">350+</div>
              <p class="number-card-desc">We've successfully delivered more than 350 research projects around the world &mdash; and counting.</p>
            </div>
            <div class="number-card anim-fade-up">
              <div class="number-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
              </div>
              <div class="number-card-stat">40+</div>
              <p class="number-card-desc">From global brands to growing startups, more than 40 clients have partnered with us.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ARTICLES -->
    <section class="articles-section">
      <div class="container">
        <h2 class="anim-fade-up">Featured Articles</h2>
        <div class="articles-grid">
          ${renderArticleCard('Latin America', 'Case Studies', 'Cross-Border UX Research: Unifying Online Grocery Shopping Across Latin America', '#8ED462')}
          ${renderArticleCard('Middle East', 'Customer Insights', 'Understanding Consumer Behaviour in the Middle East: Key Insights for Global Companies', '#F9D314')}
          ${renderArticleCard('Asia-Pacific', 'Customer Insights', 'Understanding East Asian Consumer Behaviour: A Guide for Global Brands', '#FF705D')}
          ${renderArticleCard('Middle East', 'Case Studies', 'Unlocking the Flavours of Egypt: A Journey into Seasoning Preferences', '#2BA0FF')}
        </div>
      </div>
    </section>

    <!-- BRANDS -->
    <section class="brands-section">
      <div class="container">
        <h2 class="anim-fade-up">Brands that choose MindMarket</h2>
      </div>
      <div class="brands-rails">
        ${renderBrandsRail(['Discord', 'Paypal', 'Walmart', 'Moet & Chandon', 'Coinbase', 'Airbnb'])}
        ${renderBrandsRail(['Google', 'Youtube', 'Uber', 'Meta', 'Citizens Bank', 'American Express'])}
        ${renderBrandsRail(['Amazon', 'WhatsApp', 'NielsenIQ', 'HP', 'AnswerLab', 'Starbucks'])}
      </div>
    </section>`;
}

function renderServices() {
  return `
    <section class="page-hero page-hero--services">
      <div class="container page-hero-content">
        <div class="page-hero-label anim-fade-up">Services</div>
        <h1 class="anim-fade-up delay-1">No more<br>chaos.</h1>
        <p class="page-hero-desc anim-fade-up delay-2" style="margin-left:auto; max-width:500px; text-align:right;">At MindMarket, we specialise in global qualitative research that helps brands make smarter, faster decisions. Whether you're refining a product, exploring new markets, or launching a campaign, our custom research services deliver the clarity you need &mdash; without the complexity.</p>
      </div>
      <div class="page-hero-illust">${renderServiceIllustration()}</div>
    </section>
    <section class="services-grid">
      <div class="container">
        <div class="service-card-row">
          <div class="service-card anim-fade-up">
            <h3>Qualitative Research</h3>
            <p>Our qualitative research uncovers the "why" behind human behaviour through interviews, focus groups, and in-market conversations led by cultural experts. We go deep, not wide, to surface insights that drive real impact across multiple markets.</p>
          </div>
          <div class="service-card anim-fade-up delay-1">
            <h3>Behavioural Analysis</h3>
            <p>Behavioural analysis complements our qualitative work by focusing on what people actually do, not just what they say. Using observational methods and real-time data, we help you understand habits, patterns, and decision-making at a granular level.</p>
          </div>
        </div>
        ${[
          {title: 'International Respondent Recruitment', desc: 'Finding the right research participants shouldn\'t be a headache. Whether you need consumers for user interviews, healthcare specialists, or B2B experts, we\'ve got you covered. Our global network means you can access quality participants across multiple markets.'},
          {title: 'Screener Design', desc: 'To find the ideal respondents for your study, we need a solid screener. Our experts can design a screener from scratch, validate it with you, or review your existing screener to identify any gaps or ambiguities that could hinder recruitment.'},
          {title: 'Study/Research Design', desc: 'We collaborate with experienced researchers to help our clients build the most effective study designs. From question flows to methodology selection, we ensure your research captures exactly what you need.'},
          {title: 'Discussion Guide Development', desc: 'A great discussion guide is the backbone of any qualitative study. We craft guides that balance structure with flexibility, ensuring moderators can explore emerging themes while staying aligned with your objectives.'},
          {title: 'Desk Research', desc: 'Before hitting the field, we help you build a solid foundation with comprehensive desk research. We review existing data, competitor activity, and market context to inform your primary research strategy.'},
          {title: 'Analysis & Reporting', desc: 'Our analysis goes beyond summarizing conversations. We identify patterns, surface tensions, and translate raw data into clear, actionable recommendations that drive strategy.'},
          {title: 'Translation and Transcripts', desc: 'Accurate translation is critical for multi-market research. We provide professional translation and transcription services across all our markets, ensuring nothing gets lost in translation.'},
        ].map((s, i) => `
          <div class="service-card-row">
            <div class="service-card service-card-full anim-fade-up" style="background:var(--cream)">
              <div>
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
              </div>
              <div class="service-card-image" style="background:${['#d4c5a9','#c9b896','#bfae87','#e0d4be','#d4c5a9','#c9b896','#bfae87'][i]}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
    <section class="crosslink-section">
      <div class="container">
        <h2 class="anim-fade-up">Discover the tools we<br>use to get you there.</h2>
        <a href="/methodology" class="btn btn-primary anim-fade-up delay-1" onclick="event.preventDefault(); navigate('/methodology')">
          Methodology <span class="btn-arrow">${arrowSvg()}</span>
        </a>
      </div>
    </section>`;
}

function renderMethodology() {
  const methods = ['Online Bulletin Boards','Focus Groups, Dyads & Triads','Taste Testing','Central Location Testing','Customer Intercept','Online Diary','Mystery Shopping','Shop-Along','UX Research','In-depth Interviews','Ethnographic Research'];
  return `
    <section class="page-hero page-hero--methodology">
      <div class="container page-hero-content">
        <div class="page-hero-label anim-fade-up">Methodology</div>
        <h1 class="anim-fade-up delay-1">One brief.<br>One team.</h1>
        <p class="page-hero-desc anim-fade-up delay-2" style="margin-left:auto; max-width:500px; text-align:right;">We use a selection of methods and innovative techniques to build the insights you need to power your business. Our team of experts will work closely with you to design a research programme that delivers the insights you need.</p>
      </div>
      <div class="page-hero-illust">${renderMethodIllustration()}</div>
    </section>
    <section class="methodology-grid">
      <div class="container">
        <div class="method-list">
          ${methods.map(m => `
            <div class="method-item anim-fade-up">
              <span>${m}</span>
              <div class="method-arrow"><svg viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="crosslink-section" style="background:var(--cream); padding: 120px 0;">
      <div class="container">
        <p class="anim-fade-up" style="font-size:18px; line-height:1.6; max-width:600px; margin:0 auto 40px; color:rgba(44,46,42,0.7);">Whether you're launching a new product, evaluating your brand positioning, or exploring emerging market trends, our tailored research packages provide the deep, actionable insights you need.</p>
        <h2 class="anim-fade-up delay-1">Explore the Sectors<br>We Specialize In.</h2>
        <a href="/sectors" class="btn btn-primary anim-fade-up delay-2" style="margin-top:24px" onclick="event.preventDefault(); navigate('/sectors')">
          Industry Sectors <span class="btn-arrow">${arrowSvg()}</span>
        </a>
      </div>
    </section>`;
}

function renderSectors() {
  const sectors = ['Automotive','Technology','Sports','Gaming','FMCG','Food & Beverage','Financial Services','Beauty & Cosmetics','Crypto','Hospitality','Consulting','Pharmaceutical'];
  return `
    <section class="page-hero page-hero--sectors">
      <div class="container page-hero-content">
        <div class="page-hero-label anim-fade-up" style="color:rgba(255,255,255,0.7)">Industry Sectors</div>
        <h1 class="anim-fade-up delay-1" style="color:white">Speak their<br>language</h1>
        <p class="page-hero-desc anim-fade-up delay-2" style="margin-left:auto; max-width:500px; text-align:right; color:rgba(255,255,255,0.8);">At MindMarket, we help you uncover the insights that matter most &mdash; no matter your industry. With deep experience across a wide range of sectors, we understand the unique challenges and nuances each market brings.</p>
      </div>
      <div class="page-hero-illust">${renderSectorIllustration()}</div>
    </section>
    <section class="sectors-grid">
      <div class="container">
        <div class="sector-list">
          ${sectors.map(s => `
            <div class="sector-item anim-fade-up">
              <span>${s}</span>
              <div class="method-arrow"><svg viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="crosslink-section" style="padding:120px 0;">
      <div class="container">
        <h2 class="anim-fade-up">Everything, Everywhere,<br>All in One Place</h2>
        <a href="/network" class="btn btn-primary anim-fade-up delay-1" style="margin-top:24px" onclick="event.preventDefault(); navigate('/network')">
          Our Network <span class="btn-arrow">${arrowSvg()}</span>
        </a>
      </div>
    </section>`;
}

function renderNetwork() {
  const countries = ['Canada','USA','Brazil','Germany','United Kingdom','Japan','Thailand','India','Turkey','United Arab Emirates','Sweden','Saudi Arabia','Nigeria','Kenya','South Africa','China','South Korea','Indonesia','Australia','New Zealand','Mexico','Argentina'];
  return `
    <section class="page-hero page-hero--network">
      <div class="container page-hero-content">
        <div class="page-hero-label anim-fade-up">Network</div>
        <h1 class="anim-fade-up delay-1">Everything,<br>Everywhere,</h1>
        <h2 class="anim-fade-up delay-2" style="font-size:clamp(48px,7vw,90px); letter-spacing:-0.04em; margin-top:60px;">All in<br>One place</h2>
        <p class="page-hero-desc anim-fade-up delay-3">Our global network of in-market experts is ready to lead your research &mdash; wherever your audience is.</p>
      </div>
      <div class="page-hero-illust">${renderNetworkIllustration()}</div>
    </section>
    <section style="padding:80px 0; background:var(--cream);">
      <div class="container">
        <p class="anim-fade-up" style="font-size:18px; line-height:1.7; max-width:700px; color:rgba(44,46,42,0.7); margin-bottom:40px;">At MindMarket, we're more than just a market research agency &mdash; we're your dedicated partner in uncovering the authentic voices that drive innovation and shape tomorrow's success stories. Our global network spans key markets across Europe, the Middle East, Asia, the Americas, and beyond.</p>
      </div>
    </section>
    <section class="network-countries">
      <div class="countries-rail">
        ${[...countries, ...countries].map(c => `<span class="country-pill">${c}</span>`).join('')}
      </div>
    </section>
    <section class="network-features" style="padding:100px 0;">
      <div class="container">
        <h2 style="font-size:clamp(28px,3vw,40px); font-weight:500; letter-spacing:-0.02em; margin-bottom:40px;" class="anim-fade-up">A Unified Network</h2>
        <div class="network-features-grid">
          ${[
            {t:'Local Expertise with Global Perspective', d:'Our teams combine deep cultural understanding with international research excellence, ensuring you receive insights that are both locally authentic and globally relevant.'},
            {t:'Single Point of Contact', d:'No matter how many markets you\'re exploring, you\'ll work with one dedicated project manager who orchestrates your entire multi-market research journey.'},
            {t:'Consistent Methodology', d:'Experience the same rigorous research standards across all markets, delivering comparable insights that inform cohesive international strategies.'},
            {t:'Time Zone Coverage', d:'With offices in London, Dubai, and team members in South America, we\'re aligned with your working hours, ensuring responsive support whenever you need us.'},
          ].map((f, i) => `
            <div class="network-feature anim-fade-up delay-${i+1}">
              <h3>${f.t}</h3>
              <p>${f.d}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function renderAbout() {
  return `
    <section class="page-hero page-hero--about" style="min-height:auto; padding-bottom:40px;">
      <div class="container page-hero-content" style="text-align:center;">
        <div class="page-hero-label anim-fade-up">About Us</div>
        <h1 class="anim-fade-up delay-1" style="font-size:clamp(48px,7vw,90px);">We are<br>MindMarket</h1>
        <p class="anim-fade-up delay-2" style="max-width:600px; margin:20px auto 0; text-align:center; font-size:17px; line-height:1.6; opacity:0.7;">MindMarket is a global qualitative research agency that helps brands connect with real people &mdash; in every market, and on their terms.</p>
        <div class="about-hero-photos anim-fade-up delay-3">
          ${['#c4956a','#8b6f5a','#a67c52','#6b4423','#d4a57b','#8b5e3c'].map((c,i) => `
            <div class="about-photo" style="background:${c}">
              <div class="about-photo-placeholder"></div>
            </div>
          `).join('')}
        </div>
        <div class="about-tabs anim-fade-up delay-4" style="justify-content:center; margin-top:40px; border:none;">
          ${['About','Why Us','Process','Difference','Team'].map((t,i) => `
            <span class="about-tab ${i===0?'active':''}">${t}</span>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="about-section" style="background:var(--cream);">
      <div class="container">
        <p class="anim-fade-up" style="font-size:18px; line-height:1.7; max-width:700px; color:rgba(44,46,42,0.7);">Our mission is to make international research feel simple, efficient, and deeply human. We blend cultural intelligence with operational precision to deliver insights that move business forward. With a lean, expert-led model and a truly global network, we're here to help you make smarter decisions through deep, nuanced understanding.</p>
        <h2 class="anim-fade-up" style="margin-top:80px;">Why Brands Trust MindMarket</h2>
        <p class="anim-fade-up delay-1" style="margin-top:16px; font-size:16px; line-height:1.7; color:rgba(44,46,42,0.7); max-width:700px;">We've built MindMarket around three core principles: clarity, consistency, and care. That starts with your own dedicated project manager, who handles every detail of your study.</p>
        <div class="about-features">
          ${[
            {t:'Single Point of Contact', d:'One dedicated project manager orchestrates your entire multi-market research journey.'},
            {t:'Local Experts, Global Consistency', d:'Deep cultural understanding with international research excellence.'},
            {t:'Better Value, Better Results', d:'Rigorous research standards across all markets, delivering comparable insights.'},
            {t:'Time Zone Coverage', d:'Offices in London, Dubai, and team members in South America for responsive support.'},
          ].map((f, i) => `
            <div class="about-feature anim-fade-up delay-${i+1}">
              <h3>${f.t}</h3>
              <p>${f.d}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="about-section" style="padding:80px 0;">
      <div class="container" style="text-align:center;">
        <h2 class="anim-fade-up" style="font-size:clamp(36px,5vw,60px);">A Process Built<br>Around You</h2>
      </div>
    </section>
    <div class="team-section">
      <div class="container" style="text-align:center;">
        <h2 style="font-size:clamp(28px,3vw,36px); margin-bottom:8px; color:var(--charcoal);" class="anim-fade-up">The People Behind the Insights</h2>
        <div class="team-grid" style="margin-top:40px; text-align:left;">
          ${[
            {name:'Sina Salah', role:'Co-Founder & CEO'},
            {name:'Kais B.H. Salah', role:'Co-Founder & COO'},
            {name:'Nydia Villarce Lombardero', role:'Head of Research'},
          ].map(m => `
            <div class="team-member anim-fade-up">
              <h3>${m.name}</h3>
              <p>${m.role}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;
}

function renderContact() {
  return `
    <section class="contact-section">
      <div class="container">
        <h1 class="contact-title anim-fade-up">Let's Start A<br><span class="wave-underline">Conversation</span></h1>
        <div class="contact-info anim-fade-up delay-1">
          <p>Want to talk sooner?</p>
          <p>&#128197; Book an instant 15-minute call &rarr; <a href="#">Calendly</a></p>
          <p>&#128231; Email us directly &rarr; <a href="mailto:curious@mindmarket.com">curious@mindmarket.com</a></p>
          <p>&#128293; Current availability: 5 project slots for March delivery</p>
        </div>
        <form class="contact-form" onsubmit="event.preventDefault(); alert('Thank you! We\\'ll be in touch.')">
          <div class="form-row">
            <div class="form-group">
              <label>Full Name <span class="required">*</span></label>
              <input type="text" placeholder="e.g. Jane Doe" required>
            </div>
            <div class="form-group">
              <label>Work Email <span class="required">*</span></label>
              <input type="email" placeholder="e.g. jane@example.com" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Company <span class="required">*</span></label>
              <input type="text" placeholder="e.g. Acme Corp" required>
            </div>
            <div class="form-group">
              <label>When do you need results? <span class="required">*</span></label>
              <select required>
                <option value="">Select an option</option>
                <option>Within 2 weeks (Rush delivery available)</option>
                <option>Within a month</option>
                <option>1-3 months</option>
                <option>Just exploring options</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>What type of insights do you need?</label>
            <div class="form-checkboxes">
              ${['Consumer behavior & preferences','Product/concept testing','Brand perception & positioning','User experience research','Market entry insights','Competitive intelligence'].map(opt => `
                <label class="form-checkbox"><input type="checkbox"> ${opt}</label>
              `).join('')}
            </div>
          </div>
          <div class="form-group">
            <label>What's the main challenge you're trying to solve? <span class="required">*</span></label>
            <textarea placeholder="e.g. We need to understand why our product/service isn't resonating in the German market." required></textarea>
          </div>
          <div class="form-submit-row">
            <span class="form-trust">Join 50+ global brands getting better insights, faster</span>
            <button type="submit" class="btn btn-primary">
              Get Your Proposal
              <span class="btn-arrow">${arrowSvg()}</span>
            </button>
          </div>
        </form>
      </div>
    </section>`;
}

// ===== ILLUSTRATION HELPERS =====
function renderHeroIllustration() {
  return `<svg viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px">
    <!-- Ground -->
    <ellipse cx="400" cy="380" rx="350" ry="30" fill="#7CC755" opacity="0.5"/>

    <!-- Person 1 - left -->
    <g transform="translate(150, 120)">
      <ellipse cx="40" cy="200" rx="35" ry="10" fill="rgba(0,0,0,0.05)"/>
      <rect x="20" y="100" width="40" height="80" rx="15" fill="#E8B87E"/>
      <circle cx="40" cy="85" r="28" fill="#E8B87E"/>
      <rect x="10" y="130" width="60" height="60" rx="10" fill="#4A90D9"/>
      <circle cx="40" cy="75" r="12" fill="#333"/>
    </g>

    <!-- Person 2 -->
    <g transform="translate(260, 100)">
      <rect x="15" y="120" width="50" height="80" rx="15" fill="#F5C6A0"/>
      <circle cx="40" cy="100" r="30" fill="#F5C6A0"/>
      <rect x="5" y="140" width="70" height="60" rx="12" fill="#FF705D"/>
      <path d="M20 80 Q40 60 60 80" stroke="#333" stroke-width="8" fill="none" stroke-linecap="round"/>
    </g>

    <!-- Person 3 - center (larger) -->
    <g transform="translate(370, 60)">
      <rect x="10" y="140" width="60" height="90" rx="18" fill="#F0D0B0"/>
      <circle cx="40" cy="115" r="35" fill="#F0D0B0"/>
      <rect x="0" y="160" width="80" height="70" rx="14" fill="#C9A0DC"/>
      <circle cx="40" cy="105" r="15" fill="#333"/>
      <!-- Raised fist -->
      <rect x="65" y="80" width="25" height="50" rx="10" fill="#F0D0B0" transform="rotate(-20, 65, 80)"/>
    </g>

    <!-- Person 4 -->
    <g transform="translate(490, 110)">
      <rect x="15" y="120" width="45" height="75" rx="15" fill="#8B6F5A"/>
      <circle cx="38" cy="100" r="28" fill="#8B6F5A"/>
      <rect x="5" y="140" width="65" height="55" rx="10" fill="#F9D314"/>
      <circle cx="38" cy="88" r="10" fill="#333"/>
    </g>

    <!-- Person 5 - right -->
    <g transform="translate(600, 130)">
      <rect x="15" y="110" width="40" height="70" rx="15" fill="#F5C6A0"/>
      <circle cx="35" cy="95" r="25" fill="#F5C6A0"/>
      <rect x="5" y="130" width="60" height="50" rx="10" fill="#2BA0FF"/>
    </g>

    <!-- Clouds -->
    <g opacity="0.9">
      <rect x="550" y="30" width="100" height="25" rx="12" fill="white"/>
      <circle cx="575" cy="22" r="16" fill="white"/>
      <circle cx="620" cy="18" r="12" fill="white"/>
    </g>
    <g opacity="0.7">
      <rect x="100" y="250" width="80" height="20" rx="10" fill="white"/>
      <circle cx="120" cy="244" r="12" fill="white"/>
    </g>

    <!-- Decorative elements -->
    <circle cx="680" cy="180" r="5" fill="#2BA0FF"/>
    <circle cx="120" cy="150" r="4" fill="#FF705D"/>
    <path d="M700 140 Q710 130 720 140 Q730 150 740 140" stroke="#F9D314" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M80 200 Q90 190 100 200" stroke="#F9D314" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function renderIntroIllustration() {
  return `<svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:400px">
    <circle cx="200" cy="200" r="160" fill="#8ED462" opacity="0.15"/>
    <circle cx="200" cy="200" r="100" fill="#8ED462" opacity="0.2"/>
    <!-- Abstract people shapes -->
    <g transform="translate(120, 100)">
      <circle cx="40" cy="40" r="30" fill="#FF705D" opacity="0.8"/>
      <circle cx="100" cy="60" r="25" fill="#2BA0FF" opacity="0.8"/>
      <circle cx="70" cy="120" r="35" fill="#F9D314" opacity="0.8"/>
      <circle cx="140" cy="130" r="20" fill="#EBC1FF" opacity="0.8"/>
    </g>
  </svg>`;
}

function renderTimelineBackground() {
  return `
    <div class="timeline-path">
      <svg viewBox="0 0 1440 1200" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;position:absolute;top:0;left:0;" preserveAspectRatio="none">
        <!-- Winding green path -->
        <path d="M0 0 L1440 0 L1440 1200 L0 1200Z" fill="#8ED462"/>
        <!-- Darker green hills -->
        <path d="M-50 400 Q200 250 500 380 Q800 500 1100 350 Q1400 200 1500 400 L1500 1200 L-50 1200Z" fill="#7CC755" opacity="0.4"/>
        <path d="M-50 700 Q300 550 600 680 Q900 800 1200 650 Q1500 500 1550 700 L1550 1200 L-50 1200Z" fill="#6BBF3F" opacity="0.3"/>
      </svg>
      <!-- Floating decorative elements -->
      <div class="decor-dot" style="width:12px;height:12px;background:#2BA0FF;top:15%;left:20%;"></div>
      <div class="decor-dot" style="width:8px;height:8px;background:#FF705D;top:25%;right:30%;"></div>
      <div class="decor-dot" style="width:10px;height:10px;background:#F9D314;top:45%;left:15%;"></div>
      <div class="decor-dot" style="width:6px;height:6px;background:#2BA0FF;top:65%;right:20%;"></div>
      <div class="decor-dot" style="width:14px;height:14px;background:#EBC1FF;top:80%;left:25%;"></div>

      <!-- Clouds -->
      <div class="illust-cloud" style="top:10%;right:15%;width:120px;height:30px;"></div>
      <div class="illust-cloud" style="top:35%;left:10%;width:80px;height:24px;"></div>
      <div class="illust-cloud" style="top:60%;right:25%;width:100px;height:28px;"></div>
      <div class="illust-cloud" style="top:85%;left:20%;width:90px;height:26px;"></div>
    </div>`;
}

function renderArticleCard(region, type, title, color) {
  return `
    <div class="article-card anim-fade-up">
      <div class="article-card-image" style="background:${color}20; border-bottom: 3px solid ${color};">
        <div style="width:100%;height:100%;background:linear-gradient(135deg, ${color}30, ${color}10); display:flex; align-items:center; justify-content:center;">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="25" stroke="${color}" stroke-width="2" opacity="0.5"/><circle cx="30" cy="30" r="12" fill="${color}" opacity="0.3"/></svg>
        </div>
      </div>
      <div class="article-card-content">
        <div class="article-card-tags">
          <span class="article-tag tag-region">${region}</span>
          <span class="article-tag tag-type">${type}</span>
        </div>
        <h3 class="article-card-title">${title}</h3>
        <a href="#" class="article-card-link">Read more <span>&rarr;</span></a>
      </div>
    </div>`;
}

function renderBrandsRail(brands) {
  const brandIcons = {
    'Discord': '&#128172;', 'Paypal': '&#128179;', 'Walmart': '&#9733;', 'Moet & Chandon': '&#127863;',
    'Coinbase': '&#9670;', 'Airbnb': '&#127968;', 'Google': 'G', 'Youtube': '&#9654;',
    'Uber': 'U', 'Meta': '&#8734;', 'Citizens Bank': '&#9733;', 'American Express': 'AE',
    'Amazon': 'a', 'WhatsApp': '&#128172;', 'NielsenIQ': 'N', 'HP': 'HP',
    'AnswerLab': 'A', 'Starbucks': '&#9733;'
  };
  const items = [...brands, ...brands].map(b => `
    <div class="brand-item">
      <div class="brand-icon">${brandIcons[b] || b[0]}</div>
      <span>${b}</span>
    </div>
  `).join('');
  return `<div class="brands-rail">${items}</div>`;
}

function renderServiceIllustration() {
  return `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%">
    <g transform="translate(50, 30)">
      <rect x="40" y="80" width="50" height="70" rx="15" fill="#F5C6A0"/>
      <circle cx="65" cy="60" r="30" fill="#F5C6A0"/>
      <rect x="30" y="100" width="70" height="55" rx="12" fill="#2BA0FF"/>
      <circle cx="65" cy="48" r="12" fill="#333"/>
      <!-- Paper planes -->
      <polygon points="160,40 200,55 170,65" fill="white" opacity="0.9"/>
      <polygon points="130,80 160,90 140,100" fill="white" opacity="0.7"/>
    </g>
  </svg>`;
}

function renderMethodIllustration() {
  return `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%">
    <g transform="translate(30, 50)">
      <circle cx="120" cy="80" r="60" fill="#EBC1FF" opacity="0.5"/>
      <circle cx="160" cy="120" r="45" fill="#FF705D" opacity="0.4"/>
      <circle cx="100" cy="140" r="35" fill="#F9D314" opacity="0.5"/>
      <rect x="80" y="170" width="80" height="50" rx="15" fill="#2BA0FF" opacity="0.3"/>
    </g>
  </svg>`;
}

function renderSectorIllustration() {
  return `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%">
    <g transform="translate(50, 50)">
      <circle cx="100" cy="100" r="80" fill="white" opacity="0.15"/>
      <rect x="60" y="60" width="80" height="80" rx="40" fill="white" opacity="0.1" stroke="white" stroke-width="2"/>
      <circle cx="100" cy="50" r="20" fill="white" opacity="0.2"/>
    </g>
  </svg>`;
}

function renderNetworkIllustration() {
  return `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%">
    <circle cx="150" cy="150" r="100" fill="white" opacity="0.15"/>
    <circle cx="150" cy="150" r="60" stroke="white" stroke-width="1" opacity="0.3"/>
    <!-- Globe dots -->
    <circle cx="120" cy="100" r="6" fill="#8ED462"/>
    <circle cx="180" cy="130" r="5" fill="#FF705D"/>
    <circle cx="140" cy="180" r="7" fill="#2BA0FF"/>
    <circle cx="190" cy="170" r="4" fill="#F9D314"/>
    <circle cx="110" cy="150" r="5" fill="white"/>
  </svg>`;
}

function renderDecorativeClouds() {
  return `
    <div class="illust-cloud" style="position:absolute;top:15%;right:10%;width:120px;height:30px;z-index:3;"></div>
    <div class="illust-cloud" style="position:absolute;bottom:25%;left:5%;width:80px;height:22px;z-index:3;"></div>
  `;
}

// ===== SCROLL ANIMATIONS =====
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.anim-fade-up, .timeline-card, .number-card').forEach(el => {
    observer.observe(el);
  });

  // Also immediately show elements that are already in viewport
  setTimeout(() => {
    document.querySelectorAll('.anim-fade-up, .timeline-card, .number-card').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-visible');
      }
    });
  }, 100);
}

// ===== NAV SCROLL BEHAVIOR =====
let lastScroll = 0;
function handleNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  const currentScroll = window.scrollY;

  if (currentScroll > 200 && currentScroll > lastScroll) {
    nav.classList.add('is-hidden');
  } else {
    nav.classList.remove('is-hidden');
  }
  lastScroll = currentScroll;

  // Scroll progress
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = (currentScroll / height) * 100;
    progress.style.width = percentage + '%';
  }
}

function toggleMobileMenu() {
  // Simple toggle for mobile
  const links = document.querySelector('.nav-links');
  if (links) {
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  }
}

// ===== SMOOTH SCROLL (Lenis-like) =====
function initSmoothScroll() {
  // CSS-based smooth scroll is already enabled
  // Add momentum feel with scroll event
  document.documentElement.style.scrollBehavior = 'smooth';
}

// ===== INIT =====
function init() {
  // Show preloader briefly then reveal content
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    if (preloader) preloader.classList.add('is-hidden');
    document.body.classList.add('is-loaded');
  }, 800);

  // Render initial page
  const path = window.location.pathname || '/';
  const normalizedPath = path === '/index.html' ? '/' : path;
  renderPage(normalizedPath);
  updateActiveNav(normalizedPath);

  // Init animations
  setTimeout(initAnimations, 900);

  // Scroll handler
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // Handle back/forward
  window.addEventListener('popstate', () => {
    const path = window.location.pathname || '/';
    renderPage(path);
    updateActiveNav(path);
    initAnimations();
  });

  initSmoothScroll();
}

document.addEventListener('DOMContentLoaded', init);
