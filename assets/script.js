/* Hess Shimi — Interactive Script (Pars Saee-faithful)
   Bilingual fa/en (RTL/LTR), hero slider, side-nav scrollspy, mobile drawer,
   dropdown menus, product filter, cross-page form prefill, form validation,
   reveal animations, back-to-top. Vanilla JS, no dependencies. */
(function () {
  'use strict';
  var html = document.documentElement;
  var faDigits = '۰۱۲۳۴۵۶۷۸۹';
  function toEn(s) {
    return String(s).replace(/[۰-۹]/g, function (d) { return String(faDigits.indexOf(d)); });
  }

  /* ============ Bilingual dictionaries ============ */
  var TITLE_MAP = {
    'index.html':    { fa: 'حس شیمی | تولیدکننده محصولات شوینده و بهداشتی', en: 'Hess Shimi | Detergent & Hygiene Products Manufacturer' },
    'products.html': { fa: 'محصولات حس شیمی | شوینده و بهداشتی', en: 'Hess Shimi Products | Detergent & Hygiene' },
    'about.html':    { fa: 'درباره حس شیمی | مجموعه تولیدی محصولات شوینده و بهداشتی', en: 'About Hess Shimi | Detergent & Hygiene Manufacturer' },
    'quality.html':  { fa: 'کیفیت و نوآوری | حس شیمی', en: 'Quality & Innovation | Hess Shimi' },
    'exports.html':  { fa: 'همکاری تجاری و صادرات | حس شیمی', en: 'Partnership & Exports | Hess Shimi' },
    'contact.html':  { fa: 'تماس با حس شیمی | استعلام قیمت و همکاری', en: 'Contact Hess Shimi | Pricing & Partnership' },
    '404.html':      { fa: 'صفحه یافت نشد | حس شیمی', en: 'Page Not Found | Hess Shimi' }
  };

  var TOPIC_OPTIONS = {
    '':      { fa: 'انتخاب کنید…', en: 'Select…' },
    price:   { fa: 'استعلام قیمت', en: 'Price inquiry' },
    bulk:    { fa: 'خرید عمده', en: 'Bulk purchase' },
    agency:  { fa: 'درخواست نمایندگی فروش', en: 'Distribution & agency request' },
    export:  { fa: 'همکاری صادراتی', en: 'Export partnership' },
    other:   { fa: 'سایر موارد', en: 'Other' }
  };

  var PRODUCT_OPTIONS = {
    '':       { fa: 'انتخاب کنید…', en: 'Select…' },
    laundry:  { fa: 'مایع لباسشویی', en: 'Laundry liquid' },
    dish:     { fa: 'مایع ظرفشویی', en: 'Dishwashing liquid' },
    hand:     { fa: 'مایع دستشویی', en: 'Hand wash liquid' },
    bleach:   { fa: 'سفیدکننده', en: 'Bleach' },
    descale:  { fa: 'جرم‌گیر', en: 'Descaler' },
    glass:    { fa: 'شیشه‌شور', en: 'Glass cleaner' },
    shampoo:  { fa: 'شامپو', en: 'Shampoo' },
    drain:    { fa: 'لوله‌بازکن', en: 'Drain opener' },
    multi:    { fa: 'چندمنظوره', en: 'Multi-purpose cleaner' },
    industrial: { fa: 'شوینده صنعتی', en: 'Industrial detergent' },
    xmas:     { fa: 'محصولات زیربرند XMAS', en: 'XMAS sub-brand products' }
  };

  var MODEL_OPTIONS = {
    '':       { fa: 'انتخاب کنید…', en: 'Select…' },
    bulk:     { fa: 'خرید عمده', en: 'Bulk purchase' },
    agency:   { fa: 'نمایندگی و توزیع', en: 'Distribution & agency' },
    export:   { fa: 'همکاری صادراتی', en: 'Export partnership' },
    visit:    { fa: 'بازدید از کارخانه', en: 'Plant visit' },
    other:    { fa: 'سایر موارد', en: 'Other' }
  };

  var VOLUME_OPTIONS = {
    '':       { fa: 'انتخاب کنید…', en: 'Select…' },
    small:    { fa: 'کمتر از ۱۰۰۰ عدد', en: 'Under 1,000 units' },
    medium:   { fa: '۱٬۰۰۰ تا ۱۰٬۰۰۰ عدد', en: '1,000 – 10,000 units' },
    large:    { fa: '۱۰٬۰۰۰ تا ۵۰٬۰۰۰ عدد', en: '10,000 – 50,000 units' },
    xlarge:   { fa: 'بیش از ۵۰٬۰۰۰ عدد', en: 'Over 50,000 units' },
    unknown:  { fa: 'هنوز مشخص نیست', en: 'Not determined yet' }
  };

  var PACK_OPTIONS = {
    '':       { fa: 'انتخاب کنید…', en: 'Select…' },
    standard: { fa: 'بسته‌بندی استاندارد حس شیمی', en: 'Hess Shimi standard packaging' },
    brand:    { fa: 'بسته‌بندی با برند اختصاصی من', en: 'Custom-brand packaging' },
    consult:  { fa: 'نیاز به مشاوره دارم', en: 'Need consultation' }
  };

  var PLACEHOLDERS = {
    name:    { fa: 'مثلاً علی رضایی', en: 'e.g. Ali Rezaei' },
    company: { fa: 'نام شرکت، فروشگاه یا برند شما', en: 'Your company, store or brand' },
    phone:   { fa: 'مثلاً ۰۹۱۲۰۰۰۰۰۰۰', en: 'e.g. +98 912 000 0000' },
    email:   { fa: 'example@mail.com', en: 'example@mail.com' }
  };

  var MESSAGES = {
    requiredName:   { fa: 'لطفاً نام و نام خانوادگی را وارد کنید.', en: 'Please enter your full name.' },
    requiredPhone:  { fa: 'لطفاً شماره تماس را وارد کنید.', en: 'Please enter a phone number.' },
    invalidPhone:   { fa: 'شماره تماس باید حداقل ۸ رقم باشد.', en: 'Phone number should have at least 8 digits.' },
    requiredTopic:  { fa: 'لطفاً موضوع درخواست را انتخاب کنید.', en: 'Please select an inquiry topic.' },
    requiredMsg:    { fa: 'لطفاً توضیحات درخواست را وارد کنید.', en: 'Please enter your message.' },
    invalidEmail:   { fa: 'فرمت ایمیل صحیح نیست.', en: 'Please enter a valid email address.' },
    sending:        { fa: 'در حال ثبت درخواست…', en: 'Submitting request…' },
    sent:           { fa: 'نسخه نمایشی: درخواست ثبت شد. برای ارسال قطعی از دکمه «ارسال با ایمیل» یا تماس مستقیم استفاده کنید.', en: 'Demo: request recorded. For actual delivery use the email button or call us directly.' }
  };

  var PRODUCT_NAMES = PRODUCT_OPTIONS;
  var ARIA_LABELS = {
    langToggle: { fa: 'تغییر زبان به انگلیسی', en: 'Switch language to Persian' },
    menuBtn:    { fa: 'باز کردن منوی ناوبری', en: 'Open navigation menu' },
    backTop:    { fa: 'بازگشت به بالای صفحه', en: 'Back to top' }
  };

  function pagePath() {
    return location.pathname.split('/').pop() || 'index.html';
  }

  /* ============ Language switch ============ */
  function applySelectText(el, dict, lang) {
    if (!el) return;
    Array.prototype.forEach.call(el.options, function (opt) {
      var t = dict[opt.value];
      if (t) opt.textContent = t[lang];
    });
  }

  function setLang(lang, persist) {
    html.lang = lang;
    html.dir = (lang === 'en') ? 'ltr' : 'rtl';
    if (persist !== false) {
      try { localStorage.setItem('hess-lang', lang); } catch (e) {}
    }
    var entry = TITLE_MAP[pagePath()] || TITLE_MAP['index.html'];
    document.title = entry[lang];
    Object.keys(ARIA_LABELS).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute('aria-label', ARIA_LABELS[id][lang]);
    });
    applySelectText(document.getElementById('topic'), TOPIC_OPTIONS, lang);
    applySelectText(document.getElementById('productCat'), PRODUCT_OPTIONS, lang);
    applySelectText(document.getElementById('coopModel'), MODEL_OPTIONS, lang);
    applySelectText(document.getElementById('orderVolume'), VOLUME_OPTIONS, lang);
    applySelectText(document.getElementById('packType'), PACK_OPTIONS, lang);
    Object.keys(PLACEHOLDERS).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute('placeholder', PLACEHOLDERS[id][lang]);
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  var storedLang = null;
  try { storedLang = localStorage.getItem('hess-lang'); } catch (e) {}
  setLang(storedLang === 'en' ? 'en' : 'fa', false);

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      setLang(html.lang === 'en' ? 'fa' : 'en', true);
    });
  }

  /* ============ Mobile drawer + dropdowns ============ */
  var menuBtn = document.getElementById('menuBtn');
  var navEl = document.getElementById('site-nav');
  var navClose = document.getElementById('navClose');
  var backdrop = document.getElementById('navBackdrop');

  function closeNav(focusBack) {
    document.body.classList.remove('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    if (focusBack && menuBtn) menuBtn.focus();
  }
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    if (navClose) navClose.addEventListener('click', function () { closeNav(true); });
    if (backdrop) backdrop.addEventListener('click', function () { closeNav(false); });
    navEl.addEventListener('click', function (e) {
      var caret = e.target.closest('.nav__caret');
      if (caret) {
        e.preventDefault();
        caret.closest('.nav__item').classList.toggle('is-open');
        return;
      }
      if (e.target.closest('a')) closeNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) closeNav(true);
    });
  }

  /* ============ Header shadow on scroll ============ */
  var header = document.querySelector('.header');
  if (header) {
    var onHeadScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onHeadScroll, { passive: true });
    onHeadScroll();
  }

  /* ============ Hero slider ============ */
  var hero = document.getElementById('heroSlider');
  /* The arrow buttons and dot indicators live in sibling containers
     (.hero__arrows / .hero__dots) inside the .hero section — NOT inside
     #heroSlider itself. Query them from the section so click listeners
     actually attach. */
  var heroSection = hero ? hero.closest('.hero') : null;
  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero__slide'));
    var dots = Array.prototype.slice.call((heroSection || hero).querySelectorAll('.hero__dot'));
    var prevBtn = (heroSection || hero).querySelector('.hero__arrow--prev');
    var nextBtn = (heroSection || hero).querySelector('.hero__arrow--next');
    var current = 0, timer = null;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function go(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === current); });
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === current); });
    }
    function play() {
      if (reduceMotion) return;
      stop();
      timer = window.setInterval(function () { go(current + 1); }, 6500);
    }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }

    if (prevBtn) prevBtn.addEventListener('click', function () { go(current - 1); play(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(current + 1); play(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); play(); }); });
    (heroSection || hero).addEventListener('mouseenter', stop);
    (heroSection || hero).addEventListener('mouseleave', play);

    /* touch swipe */
    var touchX = null;
    hero.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) { go(dx > 0 ? current - 1 : current + 1); play(); }
      touchX = null;
    }, { passive: true });

    go(0);
    play();
  }

  /* ============ Side-nav scrollspy (home) ============ */
  var sideDots = Array.prototype.slice.call(document.querySelectorAll('.side-nav__dot'));
  var spyIds = sideDots.map(function (d) { return (d.getAttribute('href') || '').replace('#', ''); })
    .filter(function (id) { return document.getElementById(id); });
  if (spyIds.length) {
    var updateSpy = function () {
      var y = window.scrollY + window.innerHeight * 0.38;
      var currentId = spyIds[0];
      spyIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= y) currentId = id;
      });
      sideDots.forEach(function (d) {
        d.classList.toggle('is-active', (d.getAttribute('href') || '').replace('#', '') === currentId);
      });
    };
    window.addEventListener('scroll', updateSpy, { passive: true });
    updateSpy();
  }

  /* ============ Product filter (products page — categorization v2) ============ */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var prodCards = document.querySelectorAll('.prod-card[data-category]');
  var resultsEl = document.getElementById('filterResults');
  var emptyEl = document.getElementById('emptyState');
  var FA_DIGITS = { '0': '۰', '1': '۱', '2': '۲', '3': '۳', '4': '۴', '5': '۵', '6': '۶', '7': '۷', '8': '۸', '9': '۹' };

  function toFaDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) { return FA_DIGITS[d]; });
  }

  function applyFilter(cat) {
    var visible = 0;
    prodCards.forEach(function (card) {
      var match = cat === 'all' || card.getAttribute('data-category') === cat;
      card.classList.toggle('is-hidden', !match);
      if (match) { visible++; }
    });
    if (resultsEl) {
      var fa = resultsEl.querySelector('[lang="fa"]');
      var en = resultsEl.querySelector('[lang="en"]');
      if (fa) { fa.textContent = 'نمایش ' + toFaDigits(visible) + ' از ' + toFaDigits(prodCards.length) + ' محصول'; }
      if (en) { en.textContent = 'Showing ' + visible + ' of ' + prodCards.length + ' products'; }
    }
    if (emptyEl) {
      emptyEl.classList.toggle('is-shown', visible === 0);
    }
  }

  if (filterBtns.length && prodCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        /* keep chip + rail card with the same category in sync */
        filterBtns.forEach(function (b) {
          var active = b.getAttribute('data-filter') === cat;
          b.classList.toggle('is-active', active);
          if (b.hasAttribute('aria-pressed')) {
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          }
        });
        applyFilter(cat);
        /* clicking a category rail card also focuses the product grid */
        if (btn.classList.contains('cat-card') && document.getElementById('products')) {
          var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          document.getElementById('products').scrollIntoView({
            behavior: reduce ? 'auto' : 'smooth', block: 'start'
          });
        }
      });
    });
    applyFilter('all');
  }

  /* ============ Cross-page inquiry prefill ============ */
  document.querySelectorAll('[data-inquire]').forEach(function (el) {
    el.addEventListener('click', function () {
      try {
        sessionStorage.setItem('hess-inquiry', JSON.stringify({
          product: el.getAttribute('data-inquire') || '',
          topic: el.getAttribute('data-topic') || 'price',
          message: el.getAttribute('data-msg') || ''
        }));
      } catch (e) {}
    });
  });

  /* ============ Contact form ============ */
  var form = document.querySelector('.contact__form');
  if (form) {
    var topicEl = form.elements.topic;
    var productEl = form.elements.productCat;
    var coopEl = form.elements.coopModel;
    var volumeEl = form.elements.orderVolume;
    var packEl = form.elements.packType;

    /* model -> topic linkage: choosing cooperation model sets the topic */
    if (coopEl && topicEl) {
      coopEl.addEventListener('change', function () {
        var m = coopEl.value;
        if (m && TOPIC_OPTIONS[m]) topicEl.value = m;
      });
    }

    function dictLabel(dict, val, lang) {
      return dict[val] ? dict[val][lang] : (val || '');
    }

    /* restore prefill from product cards (cross-page) */
    try {
      var saved = JSON.parse(sessionStorage.getItem('hess-inquiry') || 'null');
      if (saved) {
        sessionStorage.removeItem('hess-inquiry');
        if (topicEl && saved.topic && TOPIC_OPTIONS[saved.topic]) topicEl.value = saved.topic;
        if (productEl && saved.product && PRODUCT_OPTIONS[saved.product]) productEl.value = saved.product;
        if (saved.message) form.elements.message.value = saved.message;
        var status = form.querySelector('.form-status');
        var lang0 = html.lang === 'en' ? 'en' : 'fa';
        if (status) {
          status.textContent = lang0 === 'en'
            ? 'Your request was pre-filled from the selected product — review and submit.'
            : 'درخواست شما از روی محصول انتخاب‌شده پیش‌پر شد — بررسی و ارسال کنید.';
          status.className = 'form-status is-visible';
        }
      }
    } catch (e) {}

    var validators = {
      name:    function (v) { return v.trim().length >= 2 ? null : 'requiredName'; },
      phone:   function (v) {
        if (!v.trim()) return 'requiredPhone';
        return toEn(v).replace(/\D/g, '').length >= 8 ? null : 'invalidPhone';
      },
      email:   function (v) { return (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) ? null : 'invalidEmail'; },
      topic:   function (v) { return v ? null : 'requiredTopic'; },
      message: function (v) { return v.trim().length >= 4 ? null : 'requiredMsg'; }
    };

    function validateField(name) {
      var el = form.elements[name];
      if (!el) return null;
      var errKey = validators[name](el.value);
      var wrap = el.closest('.field');
      var errEl = wrap ? wrap.querySelector('.field__error') : null;
      var lang = html.lang === 'en' ? 'en' : 'fa';
      if (errKey) {
        if (wrap) wrap.classList.add('is-error');
        if (errEl) errEl.textContent = MESSAGES[errKey][lang];
        el.setAttribute('aria-invalid', 'true');
      } else {
        if (wrap) wrap.classList.remove('is-error');
        if (errEl) errEl.textContent = '';
        el.removeAttribute('aria-invalid');
      }
      return errKey;
    }

    Object.keys(validators).forEach(function (name) {
      var el = form.elements[name];
      if (!el) return;
      el.addEventListener('blur', function () { validateField(name); });
      el.addEventListener('input', function () {
        var wrap = el.closest('.field');
        if (wrap && wrap.classList.contains('is-error')) validateField(name);
      });
      el.addEventListener('change', function () { validateField(name); });
    });

    /* mailto compose (static hosting) */
    var mailtoBtn = document.getElementById('mailtoSend');
    if (mailtoBtn) {
      mailtoBtn.addEventListener('click', function () {
        var lang = html.lang === 'en' ? 'en' : 'fa';
        var g = function (n) { return (form.elements[n] && form.elements[n].value || '').trim(); };
        var lines = [
          (lang === 'en' ? 'Name: ' : 'نام: ') + g('name'),
          (lang === 'en' ? 'Company: ' : 'شرکت: ') + g('company'),
          (lang === 'en' ? 'Phone: ' : 'تلفن: ') + g('phone'),
          (lang === 'en' ? 'Email: ' : 'ایمیل: ') + g('email'),
          (lang === 'en' ? 'Topic: ' : 'موضوع: ') + dictLabel(TOPIC_OPTIONS, g('topic'), lang),
          (lang === 'en' ? 'Product category: ' : 'دسته محصول: ') + dictLabel(PRODUCT_OPTIONS, g('productCat'), lang),
          (lang === 'en' ? 'Cooperation model: ' : 'مدل همکاری: ') + dictLabel(MODEL_OPTIONS, g('coopModel'), lang),
          (lang === 'en' ? 'Approx. volume: ' : 'حجم تقریبی: ') + dictLabel(VOLUME_OPTIONS, g('orderVolume'), lang),
          (lang === 'en' ? 'Packaging: ' : 'بسته‌بندی: ') + dictLabel(PACK_OPTIONS, g('packType'), lang),
          '',
          g('message')
        ];
        var subject = encodeURIComponent('Hess Shimi — ' + dictLabel(TOPIC_OPTIONS, g('topic'), lang));
        var body = encodeURIComponent(lines.filter(function (l) { return l !== ''; }).join('\n'));
        window.location.href = 'mailto:info@example.com?subject=' + subject + '&body=' + body;
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(validators).forEach(function (name) {
        if (validateField(name) && !firstBad) firstBad = form.elements[name];
      });
      if (firstBad) { firstBad.focus(); return; }
      var btn = form.querySelector('button[type="submit"]');
      var lang = html.lang === 'en' ? 'en' : 'fa';
      btn.disabled = true;
      btn.textContent = MESSAGES.sending[lang];
      window.setTimeout(function () {
        btn.disabled = false;
        btn.innerHTML = '<span lang="fa">ارسال درخواست</span><span lang="en">Submit request</span>';
        var status = form.querySelector('.form-status');
        if (status) {
          status.textContent = MESSAGES.sent[lang];
          status.className = 'form-status is-visible';
        }
        form.reset();
      }, 450);
    });
  }

  /* ============ Reveal on scroll ============ */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    html.classList.add('js-anim');
    var revealEls = document.querySelectorAll('.reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -16px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ============ SCROLL-DRIVEN MOTION (cool effects) ============ */

  /* 1. Top scroll progress bar */
  var progressEl = document.createElement('div');
  progressEl.className = 'scroll-progress';
  progressEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressEl);
  function updateScrollProgress() {
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docH > 0 ? window.scrollY / docH : 0;
    progressEl.style.transform = 'scaleX(' + pct + ')';
  }
  updateScrollProgress();

  /* throttle helper */
  function throttle(fn, ms) {
    var t = 0, lastArgs;
    return function () {
      var now = Date.now(), args = arguments;
      if (now - t > ms) { t = now; fn.apply(null, args); }
      else { lastArgs = args; }
    };
  }

  /* 2. Hero parallax (bg moves slower, content moves up) */
  var heroEl = document.querySelector('.hero');
  if (heroEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroEl.classList.add('is-parallax');
    var onHeroScroll = function () {
      var y = window.scrollY;
      if (y > window.innerHeight) return;
      heroEl.style.setProperty('--scroll', y);
    };
    window.addEventListener('scroll', onHeroScroll, { passive: true });
    onHeroScroll();
  }

  /* 3. Hero stats — count-up animation on first view */
  var heroStats = Array.prototype.slice.call(document.querySelectorAll('.hero__stat b'));
  if (heroStats.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var faDigitsCount = '۰۱۲۳۴۵۶۷۸۹';
    function toFa(s){ return String(s).replace(/[0-9]/g, function(d){ return faDigitsCount[+d]; }); }
    function parseTarget(b) {
      /* animate only the visible language span — keep the bilingual markup intact */
      var faSpan = b.querySelector('[lang="fa"]');
      var enSpan = b.querySelector('[lang="en"]');
      var active = (document.documentElement.lang === 'en' && enSpan) ? enSpan : (faSpan || enSpan || b);
      var raw = (active.textContent || '').trim();
      var en = raw.replace(/[۰-۹]/g, function(d){ return String(faDigits.indexOf(d)); });
      var num = parseInt(en, 10);
      if (isNaN(num)) { return null; }
      return { num: num, original: raw, el: active, isFa: /[۰-۹]/.test(raw) };
    }
    var statsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var b = entry.target;
        var target = b.getAttribute('data-count') || parseTarget(b);
        if (typeof target === 'string') { statsObs.unobserve(b); return; }
        if (!target) { statsObs.unobserve(b); return; }
        var stat = b.closest('.hero__stat');
        if (stat) stat.classList.add('is-counting');
        var num = target.num, isFa = target.isFa;
        // Skip non-numeric values (e.g. QC, R&D) — just shimmer
        if (/^[0-9۰-۹]+$/.test(target.original)) {
          var start = 0, dur = 1200, t0 = null;
          function step(ts) {
            if (!t0) t0 = ts;
            var p = Math.min((ts - t0) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = Math.round(start + (num - start) * eased);
            target.el.textContent = isFa ? toFa(val) : val;
            if (p < 1) requestAnimationFrame(step);
            else target.el.textContent = target.original;
          }
          requestAnimationFrame(step);
        }
        statsObs.unobserve(b);
      });
    }, { threshold: 0.5 });
    heroStats.forEach(function (b) { statsObs.observe(b); });
  }

  /* 4. Staggered grids — observe .reveal-stagger containers */
  var staggerEls = document.querySelectorAll('.reveal-stagger');
  if (staggerEls.length && 'IntersectionObserver' in window) {
    var stagObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          stagObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    staggerEls.forEach(function (el) { stagObs.observe(el); });
  }

  /* 5. 3D tilt cards — cursor-driven subtle rotate */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      var rect;
      card.addEventListener('mouseenter', function () { rect = card.getBoundingClientRect(); });
      card.addEventListener('mousemove', function (e) {
        if (!rect) rect = card.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = (e.clientX - cx) / (rect.width / 2);
        var dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = 'perspective(800px) rotateY(' + (dx * 4) + 'deg) rotateX(' + (-dy * 4) + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* 6. Magnetic buttons — subtle cursor follow */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.btn-magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + (x * 0.18) + 'px,' + (y * 0.25) + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* 7. Parallax category sections — layered image depth */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var catSecs = Array.prototype.slice.call(document.querySelectorAll('.cat-sec'));
    catSecs.forEach(function (sec) { sec.setAttribute('data-parallax', ''); });
    var paraTicked = false;
    function updateParallax() {
      paraTicked = false;
      var vh = window.innerHeight;
      catSecs.forEach(function (sec) {
        var r = sec.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var center = r.top + r.height / 2;
        var offset = center - vh / 2;
        sec.style.setProperty('--para', offset);
      });
      /* Also subtle parallax on the big-script word */
      var words = document.querySelectorAll('.cat-sec__word');
      words.forEach(function (w) {
        var r = w.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var offset = (r.top + r.height / 2) - vh / 2;
        w.style.transform = 'translateY(' + (offset * -0.04) + 'px)';
      });
    }
    function rafParallax() { if (!paraTicked) { paraTicked = true; requestAnimationFrame(updateParallax); } }
    window.addEventListener('scroll', rafParallax, { passive: true });
    window.addEventListener('resize', rafParallax, { passive: true });
    updateParallax();
  }

  /* 8. Section enter — toggle a class for color/transition hooks */
  var sections = document.querySelectorAll('section[id], .cat-sec[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('is-entered');
      });
    }, { threshold: 0.2 });
    sections.forEach(function (s) { secObs.observe(s); });
  }

  /* 9. Count-up badges (history-card__num, step__num, pipe__num) */
  var countUps = document.querySelectorAll('.is-count-up');
  if (countUps.length && 'IntersectionObserver' in window) {
    var cuObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          cuObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    countUps.forEach(function (el) { cuObs.observe(el); });
  }

  /* 10. Reveal-mask headlines (text wipe-in) */
  var masks = document.querySelectorAll('.reveal-mask');
  if (masks.length && 'IntersectionObserver' in window) {
    var maskObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          maskObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    masks.forEach(function (m) { maskObs.observe(m); });
  }

  /* 11. Update scroll progress on scroll + resize */
  window.addEventListener('scroll', throttle(updateScrollProgress, 50), { passive: true });
  window.addEventListener('resize', updateScrollProgress, { passive: true });

  /* ============ Back to top ============ */
  var backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', function () {
      backTop.classList.toggle('is-visible', window.scrollY > 420);
    }, { passive: true });
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
