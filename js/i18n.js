/* ===================================================
   POR BRAKE - Thai / English i18n
   =================================================== */

(() => {
  const LANG_KEY = 'porbrake-lang';
  const DEFAULT_LANG = 'th';

  const runtimeMessages = {
    th: {
      switchToLight: 'เปลี่ยนเป็นธีมสว่าง',
      switchToDark: 'เปลี่ยนเป็นธีมมืด',
      addToCart: 'เพิ่มในตะกร้าแล้ว!',
      partFallback: 'สินค้า',
      messageSent: '✓ ส่งข้อความแล้ว!',
      sendMessage: '📤 ส่งข้อความ',
      languageLabel: 'ตัวเลือกภาษา'
    },
    en: {
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      addToCart: 'Added to cart!',
      partFallback: 'Part',
      messageSent: '✓ Message Sent!',
      sendMessage: '📤 Send Message',
      languageLabel: 'Language selector'
    }
  };

  function currentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
  }

  function getCurrentLanguage() {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : DEFAULT_LANG;
  }

  function setCurrentLanguage(lang) {
    const safeLang = lang === 'en' ? 'en' : DEFAULT_LANG;
    localStorage.setItem(LANG_KEY, safeLang);
    document.documentElement.lang = safeLang;
    document.documentElement.setAttribute('data-lang', safeLang);
    applyTranslations(safeLang);
  }

  function dataKey(prefix, extra = '') {
    return `${prefix}${extra}`;
  }

  function remember(node, key, value) {
    if (node.dataset[key] === undefined) {
      node.dataset[key] = value ?? '';
    }
  }

  function updateNodes(selector, englishValue, mode = 'html') {
    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length) return;

    const values = Array.isArray(englishValue) ? englishValue : null;
    const lang = getCurrentLanguage();
    const storeKey = dataKey(`i18n${mode.charAt(0).toUpperCase()}${mode.slice(1)}`);

    nodes.forEach((node, index) => {
      const value = values ? values[index] : englishValue;
      if (value === undefined) return;

      if (mode === 'html') {
        remember(node, storeKey, node.innerHTML);
        node.innerHTML = lang === 'en' ? value : node.dataset[storeKey];
      } else {
        remember(node, storeKey, node.textContent);
        node.textContent = lang === 'en' ? value : node.dataset[storeKey];
      }
    });
  }

  function updateAttr(selector, attr, englishValue) {
    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length) return;

    const values = Array.isArray(englishValue) ? englishValue : null;
    const lang = getCurrentLanguage();
    const key = dataKey('i18nAttr', attr.charAt(0).toUpperCase() + attr.slice(1));

    nodes.forEach((node, index) => {
      const value = values ? values[index] : englishValue;
      if (value === undefined) return;
      remember(node, key, node.getAttribute(attr) || '');
      node.setAttribute(attr, lang === 'en' ? value : node.dataset[key]);
    });
  }

  function updateTitle(englishTitle) {
    const key = 'i18nDocumentTitle';
    if (!document.documentElement.dataset[key]) {
      document.documentElement.dataset[key] = document.title;
    }
    document.title = getCurrentLanguage() === 'en' ? englishTitle : document.documentElement.dataset[key];
  }

  function updateMetaDescription(englishText) {
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) return;
    remember(meta, 'i18nAttrContent', meta.getAttribute('content') || '');
    meta.setAttribute('content', getCurrentLanguage() === 'en' ? englishText : meta.dataset.i18nAttrContent);
  }

  function applyCommon() {
    updateAttr('.site-banner', 'aria-label', 'Por Brake - brakes, radiators, clutches, suspension, batteries');
    updateTextCommon();
    updateAttr('.scroll-top', 'aria-label', 'Back to top');
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
      languageSelect.setAttribute('aria-label', runtimeMessages[getCurrentLanguage()].languageLabel);
    }
  }

  function updateTextCommon() {
    updateNodes('.topbar-contact span.hide-sm', '📍 Thanyaburi, Pathum Thani', 'text');
    updateNodes('.banner-headline', 'Brakes, radiators, clutches, suspension, batteries', 'text');
    updateNodes('.banner-slogan', 'One stop... sales and service', 'text');
    updateNodes('.banner-tag-strip .container', 'Cars, motorcycles, industrial machinery, cranes, tractors, forklifts', 'text');
    updateNodes('.navbar .logo-text .tagline', 'POR BRAKE | Brakes, clutches, radiators, suspension', 'text');
    updateNodes('.nav-links a', ['Home', 'Services', 'Auto Parts', 'About Us', 'Contact'], 'text');
    updateNodes('.nav-cta .btn', 'Book Service', 'text');
  }

  function applyIndexPage() {
    updateTitle('Por Brake | Auto Repair & Parts');
    updateMetaDescription('Por Brake - one-stop auto repair center and auto parts store with fast service and fair prices.');

    updateNodes('.hero-badge', '⭐ Serving customers for more than 35 years since 1990', 'text');
    updateNodes('.hero h1', 'Brakes, clutches, radiators<br><span class="highlight">all in one place</span><br>sales and service');
    updateNodes('.hero > .container .hero-content > p', 'Por Brake provides retail and wholesale sales, repair services, and custom work for brakes, clutches, radiators, suspension, batteries, and auto parts for cars and vans. We ship nationwide and focus on quality, honesty, and service from the heart.', 'text');
    updateNodes('.hero-buttons a', ['📅 Book a Service', '🔍 View All Services']);
    updateNodes('.hero-stats .stat-label', ['Years of experience', 'Happy customers', 'Parts in stock', 'Genuine parts'], 'text');

    updateNodes('.hero-card-text strong', [
      'Brake relining for all types',
      'Radiator assembly',
      'Hydraulic & dry clutches',
      'Suspension & batteries'
    ], 'text');
    updateNodes('.hero-card-text span', [
      'Cars, vans, tractors, forklifts, cranes, ATVs and more',
      'Copper, brass, and aluminum in all sizes',
      'Clutch work for all types and models',
      'Genuine parts with nationwide delivery'
    ], 'text');

    updateNodes('.trust-bar .marquee-item', [
      '✅ 100% genuine parts', '🏆 Professional technicians', '🔧 90-day service warranty',
      '💰 Fair pricing', '⏱ Fast service', '🚗 All brands supported', '📞 Free consultation every day',
      '✅ 100% genuine parts', '🏆 Professional technicians', '🔧 90-day service warranty',
      '💰 Fair pricing', '⏱ Fast service', '🚗 All brands supported', '📞 Free consultation every day'
    ], 'text');

    updateNodes('.services-section .badge', 'Our Services', 'text');
    updateNodes('.services-section .section-title', 'Complete <span>Auto Services</span>');
    updateNodes('.services-section .section-subtitle', 'Handled by skilled technicians with modern equipment and service warranty on every job.', 'text');
    updateNodes('.services-grid .service-card h3', [
      'Brake relining for all types', 'Radiator assembly', 'Hydraulic & dry clutches', 'Suspension & shock absorbers',
      'Batteries', 'Car & van parts', 'Industrial machinery', 'Nationwide delivery'
    ], 'text');
    updateNodes('.services-grid .service-card p', [
      'Brake relining for all types: cars, vans, tractors, forklifts, cranes, golf carts, ATVs, hoists, lawn mowers, and industrial machines.',
      'Copper, brass, and aluminum radiators in all sizes for cars, vans, and industrial equipment.',
      'Hydraulic and dry clutch services for cars, vans, and all types of machinery.',
      'Sales and repair for suspension systems, shocks, springs, ball joints, and rubber bushings for all car and van models.',
      'Batteries in all brands and sizes for cars, vans, motorcycles, and machinery.',
      'Parts for all cars and vans, retail and wholesale, with nationwide shipping.',
      'Brake relining and parts for factories, heavy machinery, cranes, tractors, and forklifts.',
      'Products delivered nationwide by motorcycle courier and transport services, fast and safe.'
    ], 'text');
    updateNodes('.services-grid .service-card .service-price', [
      'Ask for price', 'Ask for price', 'Ask for price', 'Ask for price',
      'Ask for price', 'Ask for price', 'Ask for price', 'Nationwide shipping'
    ], 'text');
    updateNodes('.services-section .btn.btn-outline', 'View all services →');

    updateNodes('.parts-section .badge', 'Auto Parts', 'text');
    updateNodes('.parts-section .section-title', 'High-quality <span>genuine parts</span>');
    updateNodes('.parts-section .section-subtitle', 'More than 5,000 ready-to-ship items, guaranteed quality on every piece.', 'text');
    updateNodes('.parts-section .filter-btn', ['All', 'Brake System', 'Suspension', 'Engine', 'Electrical', 'Filters'], 'text');
    updateNodes('.parts-section .part-cat', ['Brake System', 'Brake System', 'Suspension', 'Engine', 'Electrical', 'Filters', 'Suspension', 'Filters'], 'text');
    updateNodes('.parts-section .part-name', [
      'Brembo Front Brake Pads', 'Honda Civic Front Brake Disc', 'KYB Excel-G Front Shock', 'Toyota Timing Belt',
      'Yuasa 75Ah Battery', 'K&N Performance Air Filter', 'Moog Lower Control Arm Ball Joint', 'Bosch Oil Filter'
    ], 'text');
    updateNodes('.parts-section .part-badge', ['bestseller', 'new', '15% off'], 'text');
    updateAttr('.parts-section .part-add', 'title', 'Add to cart');
    updateNodes('.parts-section > .container > div:last-child .btn.btn-primary', 'View all parts →');

    updateNodes('.why-section .badge', 'Why Choose Us', 'text');
    updateNodes('.why-section .section-title', 'Founded in 1990 <span>serving for 35+ years</span>');
    updateNodes('.why-section .section-subtitle', 'Quality first, honest service, and trusted by customers for decades.', 'text');
    updateNodes('.why-overlay-badge span:last-child', 'Years of experience', 'text');
    updateNodes('.why-item-text strong', [
      'Serving for more than 35 years since 1990',
      'Brake specialists',
      'Great prices for retail and wholesale',
      'Nationwide delivery',
      'Quality, honesty, and service from the heart'
    ], 'text');
    updateNodes('.why-item-text span', [
      'Long experience, trusted referrals, and a 4.8/5 customer rating.',
      'Brake relining for cars, vans, industrial machinery, forklifts, cranes, and tractors.',
      'Retail and wholesale at fair prices with real brake expertise and honest recommendations.',
      'Products shipped nationwide through courier and freight services, fast and safe.',
      'We tell you what should be changed and what can still be used. No dishonest upselling.'
    ], 'text');

    updateNodes('.brands-title', 'Leading genuine brands we carry', 'text');

    updateNodes('.testimonials-section .badge', 'Customer Reviews', 'text');
    updateNodes('.testimonials-section .section-title', 'What our <span>customers say</span>');
    updateNodes('.testimonials-section .section-subtitle', 'The trust of more than 8,500 customers keeps us improving every day.', 'text');
    updateNodes('.testimonial-text', [
      '"Brake repair was very fast. The technician explained the issue clearly, the price matched the quote, and there were no hidden charges. Very impressed and will definitely come back."',
      '"I came in for suspension work and they found issues that other shops never mentioned. Everything was fixed and the car drives much better now. Fair pricing and highly recommended."',
      '"I bought a full brake parts set. It was much cheaper than the dealership with the same quality, plus a warranty card. Great service and fast shipping."',
      '"My car A/C failed suddenly. This shop gave great advice over the phone, arranged a quick appointment, and fixed the issue within the same day. Glad I found this place."',
      '"I have been a regular customer for 5 years. The technicians are honest and never push unnecessary repairs. Fair prices and a clean shop. Very satisfied."',
      '"Ordering parts online was easy and fast. The packaging was secure, everything was 100% genuine, and the price was better than anywhere else I had bought from before."'
    ], 'text');

    updateNodes('.cta-text h2', 'Free consultation on brakes, clutches, and radiators!', 'text');
    updateNodes('.cta-text p', 'Call Hia Por directly or order via Line: auntieanns', 'text');
    updateNodes('.cta-actions a', ['📅 Book a Service', '📞 088-881-1260']);

    updateNodes('.footer-about .logo-text .tagline', 'POR BRAKE | Founded in 1990', 'text');
    updateNodes('.footer-about > p', 'Por Brake offers retail and wholesale sales, repair services, and custom work for brakes, clutches, radiators, suspension, batteries, car and van parts, with nationwide delivery. Quality, honesty, and heartfelt service.', 'text');
    updateNodes('.footer-col h4', ['Services', 'Quick Links', 'Contact Us'], 'text');
    updateNodes('.footer-col:nth-of-type(1) .footer-links a', ['Brake repair', 'Suspension repair', 'Engine repair', 'Car A/C service', 'Oil change', 'Vehicle inspection'], 'text');
    updateNodes('.footer-col:nth-of-type(2) .footer-links a', ['Home', 'Auto Parts', 'About Us', 'Contact', 'Book Service'], 'text');
    updateNodes('.footer-contact-item .contact-detail strong', ['Address', 'Phone', 'Email', 'Line & Messenger'], 'text');
    updateNodes('.footer-bottom > p', '© 2026 Por Brake. Founded in 1990 | <a href="#">Privacy Policy</a>');
    updateNodes('.footer-bottom-links a', ['Privacy Policy', 'Terms of Use', 'Contact'], 'text');
    updateNodes('.toast-text strong', runtimeMessages.en.addToCart, 'text');
  }

  function applyServicesPage() {
    updateTitle('Auto Repair Services | Por Brake');
    updateMetaDescription('Complete auto repair services by Por Brake with professional technicians and a 90-day workmanship warranty.');

    updateNodes('.page-hero .breadcrumb a', 'Home', 'text');
    updateNodes('.page-hero .breadcrumb span:last-child', 'Auto Repair Services', 'text');
    updateNodes('.page-hero h1', 'Repair and custom work for <span class="text-orange">all types</span>');
    updateNodes('.page-hero p', 'Brakes, clutches, radiators, suspension, batteries, and parts for cars and vans, with nationwide delivery.', 'text');
    updateNodes('div[style*="position:sticky"] .filter-btn', [
      '🛞 Brake System', '🔩 Suspension', '⚙️ Engine', '❄️ A/C System', '⚡ Electrical', '🛢️ Oil Change', '🔍 Inspection'
    ]);

    updateNodes('#brake .badge', '🛞 Brake System', 'text');
    updateNodes('#brake .section-title', 'Brake <span>Services</span>');
    updateNodes('#suspension .badge', '🔩 Suspension', 'text');
    updateNodes('#suspension .section-title', 'Suspension <span>Services</span>');
    updateNodes('#engine .badge', '⚙️ Engine', 'text');
    updateNodes('#engine .section-title', 'Engine <span>Services</span>');
    updateNodes('#aircon .badge', '❄️ A/C System', 'text');
    updateNodes('#aircon .section-title', 'A/C <span>Services</span>');
    updateNodes('#electrical .badge', '⚡ Electrical', 'text');
    updateNodes('#electrical .section-title', 'Electrical <span>Services</span>');
    updateNodes('#oilchange .badge', '🛢️ Oil Change', 'text');
    updateNodes('#oilchange .section-title', 'Oil Change <span>Services</span>');
    updateNodes('#inspection .badge', '🔍 Vehicle Inspection', 'text');
    updateNodes('#inspection .section-title', 'Inspection <span>Services</span>');

    updateNodes('.service-detail-body h3', [
      'Front and rear brake pad replacement', 'Brake disc replacement / resurfacing', 'Brake fluid change & master cylinder repair',
      'Shock absorber & spring replacement', 'Ball joint, control arm & bushing replacement', 'Wheel alignment & balancing',
      'Engine overhaul', 'Timing belt replacement',
      'A/C recharge & cleaning', 'A/C compressor repair',
      'Battery replacement & charging system check', 'General electrical repair',
      'Engine oil + filter change', 'Transmission & power steering fluid change',
      '100-point vehicle inspection'
    ], 'text');
    updateNodes('.service-detail-body p', [
      'Brake pad replacement for all brands, including brake disc thickness inspection and full brake system adjustment.',
      'New brake disc replacement or resurfacing of existing discs for a smooth finish and reduced vibration.',
      'Scheduled brake fluid changes and brake pump repair to restore safe brake pressure.',
      'Shock and spring replacement for all major brands with wheel alignment after repair.',
      'Inspection and replacement of ball joints, tie rod ends, and rubber bushings to reduce vibration and noise.',
      'Digital alignment with toe, camber, caster, and wheel balancing for all four wheels.',
      'Complete engine teardown and cleaning, with seal, piston ring, and valve replacement plus post-repair testing.',
      'Timing belt and related component replacement at the recommended interval to prevent major engine damage.',
      'R134a recharge, condenser and evaporator cleaning, and antibacterial treatment.',
      'Compressor repair or replacement for weak cooling, noise, or reduced system performance.',
      'Battery replacement for all brands plus inspection and repair of alternators and starter motors.',
      'Electrical troubleshooting for leaks, broken wires, blown fuses, lighting, and signal systems.',
      'Oil changes for all grades including 0W-20, 5W-30, 5W-40, and 10W-30 with oil filter replacement.',
      'Automatic/manual transmission fluid, power steering fluid, and differential oil replacement.',
      'Thorough 100-point inspection with a detailed report and maintenance recommendations.'
    ], 'text');
    updateNodes('.service-detail-price .from', 'Starting at', 'text');
    updateNodes('.service-detail-price a', [
      'Book Now', 'Book Now', 'Book Now', 'Book Now', 'Book Now', 'Book Now', 'Inquire', 'Book Now',
      'Book Now', 'Inquire', 'Book Now', 'Book Now', 'Book Now', 'Book Now', 'Book Now'
    ], 'text');

    updateNodes('.cta-text h2', 'Not sure what is wrong with your car?', 'text');
    updateNodes('.cta-text p', 'Call for a free consultation or book an inspection with our expert technicians.', 'text');
    updateNodes('.cta-actions a', ['📅 Book Inspection', '📞 Free Consultation']);

    updateNodes('.footer-about .logo-text .tagline', 'POR BRAKE | Founded in 1990', 'text');
    updateNodes('.footer-about > p', 'Retail and wholesale sales, repair services, and custom work for brakes, clutches, radiators, suspension, and batteries.', 'text');
    updateNodes('.footer-col h4', ['Services', 'Quick Links', 'Contact Us'], 'text');
    updateNodes('.footer-col:nth-of-type(1) .footer-links a', ['Brake repair', 'Suspension repair', 'Engine repair', 'A/C service', 'Oil change', 'Vehicle inspection'], 'text');
    updateNodes('.footer-col:nth-of-type(2) .footer-links a', ['Home', 'Auto Parts', 'About Us', 'Contact'], 'text');
    updateNodes('.footer-contact-item .contact-detail strong', ['Phone', 'Address'], 'text');
    updateNodes('.footer-bottom > p', '© 2026 Por Brake. All rights reserved.', 'text');
    updateNodes('.footer-bottom-links a', ['Privacy Policy', 'Contact'], 'text');
  }

  function applyPartsPage() {
    updateTitle('Auto Parts | Por Brake');
    updateMetaDescription('Genuine auto parts for every major brand, with more than 5,000 items, fast shipping, and great prices from Por Brake.');

    updateNodes('.page-hero .breadcrumb a', 'Home', 'text');
    updateNodes('.page-hero .breadcrumb span:last-child', 'Auto Parts', 'text');
    updateNodes('.page-hero h1', 'Genuine <span class="text-orange">auto parts for all brands</span>');
    updateNodes('.page-hero p', 'More than 5,000 items with guaranteed quality and ready to ship.', 'text');

    updateAttr('#partsSearch', 'placeholder', 'Search parts...');
    updateNodes('.parts-toolbar span[style*="font-size:0.85rem"]', 'Showing all 48 items', 'text');
    updateNodes('.sort-select option', ['Sort by: Recommended', 'Price: Low to High', 'Price: High to Low', 'Best Selling', 'Newest'], 'text');
    updateNodes('.parts-page-section .parts-filter .filter-btn', ['All', '🛞 Brake System', '🔩 Suspension', '⚙️ Engine', '⚡ Electrical', '🌀 Filters', '💧 Cooling', '💨 Exhaust']);
    updateNodes('.sidebar-section h4', ['Categories', 'Vehicle Brand', 'Price Range', 'Parts Brands'], 'text');
    updateNodes('.sidebar-section:nth-of-type(1) .sidebar-list label span', [
      'Brake System <span class="count">12</span>', 'Suspension <span class="count">9</span>', 'Engine <span class="count">8</span>',
      'Electrical <span class="count">7</span>', 'Filters <span class="count">6</span>', 'Cooling <span class="count">4</span>', 'Exhaust <span class="count">2</span>'
    ]);
    updateNodes('.sidebar-section:nth-of-type(3) .price-values span:first-child', '฿0', 'text');

    updateNodes('.parts-grid .part-cat', [
      'Brake System', 'Brake System', 'Brake System', 'Brake System', 'Suspension', 'Suspension', 'Suspension',
      'Engine', 'Engine', 'Engine', 'Electrical', 'Electrical', 'Electrical', 'Filters', 'Filters', 'Filters',
      'Cooling', 'Cooling', 'Exhaust'
    ], 'text');
    updateNodes('.parts-grid .part-name', [
      'Brembo Front Brake Pads P28 Series', 'Brembo Rear Brake Pads P28 Series', 'Honda Civic Gen10 Front Brake Disc', 'Bosch DOT4 Brake Fluid',
      'KYB Excel-G Front Shock for Toyota', 'KYB Excel-G Rear Shock for Honda', 'Moog Lower Control Arm Ball Joint for Toyota',
      'Toyota 2JZ Timing Belt', 'NGK Iridium Spark Plug', 'Honda K-Series Water Pump',
      'Yuasa 75Ah Battery', 'Panasonic 55Ah Battery', 'Osram H7 LED Headlight Bulb',
      'K&N Performance Air Filter', 'Bosch Oil Filter', 'Toyota PM2.5 Cabin Filter',
      'Koyo Radiator for Honda Accord', 'Toyota Vios Radiator Fan', 'Stainless Exhaust for Honda City'
    ], 'text');
    updateNodes('.parts-grid .part-badge', ['bestseller', 'new', 'bestseller', '15% off', 'new'], 'text');
    updateAttr('.parts-grid .part-add', 'title', 'Add to cart');
    updateNodes('.parts-page-section [style*="justify-content:center"] .btn', ['‹ Previous', '1', '2', '3', 'Next ›']);
    updateNodes('.toast-text strong', runtimeMessages.en.addToCart, 'text');

    updateNodes('.footer-about .logo-text .tagline', 'POR BRAKE | Founded in 1990', 'text');
    updateNodes('.footer-about > p', 'Brakes, clutches, radiators, suspension, and battery parts delivered nationwide, fast and safe.', 'text');
    updateNodes('.footer-col h4', ['Parts Categories', 'Quick Links', 'Order Contact'], 'text');
    updateNodes('.footer-col:nth-of-type(1) .footer-links a', ['Brake System', 'Suspension', 'Engine', 'Electrical', 'Filters'], 'text');
    updateNodes('.footer-col:nth-of-type(2) .footer-links a', ['Home', 'Services', 'About Us', 'Contact'], 'text');
    updateNodes('.footer-contact-item .contact-detail strong', ['Order by phone', 'Line ID'], 'text');
    updateNodes('.footer-bottom > p', '© 2026 Por Brake. All rights reserved.', 'text');
    updateNodes('.footer-bottom-links a', ['Return Policy', 'Contact'], 'text');
  }

  function applyAboutPage() {
    updateTitle('About Us | Por Brake');
    updateMetaDescription('About Por Brake, an auto repair and parts shop with decades of experience and trusted service.');

    updateNodes('.page-hero .breadcrumb a', 'Home', 'text');
    updateNodes('.page-hero .breadcrumb span:last-child', 'About Us', 'text');
    updateNodes('.page-hero h1', 'About <span class="text-orange">Por Brake</span>');
    updateNodes('.page-hero p', 'Retail and wholesale sales plus brake, clutch, radiator, and suspension service with quality and honesty for more than 35 years.', 'text');

    updateNodes('.about-exp-badge span:last-child', 'Years of experience', 'text');
    updateNodes('.about-content .badge', 'Our Story', 'text');
    updateNodes('.about-content h2', 'Por Brake <span>Founded in 1990<br>Serving customers for 35+ years</span>');
    updateNodes('.about-content p', [
      'Por Brake was founded in 1990 and is located at 28 Soi Phahonyothin 119, Prachathipat, Thanyaburi, Pathum Thani, near Makro Rangsit.',
      'We offer retail and wholesale sales, repair services, and custom work for brakes, clutches, radiators, suspension, batteries, and parts for cars and vans, with nationwide delivery and strong customer trust.',
      'Hia Por truly understands brakes and takes care of every customer honestly. If something should be replaced, we say so. If it can still be used, we say that too.'
    ], 'text');
    updateNodes('.about-checklist li', [
      '<span class="check-icon">✅</span> Brake relining for all types and conditions',
      '<span class="check-icon">✅</span> Copper, brass, and aluminum radiator assembly',
      '<span class="check-icon">✅</span> Hydraulic and dry clutch work for all types',
      '<span class="check-icon">✅</span> Parts for cars, vans, motorcycles, and machinery',
      '<span class="check-icon">✅</span> Fast and safe nationwide delivery'
    ]);
    updateNodes('.about-content .btn.btn-primary', '📞 Contact Us');

    updateNodes('div[style*="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))"] > div > div:last-child', [
      'Years of experience (since 1990)', 'Happy customers', 'Expert technicians', 'Parts in stock', 'Warranty days'
    ], 'text');

    updateNodes('.team-section .badge', 'Our Team', 'text');
    updateNodes('.team-section .section-title', 'Professional <span>Technicians</span>');
    updateNodes('.team-section .section-subtitle', 'Experienced technicians with hands-on expertise ready to take care of your vehicle.', 'text');
    updateNodes('.team-info h3', ['Hia Por', 'Ann (Jenjira)', 'Specialist Technician Team', 'Radiator Assembly Team'], 'text');
    updateNodes('.team-info .role', [
      'Owner & brake specialist', 'Inventory manager & order support', 'Brake relining & suspension technicians', 'Radiator assembly technicians'
    ], 'text');
    updateNodes('.team-info p', [
      'More than 35 years of experience with deep brake expertise and friendly service.',
      'Manages parts inventory, customer orders, and consultation.',
      'Hands-on technicians with at least 10 years of direct experience.',
      'Specialists in copper, brass, and aluminum radiator assembly.'
    ], 'text');

    updateNodes('section[style*="padding:60px 0; background:var(--dark);"] .badge', 'Certifications', 'text');
    updateNodes('section[style*="padding:60px 0; background:var(--dark);"] .section-title', 'Standards & <span>Certifications</span>');
    updateNodes('section[style*="padding:60px 0; background:var(--dark);"] h3', ['ISO 9001:2015', 'Toyota Certified', 'Honda Authorized', 'Brembo Partner'], 'text');
    updateNodes('section[style*="padding:60px 0; background:var(--dark);"] p', [
      'International-standard quality management system',
      'Completed training to Toyota Thailand standards',
      'Service center recognized by Honda',
      'Official Brembo parts partner'
    ], 'text');

    updateNodes('.cta-text h2', 'Ready to take care of your car', 'text');
    updateNodes('.cta-text p', 'Contact us today to book a service or ask for more information.', 'text');
    updateNodes('.cta-actions a', ['📅 Book a Service', '📞 088-881-1260']);

    updateNodes('.footer-about .logo-text .tagline', 'POR BRAKE | Founded in 1990', 'text');
    updateNodes('.footer-about > p', 'Retail and wholesale sales, repair services, and custom work for brakes, clutches, radiators, suspension, and auto parts for cars and vans.', 'text');
    updateNodes('.footer-col h4', ['Services', 'Quick Links', 'Contact Us'], 'text');
    updateNodes('.footer-col:nth-of-type(1) .footer-links a', ['Brake repair', 'Suspension repair', 'Engine repair', 'Oil change'], 'text');
    updateNodes('.footer-col:nth-of-type(2) .footer-links a', ['Home', 'Auto Parts', 'About Us', 'Contact'], 'text');
    updateNodes('.footer-contact-item .contact-detail strong', ['Phone', 'Address'], 'text');
    updateNodes('.footer-bottom > p', '© 2026 Por Brake. All rights reserved.', 'text');
    updateNodes('.footer-bottom-links a', ['Privacy Policy', 'Contact'], 'text');
  }

  function applyContactPage() {
    updateTitle('Contact Us | Por Brake');
    updateMetaDescription('Contact Por Brake to book auto service, ask about parts, or get help with brakes, clutches, and radiators.');

    updateNodes('.page-hero .breadcrumb a', 'Home', 'text');
    updateNodes('.page-hero .breadcrumb span:last-child', 'Contact', 'text');
    updateNodes('.page-hero h1', 'Contact <span class="text-orange">Por Brake</span>');
    updateNodes('.page-hero p', 'Order parts, ask for prices, or consult us about brakes, clutches, and radiators.', 'text');

    updateNodes('.contact-card-text h4', ['Shop Address', 'Phone & Line', 'Business Hours', 'Other Channels'], 'text');
    updateNodes('.contact-card:nth-of-type(1) .contact-card-text > p', '28 Soi Phahonyothin 119<br>Prachathipat, Thanyaburi<br>Pathum Thani 12130<br>(Rangsit area, near Makro Rangsit)');
    updateNodes('.contact-card:nth-of-type(2) .contact-card-text > p', '<a href="tel:+66888811260" style="color:var(--primary); font-size:1.1rem; font-weight:700; display:block; margin-bottom:4px;">088-881-1260</a><a href="tel:+66827044349" style="color:var(--text-muted);">082-704-4349 (orders)</a>');
    updateNodes('.contact-card-text a[href*="google.com/maps/search"]', '🗺 Open in Google Maps →');
    updateNodes('.contact-card:nth-of-type(2) p[style*="margin-top:8px;"]', 'Line ID: <strong style="color:var(--primary);">auntieanns</strong>');
    updateNodes('.hours-table tr td:first-child', ['Monday – Friday', 'Saturday', 'Sunday', 'Public Holidays'], 'text');
    updateNodes('.hours-table tr td:last-child', ['08:00 – 18:00', '08:00 – 17:00', '09:00 – 15:00', 'Closed'], 'text');
    updateNodes('.contact-card:nth-of-type(3) p[style*="background:rgba(255,107,0,0.1)"]', '⚡ Emergency after hours: call 081-234-5678');

    updateNodes('.contact-form-card h3', '📩 Send us a message', 'text');
    updateNodes('.contact-form-card > p', 'Fill out the form below and we will contact you back within 2-4 hours during business hours.', 'text');
    updateNodes('.form-group label', [
      'Full Name *', 'Phone Number *', 'Email', 'Vehicle Brand', 'Service Type *', 'Preferred Appointment Date', 'Issue Details / Message *'
    ], 'text');
    updateAttr('.form-group input[type="text"]', 'placeholder', 'Enter your name');
    updateAttr('.form-group input[type="tel"]', 'placeholder', '08x-xxx-xxxx');
    updateAttr('.form-group input[type="email"]', 'placeholder', 'email@example.com');
    updateNodes('.form-group select:not([required]) option', ['-- Select Brand --', 'Toyota', 'Honda', 'Isuzu', 'Nissan', 'Mazda', 'Mitsubishi', 'Ford', 'BMW', 'Mercedes-Benz', 'Other'], 'text');
    updateNodes('.form-group select[required] option', ['-- Select Service --', 'Book Service', 'Brake Repair', 'Suspension Repair', 'Engine Repair', 'Car A/C Service', 'Oil Change', 'Parts Inquiry', 'Vehicle Inspection', 'Other'], 'text');
    updateAttr('.form-group textarea', 'placeholder', 'Briefly describe the symptoms or issue with your vehicle...');
    updateNodes('.contact-form-card button[type="submit"]', runtimeMessages.en.sendMessage);

    updateNodes('section[style*="padding:0 0 50px"] .section-title', 'Payment <span>Method</span>');
    updateNodes('section[style*="padding:0 0 50px"] p[style*="margin-bottom:20px"]', 'Products are shipped after payment is completed and confirmed.', 'text');
    updateNodes('section[style*="padding:0 0 50px"] div[style*="color:var(--white); font-weight:600; font-size:0.9rem; margin-bottom:2px;"]', 'Siam Commercial Bank Public Company Limited', 'text');
    updateNodes('section[style*="padding:0 0 50px"] div[style*="color:var(--text-muted); font-size:0.82rem;"]', 'Future Park Rangsit Branch | Savings Account', 'text');
    updateNodes('section[style*="padding:0 0 50px"] div[style*="color:var(--text-muted); font-size:0.78rem;"]', 'Jenjira Kitsamanmit', 'text');
    updateNodes('section[style*="padding:0 0 50px"] p[style*="margin-top:14px"]', 'After transfer, send your payment slip via Line: auntieanns or Messenger: porbrake', 'text');

    updateNodes('.map-section .section-title', 'Our <span>Location</span>');
    updateAttr('.map-frame', 'title', 'Por Brake location');
    updateNodes('.map-section .btn.btn-primary', '🗺 Open in Google Maps');

    updateNodes('section[style*="padding:60px 0; background:var(--dark2)"] .badge', 'FAQ', 'text');
    updateNodes('section[style*="padding:60px 0; background:var(--dark2)"] .section-title', 'Frequently Asked <span>Questions</span>');
    updateNodes('details summary', [
      'Do I need to book in advance?<span style="color:var(--primary); font-size:1.2rem;">+</span>',
      'How long is the repair warranty?<span style="color:var(--primary); font-size:1.2rem;">+</span>',
      'How long does a repair take?<span style="color:var(--primary); font-size:1.2rem;">+</span>',
      'Which payment methods do you accept?<span style="color:var(--primary); font-size:1.2rem;">+</span>',
      'Do you provide vehicle pick-up and drop-off?<span style="color:var(--primary); font-size:1.2rem;">+</span>'
    ]);
    updateNodes('details p', [
      'We recommend booking in advance to reduce waiting time. However, we can still accept urgent work if a service slot is available. Please call us directly.',
      'All repair work comes with a 90-day warranty. If there is an issue caused by our repair within 90 days, we will fix it at no extra charge.',
      'The timing depends on the job. Brake pad replacement takes about 1-2 hours, while an oil change takes 30-45 minutes. Larger jobs may take 1-3 days. We always inform you before starting.',
      'We accept cash, bank transfer, PromptPay, and credit/debit cards (Visa and Mastercard) with no extra fees.',
      'Yes, we provide pick-up and drop-off service in Bangkok for larger repair jobs (minimum 3,000 THB). Please contact us for supported areas.'
    ], 'text');

    updateNodes('.footer-about .logo-text .tagline', 'POR BRAKE | Founded in 1990', 'text');
    updateNodes('.footer-about > p', 'Retail and wholesale sales, repair services, and custom work for brakes, clutches, radiators, suspension, and batteries.', 'text');
    updateNodes('.footer-col h4', ['Services', 'Quick Links', 'Contact Us'], 'text');
    updateNodes('.footer-col:nth-of-type(1) .footer-links a', ['Brake repair', 'Suspension repair', 'Engine repair', 'Oil change'], 'text');
    updateNodes('.footer-col:nth-of-type(2) .footer-links a', ['Home', 'Auto Parts', 'About Us', 'Contact'], 'text');
    updateNodes('.footer-contact-item .contact-detail strong', ['Address', 'Phone', 'Contact Channels'], 'text');
    updateNodes('.footer-bottom > p', '© 2026 Por Brake. All rights reserved.', 'text');
    updateNodes('.footer-bottom-links a', ['Privacy Policy', 'Terms of Use'], 'text');
  }

  function applyPageTranslations() {
    switch (currentPage()) {
      case 'index.html':
        applyIndexPage();
        break;
      case 'services.html':
        applyServicesPage();
        break;
      case 'parts.html':
        applyPartsPage();
        break;
      case 'about.html':
        applyAboutPage();
        break;
      case 'contact.html':
        applyContactPage();
        break;
      default:
        break;
    }
  }

  function syncLanguageSelector() {
    const select = document.getElementById('languageSelect');
    if (!select) return;
    select.value = getCurrentLanguage();
  }

  function applyTranslations() {
    applyCommon();
    applyPageTranslations();
    syncLanguageSelector();
    document.dispatchEvent(new CustomEvent('porbrake:languagechange', { detail: { lang: getCurrentLanguage() } }));
  }

  function initLanguageSelector() {
    const select = document.getElementById('languageSelect');
    if (!select) return;
    select.value = getCurrentLanguage();
    select.addEventListener('change', (event) => {
      setCurrentLanguage(event.target.value);
    });
  }

  function init() {
    initLanguageSelector();
    applyTranslations();
  }

  window.PorBrakeI18n = {
    getCurrentLanguage,
    setCurrentLanguage,
    messages: runtimeMessages,
    t(key) {
      const lang = getCurrentLanguage();
      return runtimeMessages[lang]?.[key] || runtimeMessages.th[key] || '';
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
