(() => {
  const switchLink = document.querySelector('[data-studio-language]');
  if (!switchLink) return;

  /* O círculo do idioma fica ao lado do ORÇAMENTO, na barra do topo. */
  const quote = document.querySelector('.studio-nav .studio-quote, nav.nav .pill.cta');
  if (quote && quote.parentElement) {
    const host = quote.parentElement;
    if (host.classList.contains('studio-nav')) {
      const group = document.createElement('div');
      group.className = 'studio-nav-actions';
      host.insertBefore(group, quote);
      group.append(switchLink, quote);
    } else {
      host.insertBefore(switchLink, quote);
    }
  }

  const counterpart = switchLink.getAttribute('href');
  function syncDestination() {
    switchLink.setAttribute('href', counterpart + window.location.hash);
  }

  syncDestination();
  window.addEventListener('hashchange', syncDestination);
  switchLink.addEventListener('click', syncDestination);
  switchLink.addEventListener('contextmenu', syncDestination);
})();
