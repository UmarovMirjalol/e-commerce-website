/**
 * JERSEY WORLD - Main Application Logic
 * Premium Streetwear Football Catalog (SPA Router & Renderer)
 */

// Global State
let globalProducts = [];
let selectedSize = 'M'; // Default selected size
let currentLang = localStorage.getItem('jw_language') || 'en';

// Translation Dictionary
const TRANSLATIONS = {
  en: {
    // Navigation
    home: "Home",
    shop: "Shop",
    mystery_drops: "Mystery Drops",
    shop_all: "Shop All",
    jerseys: "Jerseys",
    join_telegram: "Join Our Telegram",
    lang_title: "Language / Язык / Til",
    
    // Hero Section
    hero_curated: "Curated Streetwear",
    hero_title: "Rule The Streets.<br>Wear The Best.",
    hero_desc: "Premium streetwear-inspired jerseys and exclusive mystery box drops. Made for fashion enthusiasts, verified on the pitch.",
    hero_btn_shop: "Shop Collection",
    hero_btn_mystery: "Mystery Drops",
    
    // Ticker
    ticker_streetwear: "JERSEY WORLD STREETWEAR",
    ticker_embroidery: "PREMIUM QUALITY EMBROIDERY",
    ticker_mystery: "MYSTERY DROPS CRATED WEEKLY",
    ticker_telegram: "ORDER VIA TELEGRAM SECURELY",
    ticker_shipping: "FAST WORLDWIDE DISPATCH",
    
    // Best Sellers
    best_sellers: "Best Sellers",
    best_sellers_sub: "Highly sought-after drops voted by the community",
    view_all: "View All",
    
    // Mystery Banner
    mystery_banner_badge: "Limited Mystery Drop",
    mystery_banner_title: "Double Jersey<br>Mystery Boxes",
    mystery_banner_desc: "Unbox 2 premium soccer jerseys from top-flight European clubs. Curated styles featuring premium embroidery, official sponsor detailing, and high streetwear aesthetics.",
    mystery_banner_btn: "Unlock Mystery Box",
    
    // Value Props
    val_fabric_title: "Premium Fabric",
    val_fabric_desc: "Each kit features heavy textured weave, dense gold/crest embroidery, and authentic streetwear draping.",
    val_order_title: "Instant Ordering",
    val_order_desc: "No tedious cart pages. Tap BUY to discuss sizes and finalize your order directly with us on Telegram.",
    val_ship_title: "Worldwide Dispatch",
    val_ship_desc: "Packed and shipped securely in bespoke Jersey World mailing bags with full international tracking.",
    
    // Shop
    shop_title: "Streetwear Catalogue",
    search_placeholder: "Search kits, clubs, mystery collections...",
    filter_all: "All Drops",
    filter_jerseys: "Jerseys",
    filter_mystery: "Mystery Boxes",
    sort_default: "Sort: Default",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    no_drops_found: "No Drops Found",
    no_drops_desc: "We couldn't find anything matching your search. Try adjusting filters or search terms.",
    reset_filters: "Reset Filters",
    
    // Product Detail
    back_to_collection: "Back to Collection",
    product_story: "Product Story",
    select_size: "Select Size",
    size_guide: "Size Guide",
    buy_on_telegram: "Buy on Telegram",
    telegram_notice: "Chat opens in Telegram to confirm sizing and shipping details",
    order_template: "Hello, I'd like to order the \"{name}\" in Size {size}. Is it available?",
    size_guide_alert: "Jersey World Sizing Guide:\n\nS: Chest 36-38in | Length 27in\nM: Chest 38-40in | Length 28in\nL: Chest 40-42in | Length 29in\nXL: Chest 42-44in | Length 30in\nXXL: Chest 44-46in | Length 31in\n\n*All jerseys are standard slim athletic fit. If you prefer a loose streetwear vibe, we recommend ordering one size up.",
    
    // Footer
    footer_tagline: "Premium streetwear-inspired football kits & vintage mystery drops. Tailored for style, worn on the streets.",
    support: "Support",
    order_on_telegram: "Order on Telegram",
    faqs: "FAQs",
    terms: "Terms of Service",
    copyright: "© 2026 Jersey World. Built for football enthusiasts. Dynamic content driven by products.json.",
  },
  ru: {
    // Navigation
    home: "Главная",
    shop: "Магазин",
    mystery_drops: "Mystery Drops",
    shop_all: "Весь каталог",
    jerseys: "Джерси",
    join_telegram: "Наш Telegram-канал",
    lang_title: "Язык / Language / Til",
    
    // Hero Section
    hero_curated: "Эксклюзивный стритвир",
    hero_title: "Покоряй улицы.<br>Выбирай лучшее.",
    hero_desc: "Премиальные футбольные джерси и эксклюзивные mystery-боксы. Идеальное сочетание уличной моды и спортивного наследия.",
    hero_btn_shop: "Смотреть коллекцию",
    hero_btn_mystery: "Mystery Дропы",
    
    // Ticker
    ticker_streetwear: "JERSEY WORLD STREETWEAR",
    ticker_embroidery: "ПРЕМИАЛЬНОЕ КАЧЕСТВО И ВЫШИВКА",
    ticker_mystery: "ЕЖЕНЕДЕЛЬНЫЕ MYSTERY ДРОПЫ",
    ticker_telegram: "БЫСТРЫЙ ЗАКАЗ ЧЕРЕЗ TELEGRAM",
    ticker_shipping: "ДОСТАВКА ПО ВСЕМУ МИРУ",
    
    // Best Sellers
    best_sellers: "Хиты продаж",
    best_sellers_sub: "Самые востребованные модели по выбору нашего комьюнити",
    view_all: "Смотреть все",
    
    // Mystery Banner
    mystery_banner_badge: "Лимитированный Mystery Дроп",
    mystery_banner_title: "Double Jersey<br>Mystery Box",
    mystery_banner_desc: "Внутри — 2 премиальные джерси топовых европейских клубов. Безупречная вышивка, аутентичные детали и идеальный уличный крой.",
    mystery_banner_btn: "Забрать Mystery Box",
    
    // Value Props
    val_fabric_title: "Премиальные материалы",
    val_fabric_desc: "Плотная текстура ткани, качественная вышивка и идеальная посадка для стильных повседневных образов.",
    val_order_title: "Моментальный заказ",
    val_order_desc: "Никаких долгих оформлений. Нажмите «Купить» и подтвердите размер с нашим менеджером в Telegram.",
    val_ship_title: "Доставка по всему миру",
    val_ship_desc: "Надежная упаковка в фирменные конверты Jersey World и полный трекинг заказа до вашей двери.",
    
    // Shop
    shop_title: "Каталог",
    search_placeholder: "Поиск команд, игроков или mystery боксов...",
    filter_all: "Все дропы",
    filter_jerseys: "Джерси",
    filter_mystery: "Mystery Боксы",
    sort_default: "По умолчанию",
    sort_price_asc: "Цена: по возрастанию",
    sort_price_desc: "Цена: по убыванию",
    no_drops_found: "Ничего не найдено",
    no_drops_desc: "Мы не нашли ничего по вашему запросу. Попробуйте изменить фильтры или условия поиска.",
    reset_filters: "Сбросить фильтры",
    
    // Product Detail
    back_to_collection: "Назад в коллекцию",
    product_story: "О модели",
    select_size: "Выберите размер",
    size_guide: "Гид по размерам",
    buy_on_telegram: "Купить через Telegram",
    telegram_notice: "Детали заказа и доставки мы уточним в Telegram",
    order_template: "Привет! Хочу заказать джерси «{name}», размер {size}. Подскажите по наличию?",
    size_guide_alert: "Гид по размерам Jersey World:\n\nS: Грудь 91-96 см | Длина 68 см\nM: Грудь 96-101 см | Длина 71 см\nL: Грудь 101-106 см | Длина 74 см\nXL: Грудь 106-111 см | Длина 76 см\nXXL: Грудь 111-116 см | Длина 79 см\n\n*У всех джерси классическая посадка. Для более свободного кроя (оверсайз) рекомендуем брать на один размер больше.",
    
    // Footer
    footer_tagline: "Премиальные футбольные джерси и винтажные mystery боксы. Настоящий стиль для улиц.",
    support: "Поддержка",
    order_on_telegram: "Заказать в Telegram",
    faqs: "Частые вопросы (FAQ)",
    terms: "Условия использования",
    copyright: "© 2026 Jersey World."
  },
  uz: {
    // Navigation
    home: "Bosh sahifa",
    shop: "Katalog",
    mystery_drops: "Mystery Drops",
    shop_all: "Barcha to'plamlar",
    jerseys: "Jersilar",
    join_telegram: "Telegram'ga qo'shilish",
    lang_title: "Til / Language / Язык",
    
    // Hero Section
    hero_curated: "Eksklyuziv streetwear",
    hero_title: "Ko'chalarni zabt et.<br>Eng zo'rini tanla.",
    hero_desc: "Premium sifatli futbol jersilari va eksklyuziv mystery boxlar. Ko'cha modasi va sport ruhi.",
    hero_btn_shop: "Kolleksiyani ko'rish",
    hero_btn_mystery: "Mystery Boxlar",
    
    // Ticker
    ticker_streetwear: "JERSEY WORLD STREETWEAR",
    ticker_embroidery: "PREMIUM SIFAT VA KASHTALAR",
    ticker_mystery: "HAR HAFTALIK MYSTERY DROPLAR",
    ticker_telegram: "TELEGRAM ORQALI TEZKOR BUYURTMA",
    ticker_shipping: "BUTUN DUNYO BO'YLAB YETKAZIB BERISH",
    
    // Best Sellers
    best_sellers: "Xit savdolar",
    best_sellers_sub: "Mijozlarimiz tomonidan tanlangan eng zo'r jersilar",
    view_all: "Barchasini ko'rish",
    
    // Mystery Banner
    mystery_banner_badge: "Limitlangan Mystery Drop",
    mystery_banner_title: "Double Jersey<br>Mystery Box",
    mystery_banner_desc: "Ichida — Yevropa top-klublarining 2 ta premium jersisi. Ajoyib kashtalar, original detallar va ideal uslub.",
    mystery_banner_btn: "Mystery Boxni olish",
    
    // Value Props
    val_fabric_title: "Premium matolar",
    val_fabric_desc: "Zich tekstura, sifatli kashta va kundalik kiyish uchun ideal bichim.",
    val_order_title: "Tezkor buyurtma",
    val_order_desc: "Uzoq rasmiylashtirishlarsiz. «Sotib olish» tugmasini bosing va menejerimiz bilan Telegram orqali o'lchamni tasdiqlang.",
    val_ship_title: "Dunyo bo'ylab yetkazish",
    val_ship_desc: "Jersey World brend konvertlarida xavfsiz qadoqlanadi va uyingizgacha kuzatuv kodi bilan yetkaziladi.",
    
    // Shop
    shop_title: "Katalog",
    search_placeholder: "Klublar, o'yinchilar yoki mystery boxlarni qidirish...",
    filter_all: "Barcha droplar",
    filter_jerseys: "Jersilar",
    filter_mystery: "Mystery Boxlar",
    sort_default: "Saralash: Standart",
    sort_price_asc: "Narx: O'sish tartibida",
    sort_price_desc: "Narx: Kamayish tartibida",
    no_drops_found: "Hech narsa topilmadi",
    no_drops_desc: "So'rovingiz bo'yicha hech narsa topilmadi. Filtr yoki qidiruv so'zini o'zgartirib ko'ring.",
    reset_filters: "Filtrlarni tozalash",
    
    // Product Detail
    back_to_collection: "Kolleksiyaga qaytish",
    product_story: "Model haqida",
    select_size: "O'lchamni tanlang",
    size_guide: "O'lchamlar gidi",
    buy_on_telegram: "Telegram orqali sotib olish",
    telegram_notice: "Buyurtma va yetkazish tafsilotlarini Telegram'da aniqlashtiramiz",
    order_template: "Salom! Men «{name}» jersisini, {size} o'lchamda buyurtma qilmoqchi edim. Sotuvda bormi?",
    size_guide_alert: "Jersey World o'lchamlar gidi:\n\nS: Ko'krak 91-96 sm | Uzunligi 68 sm\nM: Ko'krak 96-101 sm | Uzunligi 71 sm\nL: Ko'krak 101-106 sm | Uzunligi 74 sm\nXL: Ko'krak 106-111 sm | Uzunligi 76 sm\nXXL: Ko'krak 111-116 sm | Uzunligi 79 sm\n\n*Barcha jersilar klassik bichimga ega. Kattaroq (oversize) uslub uchun bir o'lcham kattasini tanlashni tavsiya qilamiz.",
    
    // Footer
    footer_tagline: "Premium futbol jersilari va vintage mystery boxlar. Ko'cha uslubining haqiqiy ifodasi.",
    support: "Qo'llab-quvvatlash",
    order_on_telegram: "Telegram'da buyurtma berish",
    faqs: "Ko'p beriladigan savollar (FAQ)",
    terms: "Foydalanish shartlari",
    copyright: "© 2026 Jersey World."
  }
};

