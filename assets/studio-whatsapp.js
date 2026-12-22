/* Botão flutuante do WhatsApp: redondo, canto inferior direito, em todas as páginas.
   Único uso do verde oficial do WhatsApp no site (#25D366), para o botão ser reconhecido na hora.
   Texto da conversa e rótulo seguem o idioma da página. */
(() => {
  if (document.querySelector('.studio-wa')) return;
  const lang = (document.documentElement.lang || 'pt-BR').toLowerCase();
  const T = {
    'pt-br': ['Falar no WhatsApp', 'Olá, Alanne! Vim pelo site e gostaria de conversar sobre um projeto.'],
    'pt-pt': ['Falar no WhatsApp', 'Olá, Alanne! Vi o site e gostaria de falar sobre um projeto.'],
    'en': ['Chat on WhatsApp', 'Hi Alanne! I found you through your website and would like to talk about a project.'],
    'es': ['Hablar por WhatsApp', '¡Hola, Alanne! Vi tu sitio y me gustaría hablar sobre un proyecto.']
  };
  const [label, text] = T[lang] || T[lang.slice(0, 2)] || T['pt-br'];

  const css = document.createElement('style');
  css.textContent = `
    html body a.studio-wa{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;
      display:grid;place-items:center;width:56px;height:56px;min-width:0;padding:0;border:0;border-radius:50%;
      background:#25D366;color:#fff;text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.22)}
    html body a.studio-wa:hover{background:#1FB655}
    html body a.studio-wa:focus-visible{outline:3px solid #0A0A0A;outline-offset:3px}
    html body a.studio-wa svg{width:30px;height:30px;fill:currentColor;display:block}
    @media (max-width:640px){html body a.studio-wa{width:52px;height:52px}html body a.studio-wa svg{width:28px;height:28px}}
    @media print{html body a.studio-wa{display:none}}`;
  document.head.append(css);

  const a = document.createElement('a');
  a.className = 'studio-wa';
  a.href = 'https://wa.me/5583998361156?text=' + encodeURIComponent(text);
  a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', label);
  a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16.04 3C8.84 3 3 8.83 3 16.02c0 2.3.6 4.55 1.75 6.53L3 29l6.62-1.73a13 13 0 0 0 6.42 1.64h.01C23.24 28.91 29 23.2 29 16.02 29 8.83 23.24 3 16.04 3Zm0 23.7h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.23-3.93 1.03 1.05-3.83-.26-.4a10.7 10.7 0 0 1-1.65-5.75c0-5.95 4.86-10.8 10.84-10.8 2.9 0 5.62 1.12 7.66 3.17a10.7 10.7 0 0 1 3.17 7.64c0 5.96-4.87 10.67-10.97 10.67Zm5.95-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.17-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.63-1.62a9.9 9.9 0 0 1-1.82-2.26c-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.7 0 1.6 1.17 3.14 1.33 3.36.16.22 2.3 3.5 5.57 4.91.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.63-.38Z"/></svg>';
  // Páginas com studio-analytics.js já contam todo clique em wa.me; nas demais, contamos aqui.
  const counted = !!document.querySelector('script[src*="studio-analytics"]');
  a.addEventListener('click', () => {
    if (!counted && typeof window.gtag === 'function') window.gtag('event', 'whatsapp_click', {placement: 'floating', page_path: location.pathname});
  });
  document.body.append(a);
})();
