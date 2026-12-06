(function () {
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    const setMenuOpen = (open) => {
      menu.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    toggle.addEventListener('click', () => {
      const isHidden = menu.classList.contains('hidden');
      setMenuOpen(isHidden);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        setMenuOpen(false);
        toggle.focus();
      }
    });
  }

  // Pre-select enquiry topic from ?topic=... query parameter when present
  const topicSelect = document.getElementById('enquiry-topic');
  if (topicSelect) {
    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get('topic');
    if (topicParam) {
      const match = Array.from(topicSelect.options).find(
        (opt) => opt.value.toLowerCase() === topicParam.toLowerCase()
      );
      if (match) {
        topicSelect.value = match.value;
      }
    }
  }

  // Enquiry form feedback + direct mailto draft link
  const form = document.getElementById('enquiry-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const email = (form.querySelector('[name="email"]')?.value || '').trim();
      const topic = (form.querySelector('[name="topic"]')?.value || 'Project Enquiry').trim();
      const platform = (form.querySelector('[name="platform"]')?.value || '').trim();
      const summary = (form.querySelector('[name="summary"]')?.value || '').trim();

      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        platform ? `Platform: ${platform}` : null,
        '',
        summary,
      ].filter((line) => line !== null);

      const mailtoHref = `mailto:contact@vibelabs.ai?subject=${encodeURIComponent(
        `[Vibe Labs AI] ${topic}`
      )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      const mailtoLink = feedback.querySelector('[data-mailto-fallback]');
      if (mailtoLink) {
        mailtoLink.setAttribute('href', mailtoHref);
      }

      feedback.classList.remove('hidden');
      form.reset();
    });
  }
})();