// Helper: Translation lookup
const t = (key) => TRANSLATIONS[currentLang][key] || TRANSLATIONS['en'][key] || key;

// Helper: Get localized property for products
function getProductProp(product, prop) {
  if (currentLang === 'en') return product[prop];
  const translated = product[`${prop}_${currentLang}`];
  return translated !== undefined ? translated : product[prop];
}

// Helper: Russian and Uzbek custom pluralization for shop results count
function formatShowingCount(count) {
  if (currentLang === 'ru') {
    let plural = "товаров";
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) {
      plural = "товар";
    } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      plural = "товара";
    }
    return `Показано ${count} ${plural}`;
  } else if (currentLang === 'uz') {
    return `${count} ta to'plam ko'rsatilmoqda`;
  } else {
    const plural = count === 1 ? '' : 's';
    return `Showing ${count} drop${plural}`;
  }
}

// Function: Translate static UI elements in HTML
function translateStaticUI() {
  // Navigation
  const navHome = document.getElementById('nav-home');
  if (navHome) navHome.textContent = t('home');
  
  const navShop = document.getElementById('nav-shop');
  if (navShop) navShop.textContent = t('shop');
  
  const navMystery = document.getElementById('nav-mystery');
  if (navMystery) navMystery.textContent = t('mystery_drops');
  
  // Mobile Nav Drawer
  const mobNavHome = document.getElementById('mobile-nav-home');
  if (mobNavHome) mobNavHome.textContent = t('home').toUpperCase();
  
  const mobNavShop = document.getElementById('mobile-nav-shop');
  if (mobNavShop) mobNavShop.textContent = t('shop_all').toUpperCase();
  
  const mobNavJerseys = document.getElementById('mobile-nav-jerseys');
  if (mobNavJerseys) mobNavJerseys.textContent = t('jerseys').toUpperCase();
  
  const mobNavMystery = document.getElementById('mobile-nav-mystery');
  if (mobNavMystery) mobNavMystery.textContent = t('mystery_drops').toUpperCase();
  
  const mobNavTelegram = document.getElementById('mobile-nav-telegram');
  if (mobNavTelegram) {
    mobNavTelegram.innerHTML = `<i class="fab fa-telegram-plane"></i> ${t('join_telegram').toUpperCase()}`;
  }
  
  const mobLangTitle = document.querySelector('.mobile-lang-title');
  if (mobLangTitle) mobLangTitle.textContent = t('lang_title');
  
  // Footer
  const footerTagline = document.getElementById('footer-tagline');
  if (footerTagline) footerTagline.textContent = t('footer_tagline');
  
  const footerShopTitle = document.getElementById('footer-shop-title');
  if (footerShopTitle) footerShopTitle.textContent = t('shop');
  
  const footerSupportTitle = document.getElementById('footer-support-title');
  if (footerSupportTitle) footerSupportTitle.textContent = t('support');
  
  const footerLinkJerseys = document.getElementById('footer-link-jerseys');
  if (footerLinkJerseys) footerLinkJerseys.textContent = t('jerseys');
  
  const footerLinkMystery = document.getElementById('footer-link-mystery');
  if (footerLinkMystery) footerLinkMystery.textContent = t('mystery_drops');
  
  const footerLinkAll = document.getElementById('footer-link-all');
  if (footerLinkAll) footerLinkAll.textContent = t('shop_all');
  
  const footerLinkTelegram = document.getElementById('footer-link-telegram');
  if (footerLinkTelegram) footerLinkTelegram.textContent = t('order_on_telegram');
  
  const footerLinkFaqs = document.getElementById('footer-link-faqs');
  if (footerLinkFaqs) footerLinkFaqs.textContent = t('faqs');
  
  const footerLinkTerms = document.getElementById('footer-link-terms');
  if (footerLinkTerms) footerLinkTerms.textContent = t('terms');
  
  const footerCopyright = document.getElementById('footer-copyright');
  if (footerCopyright) footerCopyright.innerHTML = t('copyright');

  // Document Title & Meta Description (SEO)
  const titles = {
    en: "JERSEY WORLD | Premium Football Streetwear & Mystery Drops",
    ru: "JERSEY WORLD | Премиальный футбольный стритвир и Mystery боксы",
    uz: "JERSEY WORLD | Premium futbol formasi va Sirli qutilar"
  };
  document.title = titles[currentLang] || titles['en'];

  const descriptions = {
    en: "Shop premium streetwear-inspired football jerseys and exclusive mystery boxes. Browse our curated collection and buy directly on Telegram. Fast shipping worldwide.",
    ru: "Покупайте премиальные футбольные джерси в уличном стиле и эксклюзивные mystery-боксы. Оформляйте заказ напрямую через Telegram. Быстрая доставка по всему миру.",
    uz: "Ko'cha kiyimi uslubidagi premium futbol jersilari va eksklyuziv sirli qutilarni xarid qiling. Telegram orqali buyurtma bering. Butun dunyo bo'ylab tezkor yetkazish."
  };
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', descriptions[currentLang] || descriptions['en']);
  }
}

