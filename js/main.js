(() => {
  const root = document.documentElement;
  const body = document.body;
  const languageButton = document.querySelector('[data-language-toggle]');
  const themeButton = document.querySelector('[data-theme-toggle]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('.primary-nav');
  const translations = () => [...document.querySelectorAll('[data-en][data-ar]')];

  const socialProfiles = [
    {
      name: 'LinkedIn',
      className: 'linkedin',
      url: 'https://www.linkedin.com/in/ahmed-witwit-8579611a/',
      description: ['Professional updates and connections.', 'للتواصل المهني ومتابعة المستجدات.'],
      action: ['Visit LinkedIn', 'زيارة LinkedIn'],
      icon: '<path d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM3.7 9h3v11h-3zm5.2 0h2.9v1.5h.1a3.2 3.2 0 0 1 2.9-1.7c3.1 0 3.7 2 3.7 4.7V20h-3v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3V9Z"/>'
    },
    {
      name: 'Facebook',
      className: 'facebook',
      url: 'https://www.facebook.com/alwitwity/',
      description: ['Community news and updates.', 'أخبار المجتمع وآخر المستجدات.'],
      action: ['Visit Facebook', 'زيارة Facebook'],
      icon: '<path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.6v3.1h2.7v8h3.2Z"/>'
    },
    {
      name: 'Instagram',
      className: 'instagram',
      url: 'https://www.instagram.com/alwitwity/',
      description: ['Photos and moments from my work.', 'صور ومحطات من مسيرتي المهنية.'],
      action: ['Visit Instagram', 'زيارة Instagram'],
      icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="instagram-dot" cx="17.7" cy="6.7" r="1"/>'
    },
    {
      name: 'Academia.edu',
      className: 'academia',
      url: 'https://gmu.academia.edu/AhmedWitwit',
      description: ['Academic profile and publications.', 'الملف الأكاديمي والمنشورات.'],
      action: ['Visit Academia.edu', 'زيارة Academia.edu'],
      icon: '<path d="M12 2.8 2.5 8v1.6h19V8L12 2.8ZM5 11.5h2.3v6.2H5zm5.9 0h2.3v6.2h-2.3zm5.8 0H19v6.2h-2.3zM3.5 20h17v1.5h-17z"/>'
    }
  ];

  function makeSocialIcon(profile) {
    const icon = document.createElement('span');
    icon.className = `social-logo${profile.className === 'academia' ? ' academia-mark' : ''}`;
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = `<svg viewBox="0 0 24 24">${profile.icon}</svg>`;
    return icon;
  }

  function makeSocialSection() {
    const section = document.createElement('section');
    section.className = 'page-width section-block connect-section';
    section.setAttribute('aria-labelledby', 'connect-title');
    section.innerHTML = '<div class="section-heading"><div><p class="eyebrow" data-en="LET’S CONNECT" data-ar="لنتواصل">LET’S CONNECT</p><h2 id="connect-title" data-en="Connect With Me" data-ar="تواصل معي">Connect With Me</h2></div><p class="section-note" data-en="Follow my professional work, updates, and publications." data-ar="تابعوا عملي المهني وآخر المستجدات والمنشورات.">Follow my professional work, updates, and publications.</p></div><div class="social-card-grid"></div>';
    const cards = section.querySelector('.social-card-grid');
    socialProfiles.forEach((profile) => {
      const card = document.createElement('article');
      card.className = `social-card social-${profile.className}`;
      const head = document.createElement('div');
      head.className = 'social-card-head';
      head.append(makeSocialIcon(profile));
      const title = document.createElement('h3');
      title.textContent = profile.name;
      head.append(title);
      const description = document.createElement('p');
      description.dataset.en = profile.description[0];
      description.dataset.ar = profile.description[1];
      description.textContent = profile.description[0];
      const link = document.createElement('a');
      link.className = 'social-button';
      link.href = profile.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `Visit Ahmed Jawad Witwit on ${profile.name}`);
      const action = document.createElement('span');
      action.dataset.en = profile.action[0];
      action.dataset.ar = profile.action[1];
      action.textContent = profile.action[0];
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      link.append(action, arrow);
      card.append(head, description, link);
      cards.append(card);
    });
    return section;
  }

  function addSocialProfiles() {
    const section = makeSocialSection();
    const placeholder = document.querySelector('[data-social-connect]');
    if (placeholder) {
      placeholder.replaceWith(section);
    } else {
      document.querySelector('.contact-layout')?.after(section);
    }

    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const footerLinks = document.createElement('nav');
    footerLinks.className = 'social-footer page-width';
    footerLinks.setAttribute('aria-label', 'Connect with Ahmed Jawad Witwit');
    socialProfiles.forEach((profile) => {
      const link = document.createElement('a');
      link.className = `social-footer-link social-${profile.className}`;
      link.href = profile.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(makeSocialIcon(profile), document.createTextNode(profile.name));
      footerLinks.append(link);
    });
    footer.append(footerLinks);
  }

  addSocialProfiles();

  const getPreference = (key) => {
    try { return window.localStorage.getItem(key); } catch { return null; }
  };
  const setPreference = (key, value) => {
    try { window.localStorage.setItem(key, value); } catch { /* Preferences still work until navigation. */ }
  };

  function setLanguage(language) {
    const useArabic = language === 'ar';
    root.lang = useArabic ? 'ar' : 'en';
    root.dir = useArabic ? 'rtl' : 'ltr';
    translations().forEach((element) => {
      element.textContent = element.dataset[useArabic ? 'ar' : 'en'].replaceAll('\\n', '\n');
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]').forEach((element) => {
      element.placeholder = element.dataset[useArabic ? 'placeholderAr' : 'placeholderEn'];
    });
    if (languageButton) {
      languageButton.textContent = useArabic ? 'English' : 'عربي';
      languageButton.setAttribute('aria-label', useArabic ? 'Switch to English' : 'Switch to Arabic');
    }
    setPreference('portfolio-language', language);
  }

  function setTheme(theme) {
    const isDark = theme === 'dark';
    body.dataset.theme = isDark ? 'dark' : 'light';
    const icon = document.querySelector('[data-theme-icon]');
    if (icon) icon.textContent = isDark ? '☼' : '◐';
    if (themeButton) {
      const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
      themeButton.setAttribute('aria-label', label);
      themeButton.title = label;
    }
    setPreference('portfolio-theme', theme);
  }

  setLanguage(getPreference('portfolio-language') || 'en');
  setTheme(getPreference('portfolio-theme') || 'light');
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  languageButton?.addEventListener('click', () => {
    setLanguage(root.lang === 'ar' ? 'en' : 'ar');
  });
  themeButton?.addEventListener('click', () => {
    setTheme(body.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    nav?.classList.toggle('is-open', !isOpen);
  });
  nav?.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
    }
  });

  const certificateSearch = document.querySelector('[data-cert-search]');
  const certificateFilter = document.querySelector('[data-cert-filter]');
  const certificateCards = [...document.querySelectorAll('[data-cert-card]')];
  const certificateEmpty = document.querySelector('[data-cert-empty]');
  function filterCertificates() {
    const query = certificateSearch?.value.trim().toLocaleLowerCase() || '';
    const category = certificateFilter?.value || 'all';
    let visibleCount = 0;
    certificateCards.forEach((card) => {
      const searchableText = [
        card.dataset.search,
        card.textContent,
        ...[...card.querySelectorAll('[data-en][data-ar]')].flatMap((element) => [
          element.dataset.en,
          element.dataset.ar
        ])
      ].join(' ').toLocaleLowerCase();
      const matches = (category === 'all' || card.dataset.category === category)
        && searchableText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    if (certificateEmpty) certificateEmpty.hidden = visibleCount > 0;
  }
  certificateSearch?.addEventListener('input', filterCertificates);
  certificateFilter?.addEventListener('change', filterCertificates);

  const CONTACT_EMAIL = 'ahmed@gmail.com';
  const form = document.querySelector('[data-contact-form]');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = `Portfolio inquiry from ${data.get('name')}`;
    const message = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.assign(mailto);
  });
})();
