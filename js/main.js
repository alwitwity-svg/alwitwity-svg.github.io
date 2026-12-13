(() => {
  const root = document.documentElement;
  const body = document.body;
  const languageButton = document.querySelector('[data-language-toggle]');
  const themeButton = document.querySelector('[data-theme-toggle]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('.primary-nav');
  const translations = [...document.querySelectorAll('[data-en][data-ar]')];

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
    translations.forEach((element) => {
      element.textContent = element.dataset[useArabic ? 'ar' : 'en'].replaceAll('\\n', '\n');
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

  // Set a real address here to enable the static site's email-draft contact form.
  const CONTACT_EMAIL = '';
  const form = document.querySelector('[data-contact-form]');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('[data-contact-status]');
    if (!CONTACT_EMAIL) {
      if (status) {
        status.textContent = root.lang === 'ar'
          ? 'لم يُضف عنوان بريد إلكتروني بعد. يرجى استخدام وسيلة التواصل المعروضة أو إعداد CONTACT_EMAIL في js/main.js.'
          : 'No contact email has been configured yet. Please use the contact channel shown on this site or set CONTACT_EMAIL in js/main.js.';
      }
      return;
    }
    const data = new FormData(form);
    const subject = `Portfolio inquiry from ${data.get('name')}`;
    const message = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`;
    window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  });
})();