// Function: Setup Event Listeners for language dropdown and mobile selector
function setupLanguageSelector() {
  const langSelector = document.getElementById('lang-selector');
  const langBtn = document.getElementById('lang-btn');
  const langOptions = document.querySelectorAll('.lang-option');
  const mobileLangOptions = document.querySelectorAll('.mobile-lang-option');

  // Set initial UI state
  updateLanguageUI();

  if (langBtn && langSelector) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = langSelector.classList.toggle('active');
      langBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });
  }

  // Close desktop dropdown on outside click
  document.addEventListener('click', (e) => {
    if (langSelector && !langSelector.contains(e.target)) {
      langSelector.classList.remove('active');
      if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Desktop options clicks
  langOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = opt.dataset.lang;
      changeLanguage(lang);
      if (langSelector) langSelector.classList.remove('active');
      if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Mobile options clicks
  mobileLangOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      const lang = opt.dataset.lang;
      changeLanguage(lang);
    });
  });
}

// Function: Update language UI active states
function updateLanguageUI() {
  const langCurrent = document.querySelector('.lang-current');
  if (langCurrent) {
    langCurrent.textContent = currentLang.toUpperCase();
  }

  document.querySelectorAll('.lang-option').forEach(opt => {
    if (opt.dataset.lang === currentLang) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });

  document.querySelectorAll('.mobile-lang-option').forEach(opt => {
    if (opt.dataset.lang === currentLang) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });
}

