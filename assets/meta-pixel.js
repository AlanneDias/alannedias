/* Pixel da Meta. Enquanto ID estiver vazio, nada é carregado nem enviado.
   Eventos: PageView aqui; ViewContent e InitiateCheckout em compra-direta.js.
   Purchase NUNCA sai do navegador: só a planilha envia, depois que o Mercado Pago aprova o pagamento. */
(function () {
  var ID = '1941026523983370';
  if (!/^\d{10,20}$/.test(ID) || window.fbq) return;
  var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
  if (!window._fbq) window._fbq = n;
  n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
  var t = document.createElement('script'); t.async = true; t.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(t);
  window.fbq('set', 'autoConfig', false, ID); /* não lê textos de botões nem campos */
  window.fbq('init', ID);
  window.fbq('track', 'PageView');
})();
