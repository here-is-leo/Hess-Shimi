
(function(){
  // Language toggle with localStorage persistence
  var html = document.documentElement;
  var toggle = document.getElementById('langToggle');
  var stored = null;
  try { stored = localStorage.getItem('hess-lang'); } catch(e){}
  if (stored === 'en' || stored === 'fa') { setLang(stored); }

  function setLang(lang){
    html.lang = lang;
    html.dir = (lang === 'en') ? 'ltr' : 'rtl';
    try { localStorage.setItem('hess-lang', lang); } catch(e){}
    // update document title — per-page bilingual title map
    var titleMap = {
      'index.html': { fa:'حس شیمی | تولیدکننده محصولات شوینده و بهداشتی', en:'Hess Shimi | Detergent & Hygiene Products Manufacturer' },
      'about.html': { fa:'درباره حس شیمی | مجموعه تولیدی محصولات شوینده و بهداشتی', en:'About Hess Shimi | Detergent & Hygiene Products Manufacturer' },
      'quality.html': { fa:'کیفیت و نوآوری | حس شیمی', en:'Quality & Innovation | Hess Shimi' },
      'exports.html': { fa:'همکاری تجاری و صادرات | حس شیمی', en:'Cooperation & Exports | Hess Shimi' },
      'contact.html': { fa:'تماس با حس شیمی', en:'Contact Hess Shimi' },
      '404.html': { fa:'صفحه یافت نشد | حس شیمی', en:'Page not found | Hess Shimi' }
    };
    var path = location.pathname.split('/').pop() || 'index.html';
    var entry = titleMap[path] || titleMap['index.html'];
    document.title = (lang === 'en') ? entry.en : entry.fa;
    // fire event for any listeners
    document.dispatchEvent(new CustomEvent('langchange', {detail:{lang:lang}}));
  }

  toggle.addEventListener('click', function(){
    var newLang = (html.lang === 'en') ? 'fa' : 'en';
    setLang(newLang);
  });

  // Update active nav link on scroll — only on pages with anchor sections (index.html)
  // On other pages, the HTML-set nav__link--active class is preserved.
  var navLinks = document.querySelectorAll('.nav__link');
  var sections = ['hero','products','quality','about','exports','contact'];
  var hasAnchorSections = sections.some(function(id){ return document.getElementById(id) !== null; });
  if (hasAnchorSections) {
    function updateActive(){
      var scrollY = window.scrollY + 120;
      var current = 'hero';
      sections.forEach(function(id){
        var el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = id;
      });
      navLinks.forEach(function(link){
        var href = link.getAttribute('href').replace('#','').replace('index.html','hero').replace('.html','');
        if (href === current) link.classList.add('nav__link--active');
        else link.classList.remove('nav__link--active');
      });
    }
    window.addEventListener('scroll', updateActive, {passive:true});
    updateActive();
  }

  // Update document title per language AND per page (preserves page-specific title)
  // The title is updated by setLang() below using the current page's <title>

  // Form placeholder localization (since <option> can't hold nested spans, set initial)
  // Set placeholders on inputs based on lang
  function updatePlaceholders(){
    var lang = html.lang;
    var map = {
      name: lang === 'en' ? 'e.g. Ali Rezaei' : 'مثلاً علی رضایی',
      company: lang === 'en' ? 'Optional' : 'اختیاری',
      phone: lang === 'en' ? 'e.g. +98 912 000 0000' : 'مثلاً ۰۹۱۲۰۰۰۰۰۰۰',
      email: 'example@mail.com',
      message: lang === 'en' ? 'Product, approximate volume, and details...' : 'محصول مورد نظر، حجم تقریبی سفارش و توضیحات...'
    };
    Object.keys(map).forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.setAttribute('placeholder', map[id]);
    });
    // select placeholder option text
    var topic = document.getElementById('topic');
    if (topic) {
      var firstOpt = topic.querySelector('option[value=""]');
      if (firstOpt) firstOpt.textContent = (lang === 'en') ? 'Select…' : 'انتخاب کنید…';
    }
  }
  updatePlaceholders();
  document.addEventListener('langchange', updatePlaceholders);

  // Form submit (no backend — prevent default and show confirmation)
  var form = document.querySelector('.contact__form');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var orig = btn.innerHTML;
      var lang = html.lang;
      btn.innerHTML = lang === 'en' ? 'Sent — we will be in touch' : 'ارسال شد — به‌زودی تماس می‌گیریم';
      btn.style.background = '#15803D';
      btn.style.boxShadow = '0 12px 32px rgba(20,83,45,.25)';
      setTimeout(function(){
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.style.boxShadow = '';
        form.reset();
      }, 3500);
    });
  }
})();