// Function: Change language state, save to store, translate and re-route
function changeLanguage(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem('jw_language', currentLang);
  updateLanguageUI();
  translateStaticUI();
  handleRoute();
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

/**
 * Initialize Application
 */
async function initApp() {
  setupMobileNav();
  setupLanguageSelector();
  translateStaticUI();
  
  try {
    // Show loading state initially
    renderLoader();
    
    // Fetch products database with local file protocol CORS fallback
    try {
      const response = await fetch('products.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      globalProducts = await response.json();
    } catch (fetchError) {
      console.warn('CORS or fetch error detected. Falling back to embedded products database to support direct file:// opening.', fetchError);
      globalProducts = [
        {
          "id": 1,
          "name": "Japan Special Edition 24/25",
          "price": "$39",
          "image": "images/japan.png",
          "category": "jersey",
          "description": "High-quality custom Japan Special Edition jersey. Features gorgeous custom-designed cherry blossom patterns combined with modern streetwear aesthetics and gold embroidery detail.",
          "badge": "New",
          "buy_link": "https://t.me/jerseyworld2"
        },
        {
          "id": 2,
          "name": "Real Madrid Home 2024/25",
          "price": "$35",
          "image": "images/real.png",
          "category": "jersey",
          "description": "Authentic Real Madrid home jersey in pristine white with subtle custom textures and golden details. Perfect for streetwear coordinates or on-pitch styling.",
          "badge": "Limited",
          "buy_link": "https://t.me/jerseyworld2"
        },
        {
          "id": 3,
          "name": "Inter Milan Retro 1997/98",
          "price": "$45",
          "image": "images/inter_retro.png",
          "category": "jersey",
          "description": "The legendary Inter Milan jersey from the historic 97/98 season. Recreated with premium thick collar and classic sponsor badge. A timeless football grail.",
          "badge": "Limited",
          "buy_link": "https://t.me/jerseyworld2"
        },
        {
          "id": 4,
          "name": "Arsenal Away 2024/25",
          "price": "$35",
          "image": "images/arsenal_away.png",
          "category": "jersey",
          "description": "Official Arsenal away jersey featuring a bold dark collar design and rich gold accents. Highly-demanded piece combining street style and club heritage.",
          "badge": "New",
          "buy_link": "https://t.me/jerseyworld2"
        },
        {
          "id": 5,
          "name": "Sleek Premium Mystery Box",
          "price": "$59",
          "image": "images/mystery_premium.png",
          "category": "mystery",
          "description": "Unbox premium streetwear-ready football jerseys from top European leagues. Guaranteed high-quality embroidery, authentic tags, and a curated selection of styles. Box includes 2 random premium jerseys and extra brand stickers.",
          "badge": "Mystery",
          "buy_link": "https://t.me/jerseyworld2"
        },
        {
          "id": 6,
          "name": "Grail Vintage Mystery Box",
          "price": "$49",
          "image": "images/mystery_retro.png",
          "category": "mystery",
          "description": "A throwback mystery drop containing a guaranteed retro jersey from the 80s, 90s, or 00s. Perfect for vintage enthusiasts who appreciate classic details and nostalgic kit designs. Includes curated historical overview cards.",
          "badge": "Mystery",
          "buy_link": "https://t.me/jerseyworld2"
        }
      ];
    }
    
    // Initial Route matching
    handleRoute();
    
    // Listen for route changes
    window.addEventListener('hashchange', () => {
      // Close mobile navigation drawer if open
      closeMobileMenu();
      // Scroll to top
      window.scrollTo(0, 0);
      // Run router
      handleRoute();
    });
    
  } catch (error) {
    console.error('App initialization error:', error);
    renderError(error.message);
  }
}

/**
 * Mobile Drawer Menu Handlers
 */
function setupMobileNav() {
  const overlay = document.getElementById('mobile-nav-overlay');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');
  const navLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-telegram-btn');

  if (toggleBtn && overlay && closeBtn) {
    toggleBtn.addEventListener('click', () => {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    });

    closeBtn.addEventListener('click', closeMobileMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }
}

function closeMobileMenu() {
  const overlay = document.getElementById('mobile-nav-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/**
 * SPA Router
 */
function handleRoute() {
  const appContainer = document.getElementById('app');
  if (!appContainer) return;
  
  // Extract hash path and query parameters
  const hash = window.location.hash || '#/';
  
  // Parse routing path and query parameters
  const pathParts = hash.split('?');
  const path = pathParts[0];
  const queryStr = pathParts[1] || '';
  
  // Parse query params into object
  const queryParams = {};
  if (queryStr) {
    queryStr.split('&').forEach(param => {
      const [key, value] = param.split('=');
      queryParams[key] = decodeURIComponent(value);
    });
  }
  
  // Update Header nav links active state
  updateActiveNavLink(path, queryParams.category);
  
  // Route matching
  if (path === '#/' || path === '#') {
    renderHome(appContainer, globalProducts);
  } else if (path === '#/shop') {
    const defaultCategory = queryParams.category || 'all';
    renderShop(appContainer, globalProducts, defaultCategory);
  } else if (path.startsWith('#/product/')) {
    const productId = parseInt(path.replace('#/product/', ''), 10);
    renderProductDetail(appContainer, globalProducts, productId);
  } else {
    // Catch all - redirect to Home
    window.location.hash = '#/';
  }
}

/**
 * Update active navigation visual highlights
 */
function updateActiveNavLink(path, category) {
  // Clear active classes
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  
  if (path === '#/' || path === '#') {
    const homeLink = document.getElementById('nav-home');
    if (homeLink) homeLink.classList.add('active');
  } else if (path === '#/shop') {
    if (category === 'mystery') {
      const mysteryLink = document.getElementById('nav-mystery');
      if (mysteryLink) mysteryLink.classList.add('active');
    } else {
      const shopLink = document.getElementById('nav-shop');
      if (shopLink) shopLink.classList.add('active');
    }
  }
}

/**
 * Render standard loader spinner
 */
function renderLoader() {
  const appContainer = document.getElementById('app');
  if (appContainer) {
    appContainer.innerHTML = `
      <div class="view-loader">
        <div class="spinner"></div>
      </div>
    `;
  }
}

/**
 * Render connection or load error page
 */
function renderError(message) {
  const appContainer = document.getElementById('app');
  if (appContainer) {
    appContainer.innerHTML = `
      <div class="container" style="padding: 100px 20px; text-align: center;">
        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #ef4444; margin-bottom: 24px;"></i>
        <h2 style="font-family: var(--font-headings); font-size: 2rem; margin-bottom: 12px; text-transform: uppercase;">Initialization Failed</h2>
        <p style="color: var(--text-secondary); margin-bottom: 32px;">${message}</p>
        <button onclick="window.location.reload()" class="btn-primary">Retry Loading</button>
      </div>
    `;
  }
}

/**
 * Route View: Home Page
 */
function renderHome(container, products) {
  // Filter for Best Sellers: Products with badge "Limited" or "New"
  const bestSellers = products
    .filter(p => p.badge === 'Limited' || p.badge === 'New')
    .slice(0, 4);
    
  // Find a mystery box to showcase in the promotion banner
  const mysteryPromoItem = products.find(p => p.category === 'mystery') || products[0];

  container.innerHTML = `
    <!-- Hero Showcase Banner -->
    <section class="hero-section">
      <div class="hero-bg-container">
        <img src="images/hero.png" alt="Jersey World Streetwear Models" class="hero-bg-image">
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-content fade-in">
        <span class="hero-badge">${t('hero_curated')}</span>
        <h1 class="hero-title">${t('hero_title')}</h1>
        <p class="hero-description">${t('hero_desc')}</p>
        <div class="hero-ctas">
          <a href="#/shop" class="btn-primary" id="hero-cta-shop">${t('hero_btn_shop')} <i class="fas fa-arrow-right"></i></a>
          <a href="#/shop?category=mystery" class="btn-outline" id="hero-cta-mystery">${t('hero_btn_mystery')}</a>
        </div>
      </div>
    </section>

    <!-- Infinite Scrolling Text Ticker -->
    <div class="ticker-wrap">
      <div class="ticker">
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_streetwear')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_embroidery')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_mystery')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_telegram')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_shipping')}</div>
        <!-- Duplicate for loop continuity -->
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_streetwear')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_embroidery')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_mystery')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_telegram')}</div>
        <div class="ticker-item"><i class="fas fa-circle"></i> ${t('ticker_shipping')}</div>
      </div>
    </div>

    <!-- Best Sellers Section -->
    <section class="section container fade-in">
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>${t('best_sellers')}</h2>
          <p class="section-subtitle">${t('best_sellers_sub')}</p>
        </div>
        <a href="#/shop" class="section-link" id="home-view-all-bestsellers">${t('view_all')} <i class="fas fa-chevron-right"></i></a>
      </div>
      
      <div class="products-grid">
        ${bestSellers.map(product => generateProductCardHtml(product)).join('')}
      </div>
    </section>

    <!-- Mystery Box Spotlight Showcase -->
    <section class="section container fade-in">
      <div class="mystery-banner-card">
        <div class="mystery-banner-content">
          <span class="mystery-banner-badge"><i class="fas fa-sparkles"></i> ${t('mystery_banner_badge')}</span>
          <h2 class="mystery-banner-title">${t('mystery_banner_title')}</h2>
          <p class="mystery-banner-desc">${t('mystery_banner_desc')}</p>
          <a href="#/product/${mysteryPromoItem.id}" class="btn-primary" id="home-mystery-spotlight-btn">${t('mystery_banner_btn')} <i class="fas fa-unlock-alt"></i></a>
        </div>
        <div class="mystery-banner-image">
          <img src="${mysteryPromoItem.image}" alt="Premium Mystery Box Showcase">
        </div>
      </div>
    </section>

    <!-- Brand Values Banner -->
    <section class="section container fade-in">
      <div class="values-grid">
        <div class="value-item">
          <div class="value-icon"><i class="fas fa-tshirt"></i></div>
          <h3 class="value-title">${t('val_fabric_title')}</h3>
          <p class="value-desc">${t('val_fabric_desc')}</p>
        </div>
        
        <div class="value-item">
          <div class="value-icon"><i class="fab fa-telegram-plane"></i></div>
          <h3 class="value-title">${t('val_order_title')}</h3>
          <p class="value-desc">${t('val_order_desc')}</p>
        </div>
        
        <div class="value-item">
          <div class="value-icon"><i class="fas fa-shipping-fast"></i></div>
          <h3 class="value-title">${t('val_ship_title')}</h3>
          <p class="value-desc">${t('val_ship_desc')}</p>
        </div>
      </div>
    </section>
  `;
}

/**
 * Route View: Shop Page
 */
function renderShop(container, products, initialCategory = 'all') {
  // Local filter states
  let currentCategory = initialCategory;
  let currentSort = 'default';
  let currentSearch = '';

  // Render Page Shell
  container.innerHTML = `
    <div class="shop-page container fade-in">
      <div class="shop-header">
        <h1 class="shop-title">${t('shop_title')}</h1>
        
        <div class="shop-controls">
          <!-- Live Search -->
          <div class="search-bar-wrap">
            <i class="fas fa-search"></i>
            <input type="text" id="shop-search" class="search-input" placeholder="${t('search_placeholder')}" value="${currentSearch}">
          </div>
          
          <!-- Filter and Sort Bar -->
          <div class="shop-filters-row">
            <div class="filter-pills" id="category-filters">
              <button class="filter-pill ${currentCategory === 'all' ? 'active' : ''}" data-category="all" id="filter-btn-all">${t('filter_all')}</button>
              <button class="filter-pill ${currentCategory === 'jersey' ? 'active' : ''}" data-category="jersey" id="filter-btn-jerseys">${t('filter_jerseys')}</button>
              <button class="filter-pill ${currentCategory === 'mystery' ? 'active' : ''}" data-category="mystery" id="filter-btn-mystery">${t('filter_mystery')}</button>
            </div>
            
            <div class="sort-select-wrap">
              <select id="shop-sort" class="sort-select" aria-label="${t('sort_default')}">
                <option value="default" ${currentSort === 'default' ? 'selected' : ''}>${t('sort_default')}</option>
                <option value="price-asc" ${currentSort === 'price-asc' ? 'selected' : ''}>${t('sort_price_asc')}</option>
                <option value="price-desc" ${currentSort === 'price-desc' ? 'selected' : ''}>${t('sort_price_desc')}</option>
              </select>
            </div>
          </div>
        </div>

        <div class="shop-results-info">
          <div class="results-count" id="results-count">${formatShowingCount(0)}</div>
        </div>
      </div>

      <!-- Shop Grid Container -->
      <div class="products-grid" id="shop-grid">
        <!-- Dynmically loaded cards -->
      </div>
      
      <!-- Empty Search State -->
      <div class="shop-empty-state" id="shop-empty" style="display: none;">
        <i class="fas fa-search-minus"></i>
        <h3>${t('no_drops_found')}</h3>
        <p>${t('no_drops_desc')}</p>
        <button class="btn-outline" id="clear-filters-btn">${t('reset_filters')}</button>
      </div>
    </div>
  `;

  // Grab local DOM links
  const searchInput = document.getElementById('shop-search');
  const sortSelect = document.getElementById('shop-sort');
  const categoryFilters = document.getElementById('category-filters');
  const shopGrid = document.getElementById('shop-grid');
  const emptyState = document.getElementById('shop-empty');
  const countLabel = document.getElementById('results-count');
  const clearBtn = document.getElementById('clear-filters-btn');

  // Trigger grid rendering function
  const updateGrid = () => {
    // 1. Filter Category
    let filtered = products;
    if (currentCategory !== 'all') {
      filtered = products.filter(p => p.category === currentCategory);
    }

    // 2. Search query filter
    if (currentSearch.trim() !== '') {
      const q = currentSearch.toLowerCase();
      filtered = filtered.filter(p => 
        getProductProp(p, 'name').toLowerCase().includes(q) || 
        getProductProp(p, 'description').toLowerCase().includes(q)
      );
    }

    // 3. Sorting
    if (currentSort === 'price-asc') {
      filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (currentSort === 'price-desc') {
      filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else {
      // Default: Reset order by product ID
      filtered.sort((a, b) => a.id - b.id);
    }

    // 4. Render Grid HTML
    if (filtered.length === 0) {
      shopGrid.innerHTML = '';
      shopGrid.style.display = 'none';
      emptyState.style.display = 'block';
    } else {
      shopGrid.innerHTML = filtered.map(product => generateProductCardHtml(product)).join('');
      shopGrid.style.display = 'grid';
      emptyState.style.display = 'none';
    }

    // 5. Update counts
    countLabel.textContent = formatShowingCount(filtered.length);
  };

  // Attach search listener (with slight delay or input action)
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      updateGrid();
    });
  }

  // Attach sort selector listener
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      updateGrid();
    });
  }

  // Attach category filter click listener
  if (categoryFilters) {
    categoryFilters.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;

      // Update active styling class
      categoryFilters.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
      pill.classList.add('active');

      // Update state and refresh grid
      currentCategory = pill.dataset.category;
      updateGrid();
    });
  }

  // Attach clear/reset button listener
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      currentCategory = 'all';
      currentSort = 'default';
      currentSearch = '';
      
      // Update Inputs
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'default';
      if (categoryFilters) {
        categoryFilters.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
        const allBtn = document.getElementById('filter-btn-all');
        if (allBtn) allBtn.classList.add('active');
      }

      updateGrid();
    });
  }

  // First grid paint
  updateGrid();
}

