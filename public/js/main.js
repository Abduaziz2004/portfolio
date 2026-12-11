/* ==========================================================================
   Abduaziz Tojiboyev — Portfolio | main.js
   Barcha interaktivlik shu yerda. Sayt Node.js serversiz ham to'liq ishlaydi
   (GitHub Pages, oddiy hosting yoki index.html ni to'g'ridan-to'g'ri ochish).

   Tarkibi:
     1. Yordamchi funksiyalar
     2. Mavzu (dark / light)
     3. Kursor ortidagi yorug'lik
     4. Mobil menyu
     5. Loyihalar (kartalar + modal oyna)
     6. Scroll animatsiyalari va joriy bo'limni belgilash
     7. Typewriter effekti
     8. Ko'nikmalar filtri
     9. CLI terminal
    10. Nusxalash (clipboard)
    11. Aloqa formasi
    12. Mayda narsalar: profil rasmi, yil, "yuqoriga" tugmasi
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Yordamchilar ---------- */
  var CONTACT = {
    email: 'abduazizt2004@gmail.com',
    telegram: 'ADD_885',
    phone: '+998935033504',
    github: 'Abduaziz2004',
  };

  var qs = function (sel, root) { return (root || document).querySelector(sel); };
  var qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var toastEl = qs('#toast');
  var toastMsg = qs('#toast-message');
  var toastIcon = qs('#toast-icon');
  var toastTimer;

  function showToast(message, type) {
    toastMsg.textContent = message;
    toastIcon.className =
      'shrink-0 fa-solid ' +
      (type === 'error'
        ? 'fa-circle-exclamation text-red-400'
        : type === 'info'
          ? 'fa-circle-info text-sky-400'
          : 'fa-circle-check text-emerald-400');
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, type === 'info' ? 6000 : 3500);
  }

  /* ---------- 2. Dark / Light mavzu ---------- */
  var root = document.documentElement;
  var themeBtn = qs('#theme-toggle');
  var darkIcon = qs('#theme-toggle-dark-icon');
  var lightIcon = qs('#theme-toggle-light-icon');
  var themeMeta = qs('meta[name="theme-color"]');

  function syncTheme() {
    var isDark = root.classList.contains('dark');
    darkIcon.classList.toggle('hidden', isDark);
    lightIcon.classList.toggle('hidden', !isDark);
    themeBtn.setAttribute('aria-label', isDark ? "Yorug' mavzuga o'tish" : "Qorong'i mavzuga o'tish");
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#020617' : '#f8fafc');
  }

  function setTheme(dark) {
    root.classList.toggle('dark', dark);
    try { localStorage.setItem('color-theme', dark ? 'dark' : 'light'); } catch (_) { /* e'tiborsiz */ }
    syncTheme();
  }

  syncTheme();
  themeBtn.addEventListener('click', function () { setTheme(!root.classList.contains('dark')); });

  /* ---------- 3. Kursor ortidagi yorug'lik ---------- */
  var cursorGlow = qs('#cursor-glow');
  if (cursorGlow && !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var glowX = 0;
    var glowY = 0;
    var glowFrame = null;
    window.addEventListener(
      'pointermove',
      function (e) {
        glowX = e.clientX;
        glowY = e.clientY;
        cursorGlow.classList.add('is-active');
        if (glowFrame) return;
        glowFrame = requestAnimationFrame(function () {
          cursorGlow.style.transform = 'translate3d(' + (glowX - 250) + 'px,' + (glowY - 250) + 'px,0)';
          glowFrame = null;
        });
      },
      { passive: true }
    );
    document.documentElement.addEventListener('mouseleave', function () {
      cursorGlow.classList.remove('is-active');
    });
  }

  /* ---------- 4. Mobil menyu ---------- */
  var mobileMenu = qs('#mobile-menu');
  var mobileBtn = qs('#mobile-menu-btn');
  var mobileIcon = qs('i', mobileBtn);

  function setMobileMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileBtn.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
    mobileIcon.className = 'fa-solid text-lg ' + (open ? 'fa-xmark' : 'fa-bars');
  }

  mobileBtn.addEventListener('click', function () {
    setMobileMenu(mobileMenu.classList.contains('hidden'));
  });
  qsa('.mobile-link, #mobile-menu a').forEach(function (link) {
    link.addEventListener('click', function () { setMobileMenu(false); });
  });
  document.addEventListener('click', function (e) {
    if (!mobileMenu.classList.contains('hidden') && !e.target.closest('header')) setMobileMenu(false);
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) {
    if (e.matches) setMobileMenu(false);
  });

  /* ---------- 5. Loyihalar ---------- */
  var PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  var projectById = {};
  PROJECTS.forEach(function (p) { projectById[p.id] = p; });

  // Tailwind klasslari to'liq yozilgan bo'lishi shart (build vaqtida topilishi uchun)
  var THEMES = {
    brand: {
      card: 'hover:border-brand-500 focus-within:border-brand-500',
      cover: 'from-brand-900 to-slate-900',
      overlay: 'bg-brand-500/10 group-hover:bg-brand-500/20',
      icon: 'text-brand-400',
      badge: 'text-brand-300 border-brand-500/30',
      title: 'group-hover:text-brand-500',
      link: 'text-brand-500',
      chip: 'bg-brand-500/10 text-brand-600 dark:text-brand-300 border-brand-500/20',
      box: 'bg-brand-500/10 text-brand-500',
    },
    cyan: {
      card: 'hover:border-accent-cyan focus-within:border-accent-cyan',
      cover: 'from-slate-900 to-blue-950',
      overlay: 'bg-accent-cyan/10 group-hover:bg-accent-cyan/20',
      icon: 'text-accent-cyan',
      badge: 'text-accent-cyan border-accent-cyan/30',
      title: 'group-hover:text-accent-cyan',
      link: 'text-accent-cyan',
      chip: 'bg-accent-cyan/10 text-cyan-700 dark:text-cyan-300 border-accent-cyan/20',
      box: 'bg-accent-cyan/10 text-accent-cyan',
    },
    emerald: {
      card: 'hover:border-emerald-500 focus-within:border-emerald-500',
      cover: 'from-slate-900 to-emerald-950',
      overlay: 'bg-emerald-500/10 group-hover:bg-emerald-500/20',
      icon: 'text-emerald-400',
      badge: 'text-emerald-400 border-emerald-500/30',
      title: 'group-hover:text-emerald-500',
      link: 'text-emerald-500',
      chip: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
      box: 'bg-emerald-500/10 text-emerald-500',
    },
    pink: {
      card: 'hover:border-accent-pink focus-within:border-accent-pink',
      cover: 'from-slate-900 to-purple-950',
      overlay: 'bg-accent-pink/10 group-hover:bg-accent-pink/20',
      icon: 'text-accent-pink',
      badge: 'text-accent-pink border-accent-pink/30',
      title: 'group-hover:text-accent-pink',
      link: 'text-accent-pink',
      chip: 'bg-accent-pink/10 text-pink-700 dark:text-pink-300 border-accent-pink/20',
      box: 'bg-accent-pink/10 text-accent-pink',
    },
  };
  var themeOf = function (p) { return THEMES[p.theme] || THEMES.brand; };

  function renderProjectCards() {
    var grid = qs('#projects-grid');
    if (!grid) return;
    if (!PROJECTS.length) {
      grid.innerHTML = '<p class="col-span-full text-center text-sm text-slate-500">Loyihalar tez orada qo\'shiladi.</p>';
      return;
    }
    grid.innerHTML = PROJECTS.map(function (p) {
      var t = themeOf(p);
      return (
        '<article class="reveal glass-card rounded-3xl overflow-hidden group relative flex flex-col transition-all duration-300 hover:-translate-y-1 ' + t.card + '">' +
          '<div class="relative h-44 bg-gradient-to-br ' + t.cover + ' p-6 flex items-center justify-center overflow-hidden">' +
            '<div class="absolute inset-0 ' + t.overlay + ' transition-colors"></div>' +
            '<i class="' + escapeHtml(p.icon) + ' relative text-7xl ' + t.icon + ' group-hover:scale-110 transition-transform duration-500" aria-hidden="true"></i>' +
            '<span class="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono bg-slate-900/80 border ' + t.badge + '">' + escapeHtml(p.badge) + '</span>' +
          '</div>' +
          '<div class="p-6 flex-1 flex flex-col justify-between gap-4">' +
            '<div>' +
              '<h3 class="text-lg font-bold text-slate-900 dark:text-white transition-colors ' + t.title + '">' + escapeHtml(p.title) + '</h3>' +
              '<p class="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 mt-1.5 leading-relaxed">' + escapeHtml(p.summary) + '</p>' +
            '</div>' +
            '<button type="button" data-project="' + escapeHtml(p.id) + '" aria-label="' + escapeHtml(p.title) + ' — batafsil ko\'rish" ' +
              'class="stretched pt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 text-xs font-semibold text-left focus-visible:outline-none ' + t.link + '">' +
              '<span>Batafsil ko\'rish</span>' +
              '<i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  var modal = qs('#project-modal');
  var modalTitle = qs('#modal-title');
  var modalIcon = qs('#modal-icon');
  var modalBody = qs('#modal-body');
  var modalLinks = qs('#modal-links');
  var lastFocused = null;

  function openProjectModal(id, opener) {
    var p = projectById[id];
    if (!p) return;
    var t = themeOf(p);

    modalTitle.textContent = p.title;
    modalIcon.className = 'w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ' + t.box;
    modalIcon.innerHTML = '<i class="' + escapeHtml(p.icon) + '"></i>';

    var chips = (p.tech || []).map(function (tech) {
      return '<span class="px-2.5 py-1 rounded-full text-xs font-mono border ' + t.chip + '">' + escapeHtml(tech) + '</span>';
    }).join('');
    var features = (p.features || []).map(function (f) {
      return '<li class="flex gap-2"><i class="fa-solid fa-circle-check mt-0.5 ' + t.link + '" aria-hidden="true"></i><span>' + escapeHtml(f) + '</span></li>';
    }).join('');

    modalBody.innerHTML =
      '<p class="text-base">' + escapeHtml(p.description) + '</p>' +
      (chips ? '<div><h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Texnologiyalar</h4><div class="flex flex-wrap gap-2">' + chips + '</div></div>' : '') +
      (features ? '<div><h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Asosiy imkoniyatlar</h4><ul class="space-y-2">' + features + '</ul></div>' : '');

    var links = p.links || {};
    var linkHtml = '';
    if (links.github) {
      linkHtml += '<a href="' + escapeHtml(links.github) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold"><i class="fa-brands fa-github" aria-hidden="true"></i> Kodni ko\'rish</a>';
    }
    if (links.demo) {
      linkHtml += '<a href="' + escapeHtml(links.demo) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Demo</a>';
    }
    modalLinks.innerHTML = linkHtml;

    lastFocused = opener || document.activeElement;
    modal.classList.add('open');
    document.body.classList.add('overflow-hidden');
    qs('[data-close-modal]', modal).focus();
  }

  function closeProjectModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.classList.remove('overflow-hidden');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  renderProjectCards();

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-project]');
    if (trigger) openProjectModal(trigger.getAttribute('data-project'), trigger);
  });
  qsa('[data-close-modal]').forEach(function (btn) { btn.addEventListener('click', closeProjectModal); });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeProjectModal(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeProjectModal();
      else if (!mobileMenu.classList.contains('hidden')) { setMobileMenu(false); mobileBtn.focus(); }
    }
    // Modal ochiq bo'lsa, fokus uning ichida aylanadi
    if (e.key === 'Tab' && modal.classList.contains('open')) {
      var focusables = qsa('a[href], button:not([disabled])', modal);
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- 6. Scroll animatsiyalari va joriy bo'lim ---------- */
  var revealItems = qsa('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    // Bir guruhdagi elementlar ketma-ket paydo bo'lishi uchun kichik kechikish
    revealItems.forEach(function (el) {
      var siblings = qsa(':scope > .reveal', el.parentElement);
      var index = siblings.indexOf(el);
      if (index > 0) el.style.transitionDelay = Math.min(index, 6) * 80 + 'ms';
    });

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
          setTimeout(function () { el.style.transitionDelay = ''; }, 1400);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var navLinks = qsa('.nav-link');
  function setActiveSection(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    qsa('main section[id]').forEach(function (section) { spy.observe(section); });
  }

  /* ---------- 7. Typewriter ---------- */
  var words = [
    "Flutter'da ilovalar yarataman",
    "Kotlin'da Android ilovalar yozaman",
    'Android Studio bilan ishlayman',
    'Python va C++ dasturchiman',
    '3D modellar yarataman',
    'MS Office bilan bemalol ishlayman',
    'FarDTU talabasiman',
  ];
  var typewriterEl = qs('#typewriter');

  if (typewriterEl) {
    var wordIndex = 0;
    if (reducedMotion) {
      setInterval(function () {
        wordIndex = (wordIndex + 1) % words.length;
        typewriterEl.textContent = words[wordIndex];
      }, 3000);
    } else {
      var charIndex = words[0].length;
      var isDeleting = false;
      var tick = function () {
        var current = words[wordIndex];
        var delay;
        if (!isDeleting && charIndex === current.length) {
          isDeleting = true;
          delay = 1800;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          delay = 300;
        } else {
          charIndex += isDeleting ? -1 : 1;
          typewriterEl.textContent = words[wordIndex].substring(0, charIndex);
          delay = isDeleting ? 40 : 80;
        }
        setTimeout(tick, delay);
      };
      setTimeout(tick, 1200);
    }
  }

  /* ---------- 8. Ko'nikmalar filtri ---------- */
  var skillButtons = qsa('.skill-btn');
  var skillCards = qsa('.skill-card');

  skillButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var category = btn.getAttribute('data-filter');
      skillButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      skillCards.forEach(function (card) {
        var visible = category === 'all' || card.getAttribute('data-category') === category;
        card.classList.toggle('hidden', !visible);
        if (visible) card.classList.add('is-visible');
      });
    });
  });

  /* ---------- 9. CLI terminal ---------- */
  var terminalForm = qs('#terminal-form');
  var terminalInput = qs('#terminal-input');
  var terminalBody = qs('#terminal-body');
  var cmdHistory = [];
  var historyIndex = 0;

  var link = function (href, text) {
    return '<a href="' + href + '" target="_blank" rel="noopener noreferrer" class="text-accent-cyan underline underline-offset-2 hover:text-white">' + text + '</a>';
  };

  var commands = {
    help: {
      desc: "Mavjud buyruqlar ro'yxati",
      run: function () {
        return '<p class="text-amber-400">Mavjud buyruqlar:</p>' +
          Object.keys(commands).map(function (name) {
            return '<p><span class="text-white font-bold inline-block w-24">' + name + '</span><span class="text-slate-400">— ' + commands[name].desc + '</span></p>';
          }).join('');
      },
    },
    about: {
      desc: 'Abduaziz haqida qisqacha',
      run: function () {
        return "Abduaziz Tojiboyev — FarDTU talabasi. Android Studio'da Flutter va Kotlin bilan mobil ilovalar yaratadi; Python/C++, 3ds Max, Cisco va MS Office bilan ishlaydi. Shiori: <span class=\"text-amber-300\">“Harakat qil, to‘xtab qolma.”</span>";
      },
    },
    skills: {
      desc: "Asosiy ko'nikmalar",
      run: function () {
        var list = [['MS Office', 90], ['Flutter & Dart', 80], ['Android Studio', 80], ['Python', 80], ['Kotlin', 75], ['HTML/CSS/JS', 75], ['C++', 70], ['Cisco Packet Tracer', 70], ['3ds Max', 65], ['Ingliz tili (B2)', 65]];
        return list.map(function (s) {
          var filled = Math.round(s[1] / 10);
          return '<p><span class="inline-block w-44">' + s[0] + '</span><span class="text-emerald-400">' + '█'.repeat(filled) + '</span><span class="text-slate-700">' + '░'.repeat(10 - filled) + '</span> ' + s[1] + '%</p>';
        }).join('');
      },
    },
    mobile: {
      desc: 'Mobil dasturlash (Flutter, Kotlin)',
      run: function () {
        return '<p class="text-sky-400">📱 Mobil dasturlash — Android Studio</p>' +
          '<p>• <span class="text-white">Flutter (Dart)</span> — Android va iOS uchun kross-platforma ilovalar</p>' +
          '<p>• <span class="text-white">Kotlin</span> — native Android ilovalar</p>' +
          '<p>• Emulyator, debugging, Gradle, APK yig\'ish</p>' +
          '<p>• Material Design asosida chiroyli UI</p>';
      },
    },
    office: {
      desc: 'MS Office ko\'nikmalari',
      run: function () {
        return '<p><span class="text-blue-400">Word</span>       — rasmiy hujjatlar, formatlash</p>' +
          '<p><span class="text-green-400">Excel</span>      — formulalar, jadvallar, diagrammalar</p>' +
          '<p><span class="text-orange-400">PowerPoint</span> — ta\'sirli taqdimotlar</p>';
      },
    },
    projects: {
      desc: "Loyihalar ro'yxati",
      run: function () {
        if (!PROJECTS.length) return "Hozircha loyihalar yo'q.";
        return PROJECTS.map(function (p, i) {
          return '<p><span class="text-amber-400">[' + (i + 1) + ']</span> ' + escapeHtml(p.title) + ' <span class="text-slate-500">(' + escapeHtml(p.badge) + ')</span></p>';
        }).join('') + '<p class="text-slate-500 mt-1">Batafsil: <span class="text-white">open 1</span></p>';
      },
    },
    open: {
      desc: "Loyihani ochish (masalan: open 2)",
      run: function (args) {
        var n = parseInt(args[0], 10);
        var p = PROJECTS[n - 1] || projectById[args[0]];
        if (!p) return '<span class="text-red-400">Loyiha raqamini kiriting: open 1 … open ' + PROJECTS.length + '</span>';
        setTimeout(function () { openProjectModal(p.id, terminalInput); }, 150);
        return 'Ochilmoqda: ' + escapeHtml(p.title) + ' …';
      },
    },
    contact: {
      desc: "Aloqa ma'lumotlari",
      run: function () {
        return '<p>Telegram: ' + link('https://t.me/' + CONTACT.telegram, '@' + CONTACT.telegram) + '</p>' +
          '<p>Email:    ' + link('mailto:' + CONTACT.email, CONTACT.email) + '</p>' +
          '<p>Telefon:  ' + link('tel:' + CONTACT.phone, '+998 93 503 35 04') + '</p>';
      },
    },
    github: {
      desc: 'GitHub profil',
      run: function () { return link('https://github.com/' + CONTACT.github, 'github.com/' + CONTACT.github); },
    },
    education: {
      desc: "Ta'lim joyi",
      run: function () { return "Farg'ona davlat texnika universiteti (FarDTU) — axborot texnologiyalari."; },
    },
    theme: {
      desc: "Mavzuni almashtirish (dark/light)",
      run: function (args) {
        var want = (args[0] || '').toLowerCase();
        var dark = want === 'dark' ? true : want === 'light' ? false : !root.classList.contains('dark');
        setTheme(dark);
        return 'Mavzu: ' + (dark ? 'dark 🌙' : 'light ☀️');
      },
    },
    date: {
      desc: 'Joriy sana va vaqt',
      run: function () {
        return new Date().toLocaleString('uz-UZ', { dateStyle: 'full', timeStyle: 'short' });
      },
    },
    whoami: {
      desc: 'Siz kimsiz?',
      run: function () { return 'mehmon — portfolio tashrifchisi 👋'; },
    },
    echo: {
      desc: 'Matnni qaytaradi',
      run: function (args) { return escapeHtml(args.join(' ')); },
    },
    clear: {
      desc: 'Ekranni tozalash',
      run: function () { terminalBody.innerHTML = ''; return null; },
    },
  };
  var commandNames = Object.keys(commands);

  function runCommand(raw) {
    var input = raw.trim();
    if (!input) return;
    cmdHistory.push(input);
    historyIndex = cmdHistory.length;

    var parts = input.split(/\s+/);
    var name = parts[0].toLowerCase();
    var args = parts.slice(1);

    if (name === 'clear') { commands.clear.run(); return; }

    var line = document.createElement('div');
    line.innerHTML = '<span class="text-accent-cyan">abduaziz$&nbsp;</span><span class="text-white">' + escapeHtml(input) + '</span>';
    terminalBody.appendChild(line);

    var out = document.createElement('div');
    out.className = 'text-slate-300 ml-2 mb-2 space-y-0.5 whitespace-pre-wrap break-words';
    if (commands[name]) {
      out.innerHTML = commands[name].run(args);
    } else if (name === 'sudo') {
      out.innerHTML = '<span class="text-amber-400">Kechirasiz, bu yerda root huquqi yo\'q 🙂</span>';
    } else {
      out.innerHTML = '<span class="text-red-400">Noma\'lum buyruq: \'' + escapeHtml(name) + "'. Yordam uchun 'help' deb yozing.</span>";
    }
    terminalBody.appendChild(out);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  terminalForm.addEventListener('submit', function (e) {
    e.preventDefault();
    runCommand(terminalInput.value);
    terminalInput.value = '';
  });

  terminalInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        e.preventDefault();
        terminalInput.value = cmdHistory[--historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyIndex = Math.min(historyIndex + 1, cmdHistory.length);
      terminalInput.value = cmdHistory[historyIndex] || '';
    } else if (e.key === 'Tab' && terminalInput.value.trim()) {
      // Avtoto'ldirish
      e.preventDefault();
      var prefix = terminalInput.value.trim().toLowerCase();
      var matches = commandNames.filter(function (c) { return c.indexOf(prefix) === 0; });
      if (matches.length === 1) terminalInput.value = matches[0] + ' ';
      else if (matches.length > 1) {
        var hint = document.createElement('div');
        hint.className = 'text-slate-500 ml-2';
        hint.textContent = matches.join('   ');
        terminalBody.appendChild(hint);
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    }
  });

  terminalBody.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    if (!String(window.getSelection())) terminalInput.focus({ preventScroll: true });
  });

  qsa('[data-cmd]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      runCommand(btn.getAttribute('data-cmd'));
      terminalInput.focus({ preventScroll: true });
    });
  });

  /* ---------- 10. Nusxalash ---------- */
  function copyToClipboard(text, label) {
    var done = function () { showToast(label + ' nusxalandi!'); };
    var fallback = function () {
      var tmp = document.createElement('textarea');
      tmp.value = text;
      tmp.setAttribute('readonly', '');
      tmp.className = 'fixed -left-[9999px]';
      document.body.appendChild(tmp);
      tmp.select();
      try { document.execCommand('copy'); done(); } catch (_) { showToast("Nusxalab bo'lmadi", 'error'); }
      tmp.remove();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  qsa('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyToClipboard(btn.getAttribute('data-copy'), btn.getAttribute('data-label'));
    });
  });

  /* ---------- 11. Aloqa formasi ---------- */
  // 1) Node.js server bo'lsa — xabar serverga (va Telegram'ga) yuboriladi.
  // 2) Server bo'lmasa (GitHub Pages, faylni to'g'ridan-to'g'ri ochish) —
  //    tayyor xat bilan pochta ilovasi ochiladi. Shunday qilib forma doim ishlaydi.
  var contactForm = qs('#contact-form');
  var formStatus = qs('#form-status');
  var messageField = qs('#form-message');
  var messageCounter = qs('#message-counter');
  var submitBtn = qs('button[type="submit"]', contactForm);
  var submitLabel = qs('span', submitBtn);

  var fields = {
    name: qs('#form-name'),
    contact: qs('#form-contact'),
    subject: qs('#form-subject'),
    message: messageField,
  };

  var STATUS_STYLES = {
    error: 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20',
    info: 'bg-brand-500/10 text-brand-700 dark:text-brand-200 border border-brand-500/20',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20',
  };

  function setStatus(type, html) {
    if (!type) {
      formStatus.className = 'hidden';
      formStatus.innerHTML = '';
      return;
    }
    formStatus.className = 'rounded-xl px-4 py-3 text-sm leading-relaxed ' + STATUS_STYLES[type];
    formStatus.innerHTML = html;
  }

  function updateCounter() {
    messageCounter.textContent = messageField.value.length + ' / 2000';
  }
  messageField.addEventListener('input', updateCounter);

  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener('input', function () { fields[key].removeAttribute('aria-invalid'); });
  });

  function validate(payload) {
    var firstInvalid = null;
    var message = '';
    Object.keys(fields).forEach(function (key) {
      var empty = !payload[key];
      var short = key === 'message' && payload.message && payload.message.length < 10;
      if (empty || short) {
        fields[key].setAttribute('aria-invalid', 'true');
        if (!firstInvalid) {
          firstInvalid = fields[key];
          message = short ? "Xabar kamida 10 ta belgidan iborat bo'lsin." : "Iltimos, barcha maydonlarni to'ldiring.";
        }
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return message;
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitLabel.textContent = loading ? 'Yuborilmoqda…' : 'Xabarni yuborish';
  }

  function sendToServer(payload) {
    // Faylni to'g'ridan-to'g'ri ochganda yoki GitHub Pages'da server (API) bo'lmaydi
    if (location.protocol === 'file:' || /\.github\.io$/i.test(location.hostname) || typeof fetch !== 'function') {
      return Promise.resolve('unavailable');
    }

    var controller = 'AbortController' in window ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;

    return fetch('api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined,
    })
      .then(function (res) {
        var isJson = (res.headers.get('content-type') || '').indexOf('application/json') !== -1;
        if (!isJson) return 'unavailable'; // statik hosting HTML qaytaradi (404/405)
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (res.ok) return 'sent';
          var err = new Error(data.error || 'Xabar yuborilmadi');
          err.fromServer = true;
          throw err;
        });
      }, function () { return 'unavailable'; }) // tarmoq xatosi yoki server yo'q
      .finally(function () { if (timer) clearTimeout(timer); });
  }

  function openMailFallback(payload) {
    var subject = 'Portfolio: ' + payload.subject;
    var body = payload.message + '\n\n—\nIsm: ' + payload.name + '\nAloqa: ' + payload.contact;
    window.location.href =
      'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    setStatus(null);

    var payload = {
      name: fields.name.value.trim(),
      contact: fields.contact.value.trim(),
      subject: fields.subject.value.trim(),
      message: fields.message.value.trim(),
      website: qs('#form-website').value, // spam tuzog'i
    };

    var error = validate(payload);
    if (error) {
      setStatus('error', escapeHtml(error));
      return;
    }

    setLoading(true);
    sendToServer(payload)
      .then(function (result) {
        if (result === 'sent') {
          setStatus('success', '<i class="fa-solid fa-circle-check mr-1" aria-hidden="true"></i> Rahmat, ' + escapeHtml(payload.name) + '! Xabaringiz qabul qilindi — tez orada javob beraman.');
          showToast('Xabaringiz yuborildi!');
          contactForm.reset();
          updateCounter();
          return;
        }
        openMailFallback(payload);
        setStatus(
          'info',
          '<i class="fa-solid fa-envelope-open-text mr-1" aria-hidden="true"></i> Xabaringiz pochta ilovangizda tayyorlandi — uni o\'sha yerdan yuboring. ' +
            'Ilova ochilmagan bo\'lsa, to\'g\'ridan-to\'g\'ri yozing: ' +
            '<a class="underline font-semibold" href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a> yoki ' +
            '<a class="underline font-semibold" href="https://t.me/' + CONTACT.telegram + '" target="_blank" rel="noopener noreferrer">Telegram @' + CONTACT.telegram + '</a>.'
        );
        showToast('Pochta ilovasi ochilmoqda…', 'info');
      })
      .catch(function (err) {
        setStatus('error', escapeHtml(err.message || "Xatolik yuz berdi. Telegram orqali yozing: @" + CONTACT.telegram));
        showToast(err.message || 'Xatolik yuz berdi', 'error');
      })
      .finally(function () { setLoading(false); });
  });


  /* ---------- 13. Kreativ effektlar (v2) ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Hero ismini harflarga bo'lish (ekran o'quvchilar uchun to'liq matn saqlanadi)
  function splitText(el, baseDelay) {
    var text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    Array.prototype.forEach.call(text, function (ch, i) {
      var span = document.createElement('span');
      span.className = 'char';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = ch;
      span.style.animationDelay = baseDelay + i * 0.04 + 's';
      el.appendChild(span);
    });
    // Animatsiya tugagach oddiy matnga qaytaramiz — shunda gradient rang yana ishlaydi
    setTimeout(function () {
      el.textContent = text;
      el.removeAttribute('aria-label');
    }, (baseDelay + text.length * 0.04 + 0.75) * 1000);
  }

  // Yuklanish ekrani -> hero animatsiyalari
  var preloader = qs('#preloader');
  var loadedOnce = false;
  function finishLoading() {
    if (loadedOnce) return;
    loadedOnce = true;
    if (!reducedMotion) qsa('.split-text').forEach(function (el) { splitText(el, 0.25); });
    root.classList.add('is-loaded');
    if (preloader) {
      preloader.classList.add('is-done');
      setTimeout(function () { preloader.remove(); }, 700);
    }
    qsa('.hero-in').forEach(function (el, i) {
      el.style.transitionDelay = 0.15 + i * 0.1 + 's';
    });
  }
  if (document.readyState === 'complete') setTimeout(finishLoading, 250);
  else window.addEventListener('load', function () { setTimeout(finishLoading, 250); });
  setTimeout(finishLoading, 2500); // sekin internetda ham uzoq kutdirmaymiz

  // Texnologiyalar lentasi: uzluksiz aylanishi uchun ro'yxatni ikki marta takrorlaymiz
  qsa('.marquee-track').forEach(function (track) {
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var clone = li.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  });

  // Raqamlarni 0 dan sanash
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var start = null;
    var duration = 1400;
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reducedMotion && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        setTimeout(function () { animateCount(entry.target); }, loadedOnce ? 0 : 900);
      });
    }, { threshold: 0.6 });
    qsa('[data-count]').forEach(function (el) { el.textContent = '0'; countObserver.observe(el); });
  }

  // 3D qiyshayish (faqat sichqoncha bilan)
  if (finePointer && !reducedMotion) {
    qsa('[data-tilt]').forEach(function (el) {
      var max = el.classList.contains('phone') || el.closest('.hero-photo') ? 10 : 6;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform 0.12s ease-out';
        el.style.transform = 'perspective(900px) rotateX(' + (-y * max).toFixed(2) + 'deg) rotateY(' + (x * max).toFixed(2) + 'deg) translateZ(0)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transition = 'transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)';
        el.style.transform = '';
      });
    });

    // Magnit tugmalar
    qsa('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        el.style.transform = 'translate(' + (x * 0.18).toFixed(1) + 'px,' + (y * 0.25).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  // Telefon maketi: soat va ekranlarni almashtirish
  var phoneClock = qs('#phone-clock');
  if (phoneClock) {
    var setClock = function () {
      var d = new Date();
      phoneClock.textContent = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0');
    };
    setClock();
    setInterval(setClock, 30000);
  }
  var slides = qsa('.phone-slide');
  var slideIndex = 0;
  var phoneVisible = false;
  if (slides.length > 1 && !reducedMotion) {
    setInterval(function () {
      if (!phoneVisible || document.hidden) return;
      var current = slides[slideIndex];
      slideIndex = (slideIndex + 1) % slides.length;
      current.classList.remove('is-active');
      current.classList.add('is-leaving');
      setTimeout(function () { current.classList.remove('is-leaving'); }, 650);
      slides[slideIndex].classList.add('is-active');
    }, 3200);
  }

  // Kod oynasi: Flutter / Kotlin namunasi "yozilib" chiqadi
  var CODE = {
    flutter:
      "import 'package:flutter/material.dart';\n\n" +
      'void main() => runApp(const MyApp());\n\n' +
      'class MyApp extends StatelessWidget {\n' +
      '  const MyApp({super.key});\n\n' +
      '  @override\n' +
      '  Widget build(BuildContext context) {\n' +
      '    return MaterialApp(\n' +
      "      title: 'Abduaziz App',\n" +
      '      theme: ThemeData(useMaterial3: true),\n' +
      '      home: const HomePage(), // 🚀\n' +
      '    );\n' +
      '  }\n' +
      '}',
    kotlin:
      'class MainActivity : AppCompatActivity() {\n\n' +
      '    override fun onCreate(savedInstanceState: Bundle?) {\n' +
      '        super.onCreate(savedInstanceState)\n' +
      '        setContentView(R.layout.activity_main)\n\n' +
      '        val button = findViewById<Button>(R.id.startButton)\n' +
      '        button.setOnClickListener {\n' +
      '            // Foydalanuvchiga xabar 👋\n' +
      '            Toast.makeText(this, "Salom, dunyo!", Toast.LENGTH_SHORT).show()\n' +
      '        }\n' +
      '    }\n' +
      '}',
  };
  var KEYWORDS = /^(import|void|class|extends|const|return|override|fun|val|var|super|this|true|false|null)$/;

  function highlight(code) {
    var re = /(\/\/[^\n]*)|('[^'\n]*'?|"[^"\n]*"?)|(@\w+)|([A-Za-z_]\w*)/g;
    var out = '';
    var last = 0;
    var m;
    while ((m = re.exec(code))) {
      out += escapeHtml(code.slice(last, m.index));
      var tok = escapeHtml(m[0]);
      if (m[1]) out += '<span class="c">' + tok + '</span>';
      else if (m[2]) out += '<span class="s">' + tok + '</span>';
      else if (m[3]) out += '<span class="f">' + tok + '</span>';
      else if (KEYWORDS.test(m[4])) out += '<span class="k">' + tok + '</span>';
      else if (/^[A-Z]/.test(m[4])) out += '<span class="t">' + tok + '</span>';
      else out += tok;
      last = re.lastIndex;
    }
    return out + escapeHtml(code.slice(last));
  }

  var codeView = qs('#code-view');
  var codeTabs = qsa('[data-code-tab]');
  var typingTimer = null;
  var codeStarted = false;

  function showCode(lang) {
    var full = CODE[lang];
    clearTimeout(typingTimer);
    codeTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-code-tab') === lang)); });
    if (reducedMotion) { codeView.innerHTML = highlight(full); return; }
    var n = 0;
    (function type() {
      n = Math.min(n + 3, full.length);
      codeView.innerHTML = highlight(full.slice(0, n));
      if (n < full.length) typingTimer = setTimeout(type, 24);
      else typingTimer = setTimeout(function () { showCode(lang === 'flutter' ? 'kotlin' : 'flutter'); }, 4500);
    })();
  }
  codeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { codeStarted = true; showCode(tab.getAttribute('data-code-tab')); });
  });

  var mobileSection = qs('#mobile');
  if (codeView && mobileSection) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        phoneVisible = entries[0].isIntersecting;
        if (phoneVisible && !codeStarted) { codeStarted = true; showCode('flutter'); }
      }, { threshold: 0.2 }).observe(mobileSection);
    } else {
      phoneVisible = true;
      showCode('flutter');
    }
  }

  /* ---------- 12. Mayda narsalar ---------- */
  // Profil rasmi yuklanmasa — chiroyli zaxira ko'rinadi
  var avatar = qs('#profile-photo');
  var fallbackAvatar = qs('.fallback-avatar');
  function showAvatarFallback() {
    avatar.classList.add('hidden');
    fallbackAvatar.classList.remove('hidden');
    fallbackAvatar.classList.add('flex');
  }
  if (avatar && fallbackAvatar) {
    if (avatar.complete && avatar.naturalWidth === 0) showAvatarFallback();
    else avatar.addEventListener('error', showAvatarFallback);
  }

  // Footer yili
  qs('#current-year').textContent = new Date().getFullYear();

  // "Yuqoriga" tugmasi
  var backToTop = qs('#back-to-top');
  var progressBar = qs('#scroll-progress');
  var scrollTicking = false;
  window.addEventListener(
    'scroll',
    function () {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(function () {
        backToTop.classList.toggle('show', window.scrollY > 600);
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar) progressBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
        scrollTicking = false;
      });
    },
    { passive: true }
  );
})();