/**
 * Route View: Product Detail Template Page
 */
function renderProductDetail(container, products, id) {
  const product = products.find(p => p.id === id);
  
  if (!product) {
    // Product not found - route back to shop
    window.location.hash = '#/shop';
    return;
  }

  const prodName = getProductProp(product, 'name');
  const prodDesc = getProductProp(product, 'description');
  const prodBadge = getProductProp(product, 'badge');
  const badgeClass = product.badge ? product.badge.toLowerCase() : '';
  const translatedCategory = product.category === 'mystery' 
    ? (currentLang === 'ru' ? 'Mystery коллекция' : (currentLang === 'uz' ? 'Sirli to\'plam' : 'Mystery Collection')) 
    : (currentLang === 'ru' ? 'Джерси' : (currentLang === 'uz' ? 'Jersi' : 'Jersey'));

  container.innerHTML = `
    <div class="product-details-view container fade-in">
      <a href="#/shop" class="back-to-shop-btn" id="back-to-catalogue-btn">
        <i class="fas fa-arrow-left"></i> ${t('back_to_collection')}
      </a>

      <div class="product-details-grid">
        <!-- Left: Image Box -->
        <div class="details-image-panel">
          ${prodBadge ? `<span class="details-badge ${badgeClass}">${prodBadge}</span>` : ''}
          <img src="${product.image}" alt="${prodName}">
        </div>

        <!-- Right: Content details -->
        <div class="details-content-panel">
          <span class="details-category">${translatedCategory}</span>
          <h1 class="details-name">${prodName}</h1>
          <div class="details-price-tag">${product.price}</div>

          <div class="details-desc-header">${t('product_story')}</div>
          <p class="details-desc">${prodDesc}</p>

          <!-- Interactive Sizes Selection -->
          <div class="size-selector-wrap">
            <div class="size-header">
              <span class="size-title">${t('select_size')}</span>
              <a href="#/" class="size-guide-link" id="size-guide-btn">${t('size_guide')}</a>
            </div>
            
            <div class="size-options" id="size-options-container">
              <button class="size-btn ${selectedSize === 'S' ? 'active' : ''}" data-size="S">S</button>
              <button class="size-btn ${selectedSize === 'M' ? 'active' : ''}" data-size="M">M</button>
              <button class="size-btn ${selectedSize === 'L' ? 'active' : ''}" data-size="L">L</button>
              <button class="size-btn ${selectedSize === 'XL' ? 'active' : ''}" data-size="XL">XL</button>
              <button class="size-btn ${selectedSize === 'XXL' ? 'active' : ''}" data-size="XXL">XXL</button>
            </div>
          </div>

          <!-- Telegram Buy CTA -->
          <div class="buy-button-wrap">
            <a href="${product.buy_link}" target="_blank" rel="noopener noreferrer" class="buy-cta-btn" id="buy-telegram-cta">
              <i class="fab fa-telegram-plane"></i> ${t('buy_on_telegram')}
            </a>
            <div class="telegram-notice">
              <i class="fas fa-lock"></i> ${t('telegram_notice')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach size selector listeners
  const sizeContainer = document.getElementById('size-options-container');
  if (sizeContainer) {
    sizeContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn) return;

      // Reset active style on size options
      sizeContainer.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      
      // Select new size
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      
      // OPTIONAL: Update the buy button link query param to dynamically tell admin what size is ordered!
      const buyBtn = document.getElementById('buy-telegram-cta');
      if (buyBtn && product.buy_link) {
        const orderText = encodeURIComponent(
          t('order_template')
            .replace('{name}', prodName)
            .replace('{size}', selectedSize)
        );
        buyBtn.href = `${product.buy_link}?start=${orderText}`;
      }
    });
    
    // Fire the event once initially to set the custom pre-selected size message link
    const initialActiveBtn = sizeContainer.querySelector('.size-btn.active');
    if (initialActiveBtn) {
      initialActiveBtn.click();
    }
  }

  // Attach size guide listener
  const sizeGuideBtn = document.getElementById('size-guide-btn');
  if (sizeGuideBtn) {
    sizeGuideBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert(t('size_guide_alert'));
    });
  }
}

/**
 * Helper: Generate standard card HTML for a product object
 */
function generateProductCardHtml(product) {
  const isMystery = product.category === 'mystery';
  const glowClass = isMystery ? 'mystery-glow' : '';

  const prodName = getProductProp(product, 'name');
  const prodDesc = getProductProp(product, 'description');
  const prodBadge = getProductProp(product, 'badge');
  const badgeClass = product.badge ? product.badge.toLowerCase() : '';
  const translatedCategory = isMystery 
    ? (currentLang === 'ru' ? 'Mystery бокс' : (currentLang === 'uz' ? 'Sirli quti' : 'Mystery Box')) 
    : (currentLang === 'ru' ? 'Джерси' : (currentLang === 'uz' ? 'Jersi' : 'Jersey'));
  const buyBtnText = currentLang === 'ru' ? 'Купить' : (currentLang === 'uz' ? 'Xarid qilish' : 'Buy');
  
  return `
    <div class="product-card ${glowClass}">
      <a href="#/product/${product.id}">
        <div class="card-image-wrap">
          ${prodBadge ? `<span class="card-badge ${badgeClass}">${prodBadge}</span>` : ''}
          <img src="${product.image}" alt="${prodName}" loading="lazy">
        </div>
      </a>
      <div class="card-content">
        <span class="card-category">${translatedCategory}</span>
        <h3 class="card-title">
          <a href="#/product/${product.id}">${prodName}</a>
        </h3>
        <p class="card-desc">${prodDesc}</p>
        <div class="card-footer">
          <div class="card-price">${product.price}</div>
          <a href="#/product/${product.id}" class="card-btn">${buyBtnText} <i class="fas fa-chevron-right"></i></a>
        </div>
      </div>
    </div>
  `;
}

/**
 * Helper: Parse string price (e.g. "$39") into float for numeric sorting
 */
function parsePrice(priceStr) {
  const clean = priceStr.replace(/[^0-9.]/g, '');
  return parseFloat(clean) || 0;
}
