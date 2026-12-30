/* Compra direta do monograma.
   Antes de ir para o Mercado Pago, a cliente informa o que vai no monograma, o nome e o e-mail.
   Os dados entram no formulário do briefing, então a linha aparece na Conferência de pagamentos.

   1) Formulário na página:
      <div data-compra-form data-uso="tatuagem" data-produto="Monograma para tatuagem"
           data-base="97|2tE2pg9" data-video="147|2Y3dhhw"
           data-moldura="147|14Q4axH" data-moldura-video="197|2sQbQvE"></div>
      data-video e data-moldura são opcionais; com os dois, data-moldura-video é o link do total somado.
      data-paypal="14|https://www.paypal.com/ncp/payment/..." (opcional) mostra um segundo botão, com o valor em dólar
      data-aceite="frase" (opcional) mostra uma caixa que a cliente precisa marcar antes de pagar
      Página em inglês (<html lang="en">): use só data-paypal="21|link". O formulário sai em inglês e cobra em dólar.
      data-paypal-expresso="31.50|link" (opcional) mostra a caixa Express 24 hours; 31.50 é o total, já com o adicional.
      Fora do formulário, [data-preco-total] acompanha o total e [data-prazo] acompanha o prazo quando a caixa é marcada.
      data-data (opcional) pergunta a data do casamento; ela entra nas observações da planilha.
      Com o link vazio (data-paypal="21|"), o pedido vai para o WhatsApp, para o Studio enviar a cobrança.
   2) Botão que abre o mesmo formulário numa janela (página de orçamento):
      <a data-compra="tatuagem" data-produto="..." data-valor="97" href="https://www.mercadopago.com.br/link/...">Pagar</a> */
(function () {
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScOuXeyXS5u62zom5FykQW4k0alA58auBgvIWlh5J8EY8sQFA/formResponse';
  var MP = 'https://www.mercadopago.com.br/link/';
  var E = { texto: 'entry.1982881833', uso: 'entry.43402800', nome: 'entry.1154114086', cidade: 'entry.201494431',
            email: 'entry.1082326739', zap: 'entry.819600908', obs: 'entry.2114357985', origem: 'entry.110161015' };
  var USO = { tatuagem: 'Tatuagem', casamento: 'Casamento' };

  /* Origem da visita: guardada por 30 dias, para não se perder se a pessoa voltar depois ou em outra aba. */
  var ATR = 'cd_atr', DIAS30 = 2592000000;
  function limpo(t, n) { return String(t || '').replace(/[^\wÀ-ÿ .,:+|\/-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
  function cookie(n) { var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; }
  (function () {
    try {
      var u = new URLSearchParams(location.search), f = u.get('fbclid') || '';
      if (!u.get('utm_source') && !f) return;
      localStorage.setItem(ATR, JSON.stringify({ s: limpo(u.get('utm_source'), 40), m: limpo(u.get('utm_medium'), 40), c: limpo(u.get('utm_campaign'), 80),
        a: limpo(u.get('utm_content'), 80), k: limpo(u.get('utm_term'), 80), fbc: /^[\w.-]{5,500}$/.test(f) ? 'fb.1.' + Date.now() + '.' + f : '', t: Date.now() }));
    } catch (x) {}
  })();
  function origem() { try { var o = JSON.parse(localStorage.getItem(ATR) || 'null'); return o && Date.now() - o.t < DIAS30 ? o : {}; } catch (x) { return {}; } }
  function codigo() { var c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = ''; for (var i = 0; i < 7; i++) r += c.charAt(Math.floor(Math.random() * c.length)); return 'S-' + r; }
  function px(ev, d, id) { if (typeof window.fbq === 'function') window.fbq('track', ev, d, id ? { eventID: id } : undefined); }
  var css = document.createElement('style');
  css.textContent =
    '.cf{display:grid;gap:12px;max-width:520px}' +
    '.cf .cf-price{font:400 34px/1.1 "Josefin Sans",Jost,sans-serif;margin:0 0 4px}' +
    '.cf .cf-note{margin:0;color:#303030;font-size:15px}' +
    '.cf input[type=text],.cf input[type=email],.cf input[type=tel],.cf input[type=date]{display:block;width:100%;box-sizing:border-box;min-height:50px;padding:12px 14px;border:1px solid #B2B2B2;border-radius:10px;background:#fff;font:400 16px Jost,Arial,sans-serif;color:#000}' +
    '.cf input:focus{outline:2px solid #85CED1;outline-offset:1px;border-color:#85CED1}' +
    '.cf .cf-check{display:flex;text-align:left;gap:10px;align-items:center;font-size:15px;cursor:pointer;min-height:40px}' +
    '.cf .cf-check input{width:20px;height:20px;accent-color:#171717;margin:0}' +
    '.cf .cf-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:54px;border:0;border-radius:999px;background:#171717;color:#fff;font:500 13px/1.2 Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}' +
    '.cf .cf-btn:hover{background:#000}.cf .cf-btn[disabled]{opacity:.6;cursor:wait}' +
    '.cf .cf-btn.cf-pp{background:#fff;color:#171717;border:1px solid #171717}.cf .cf-btn.cf-pp:hover{background:#ECECEC}' +
    '.cf .cf-btn:focus-visible{outline:3px solid #85CED1;outline-offset:2px}' +
    '.cf input.cf-bad{border-color:#b42318!important;box-shadow:0 0 0 1px #b42318}' +
    '.cf .cf-f{display:grid;gap:6px;text-align:left}.cf .cf-f span{font:400 14px/1.3 Jost,Arial,sans-serif;color:#303030}' +
    '.cf .cf-err{color:#b42318;font-size:14px;margin:0;min-height:1.2em}' +
    '.cf .cf-flags{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;list-style:none;margin:0;padding:0}.cf .cf-flags li{display:block;line-height:0;margin:0;padding:0;border:0}.cf .cf-flags svg{display:block;width:42px;height:26px}' +
    '.cf .cf-small{font-size:14px;color:#303030;margin:0}' +
    '.cd-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;z-index:9999}' +
    '@media(min-width:640px){.cd-bg{align-items:center;padding:24px}}' +
    '.cd{background:#FAFAFA;color:#000;width:100%;max-width:460px;max-height:100dvh;overflow:auto;border-radius:14px 14px 0 0;padding:22px 20px 26px;font:300 16px/1.55 Jost,Arial,sans-serif}' +
    '@media(min-width:640px){.cd{border-radius:14px}}' +
    '.cd h2{font:300 22px/1.2 "Josefin Sans",Jost,sans-serif;text-transform:uppercase;letter-spacing:.05em;margin:0 0 14px}' +
    '.cd .cd-x{float:right;border:0;background:none;font-size:26px;line-height:1;cursor:pointer;color:#303030;padding:0 0 0 12px}';
  document.head.appendChild(css);

  /* textos por idioma */
  var EN = /^en/i.test(document.documentElement.lang || '');
  function t(pt, en) { return EN ? en : pt; }
  var ZAP = 'https://wa.me/5583998361156?text=';
  function g(n, p) { if (typeof gtag === 'function') gtag('event', n, p || {}); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function usd2(v) { return v % 1 ? v.toFixed(2) : String(v); }
  function brl(v) { return 'R$ ' + v.toFixed(2).replace('.', ','); }
  function salvo() { try { return JSON.parse(localStorage.getItem('cd_dados') || '{}'); } catch (e) { return {}; } }
  function op(s) { if (!s) return null; var p = s.split('|'); return { valor: +p[0], link: MP + p[1] }; }

  function opPP(s) { if (!s) return null; var p = s.split('|'); return { valor: +p[0], link: p[1] }; }

  /* bandeiras aceitas, logo abaixo do botão de pagamento */
  var BANDEIRAS = "<ul class=\"cf-flags\" aria-label=\"Formas de pagamento\"><li title=\"Pix\"><svg viewBox=\"0 0 48 30\"  role=\"img\" aria-label=\"Pix\"><rect x=\".5\" y=\".5\" width=\"47\" height=\"29\" rx=\"4\" fill=\"#fff\" stroke=\"#D9D9D9\"/><g transform=\"translate(13 15) rotate(45)\"><rect x=\"-5.5\" y=\"-5.5\" width=\"11\" height=\"11\" rx=\"2.6\" fill=\"none\" stroke=\"#32BCAD\" stroke-width=\"2.4\"/></g><text x=\"32\" y=\"19.5\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"12\" fill=\"#32BCAD\">pix</text></svg></li><li title=\"Mercado Pago\"><svg viewBox=\"0 0 48 30\"  role=\"img\" aria-label=\"Mercado Pago\"><rect x=\".5\" y=\".5\" width=\"47\" height=\"29\" rx=\"4\" fill=\"#00B1EA\"/><text x=\"24\" y=\"13.5\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"7.6\" fill=\"#fff\">mercado</text><text x=\"24\" y=\"22.5\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"7.6\" fill=\"#fff\">pago</text></svg></li><li title=\"Visa\"><svg viewBox=\"0 0 48 30\"  role=\"img\" aria-label=\"Visa\"><rect x=\".5\" y=\".5\" width=\"47\" height=\"29\" rx=\"4\" fill=\"#1434CB\"/><text x=\"24\" y=\"20\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"12.5\" font-style=\"italic\" fill=\"#fff\" letter-spacing=\".5\">VISA</text></svg></li><li title=\"Mastercard\"><svg viewBox=\"0 0 48 30\"  role=\"img\" aria-label=\"Mastercard\"><rect x=\".5\" y=\".5\" width=\"47\" height=\"29\" rx=\"4\" fill=\"#252525\"/><circle cx=\"19.5\" cy=\"15\" r=\"7.5\" fill=\"#EB001B\"/><circle cx=\"28.5\" cy=\"15\" r=\"7.5\" fill=\"#F79E1B\"/><path d=\"M24 9a7.5 7.5 0 0 1 0 12a7.5 7.5 0 0 1 0-12z\" fill=\"#FF5F00\"/></svg></li><li title=\"Elo\"><svg viewBox=\"0 0 48 30\"  role=\"img\" aria-label=\"Elo\"><rect x=\".5\" y=\".5\" width=\"47\" height=\"29\" rx=\"4\" fill=\"#000\"/><circle cx=\"11\" cy=\"10\" r=\"2.4\" fill=\"#FFCB05\"/><circle cx=\"8.6\" cy=\"15\" r=\"2.4\" fill=\"#00A4E0\"/><circle cx=\"11\" cy=\"20\" r=\"2.4\" fill=\"#EF4123\"/><text x=\"28\" y=\"20\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"13\" fill=\"#fff\">elo</text></svg></li><li title=\"American Express\"><svg viewBox=\"0 0 48 30\"  role=\"img\" aria-label=\"American Express\"><rect x=\".5\" y=\".5\" width=\"47\" height=\"29\" rx=\"4\" fill=\"#2E77BC\"/><text x=\"24\" y=\"14\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#fff\">AMERICAN</text><text x=\"24\" y=\"23\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#fff\">EXPRESS</text></svg></li></ul>";

  /* monta o formulário dentro de "el" e chama "fim" ao enviar */
  function montar(el, cfg) {
    var s = salvo();
    el.classList.add('cf');
    el.innerHTML =
      (cfg.mostrarPreco ? '<p class="cf-price" aria-live="polite" style="font-size:34px!important;line-height:1.1!important;margin:0 0 4px!important"></p>' : '') +
      '<label class="cf-f"><span>' + t('O que vai no monograma', cfg.uso === 'casamento' ? 'Initials or names of the couple' : 'What goes into your symbol') + '</span><input type="text" name="texto" placeholder="' + (cfg.uso === 'casamento' ? t('Ex.: A &amp; G', 'E.g. A &amp; G') : t('Ex.: Helena, H.M. ou 12.03', 'E.g. Helena, H.M. or 03.12')) + '" autocomplete="off" required></label>' +
      (cfg.data ? '<label class="cf-f"><span>' + t('Data do casamento (se já tiver)', 'Wedding date (if already set)') + '</span><input type="date" name="data"></label>' : '') +
      (cfg.video ? '<label class="cf-check"><input type="checkbox" name="video"><span>Adicionar o vídeo do monograma sendo desenhado (+&nbsp;' + brl(cfg.video.valor - cfg.base.valor).replace(' ', '&nbsp;') + ')</span></label>' : '') +
      (cfg.moldura ? '<label class="cf-check"><input type="checkbox" name="moldura"><span>Adicionar moldura (+&nbsp;' + brl(cfg.moldura.valor - cfg.base.valor).replace(' ', '&nbsp;') + ')</span></label>' : '') +
      (cfg.expresso ? '<label class="cf-check"><input type="checkbox" name="expresso"><span>Express 24 hours +' + Math.round((cfg.expresso.valor / cfg.paypal.valor - 1) * 100) + '% (US$&nbsp;' + usd2(cfg.expresso.valor - cfg.paypal.valor) + ')</span></label>' : '') +
      '<label class="cf-f"><span>' + t('Seu nome (para o pedido)', 'Your name') + '</span><input type="text" name="nome" autocomplete="name" required value="' + esc(s.nome || '') + '"></label>' +
      '<label class="cf-f"><span>' + t('Seu WhatsApp (com DDD)', 'Your WhatsApp (with country code)') + '</span><input type="tel" name="zap" autocomplete="tel" inputmode="tel" placeholder="' + t('(11) 91234-5678', '+1 555 123 4567') + '" required value="' + esc(s.zap || '') + '"></label>' +
      '<label class="cf-f"><span>' + t('Seu e-mail (para receber a arte)', 'Your email (to receive the artwork)') + '</span><input type="email" name="email" autocomplete="email" inputmode="email" required value="' + esc(s.email || '') + '"></label>' +
      (cfg.aceite ? '<label class="cf-check"><input type="checkbox" name="aceite" required style="flex:none"><span>' + esc(cfg.aceite) + '</span></label>' : '') +
      '<p class="cf-err" role="alert"></p>' +
      (cfg.base ? '<button class="cf-btn cf-mp" type="button"></button>' : '') +
      (cfg.paypal ? '<button class="cf-btn' + (cfg.base ? ' cf-pp' : '') + ' cf-usd" type="button"></button>' : '') +
      BANDEIRAS +
      '<p class="cf-small">' + (!cfg.base ? (cfg.uso === 'casamento' ? 'PayPal or card. ' : '') + (cfg.paypal.link ? 'You will be taken to PayPal. Pay with your PayPal account or a card, in US dollars.' : 'Your order opens on WhatsApp and I send you the PayPal request in US dollars.') + ' After the payment is confirmed, you receive an email with the date and the link to your folder. <span class="cf-prazo">The artwork arrives in 3 to 5 business days.</span></p>' : (cfg.paypal ? 'Mercado Pago: Pix ou cartão, em real. PayPal: para quem mora fora do Brasil, em dólar. No parcelado do Mercado Pago,' : 'Você vai para o Mercado Pago. Pix ou cartão; no parcelado,') + ' o acréscimo do cartão é pago por quem compra. Depois da confirmação, você recebe por e-mail a previsão e o link da sua pasta. A apresentação chega em 3 a 5 dias úteis.</p>');
    var btn = el.querySelector('.cf-mp'), pp = el.querySelector('.cf-usd'), err = el.querySelector('.cf-err'), price = el.querySelector('.cf-price'), vid = el.querySelector('[name=video]'), mol = el.querySelector('[name=moldura]'), exp = el.querySelector('[name=expresso]');
    if (!cfg.base) {
      /* no exterior: sem Pix, Mercado Pago e Elo; com PayPal */
      el.querySelectorAll('.cf-flags li').forEach(function (li) { if (/^(Pix|Mercado Pago|Elo)$/.test(li.title)) li.remove(); });
      var fl = el.querySelector('.cf-flags'); fl.setAttribute('aria-label', 'Payment methods');
      fl.insertAdjacentHTML('afterbegin', '<li title="PayPal"><svg viewBox="0 0 48 30" role="img" aria-label="PayPal"><rect x=".5" y=".5" width="47" height="29" rx="4" fill="#fff" stroke="#D9D9D9"/><text x="24" y="19.5" font-family="Arial,Helvetica,sans-serif" font-weight="700" text-anchor="middle" font-size="11" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009CDE">Pal</tspan></text></svg></li>');
    }
    function atual() { var v = vid && vid.checked, m = mol && mol.checked; return v && m ? cfg.molduraVideo : m ? cfg.moldura : v ? cfg.video : cfg.base; }
    function dolar() { return exp && exp.checked ? cfg.expresso : cfg.paypal; }
    function pintar() { var pz = el.querySelector('.cf-prazo'), oq = cfg.uso === 'casamento' ? 'the 3 options arrive' : 'the artwork arrives', Oq = 'T' + oq.slice(1); if (pz && exp) pz.textContent = exp.checked ? 'Express: ' + oq + ' within 24 hours after the payment is confirmed. Total: US$ ' + usd2(cfg.expresso.valor) + '.' : Oq + ' in 3 to 5 business days.'; var a = atual(); if (btn) btn.textContent = el.getAttribute('data-btn') || 'Pague agora'; if (pp) pp.textContent = cfg.base ? 'Pagar com PayPal · US$ ' + cfg.paypal.valor : (el.getAttribute('data-btn') || 'Pay US$' + cfg.paypal.valor) + (exp ? ' · US$ ' + usd2(dolar().valor) : ''); if (price) price.textContent = a ? brl(a.valor) : 'US$ ' + usd2(dolar().valor); }
    if (vid) vid.addEventListener('change', pintar);
    if (mol) mol.addEventListener('change', pintar);
    if (exp) exp.addEventListener('change', function () {
      pintar();
      document.querySelectorAll('[data-preco-total]').forEach(function (e) { e.textContent = 'US$ ' + usd2(dolar().valor); });
      document.querySelectorAll('[data-prazo]').forEach(function (e) { if (!e.dataset.normal) e.dataset.normal = e.textContent; e.textContent = exp.checked ? e.dataset.prazo : e.dataset.normal; });
    });
    el.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('cf-bad')) { e.target.classList.remove('cf-bad'); e.target.removeAttribute('aria-invalid'); err.textContent = ''; } });
    pintar();
    window.addEventListener('pageshow', function (e) { if (e.persisted) { if (btn) btn.disabled = false; if (pp) pp.disabled = false; pintar(); } });
    function pagar(bt, usd) {
      var d = { texto: el.querySelector('[name=texto]').value.trim(), nome: el.querySelector('[name=nome]').value.trim(), email: el.querySelector('[name=email]').value.trim(), zap: el.querySelector('[name=zap]').value.trim() };
      function falha(n, m) { var i = el.querySelector('[name=' + n + ']'); err.textContent = m; i.classList.add('cf-bad'); i.setAttribute('aria-invalid', 'true'); i.scrollIntoView({ block: 'center', behavior: 'smooth' }); i.focus({ preventScroll: true }); }
      if (!d.texto) { falha('texto', t('Escreva o que vai no monograma.', cfg.uso === 'casamento' ? 'Write the initials or names of the couple.' : 'Write what goes into your symbol.')); return; }
      if (!d.nome) { falha('nome', t('Escreva seu nome.', 'Write your name.')); return; }
      var dig = d.zap.replace(/\D/g, ''); if (usd ? (dig.length < 7 || dig.length > 15) : (dig.length < 10 || dig.length > 13)) { falha('zap', usd ? t('Confira o WhatsApp: escreva o código do país e o número, como +351 912 345 678.', 'Check your WhatsApp: write the country code and number, like +1 555 123 4567.') : 'Confira o WhatsApp: escreva o DDD e o número, como (11) 91234-5678.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { falha('email', t('Esse e-mail está incompleto. Confira o @ e o final, como .com.', 'This email looks incomplete. Check the @ and the ending, like .com.')); return; }
      if (cfg.aceite && !el.querySelector('[name=aceite]').checked) { falha('aceite', t('Marque a caixa acima para continuar.', 'Tick the box above to continue.')); return; }
      err.textContent = '';
      var a = usd ? dolar() : atual(), produto = cfg.produto + (mol && mol.checked ? ' com moldura' + (vid && vid.checked ? ' e vídeo' : '') : vid && vid.checked ? ' com vídeo' : '') + (usd && exp && exp.checked ? ' expresso 24 horas' : '');
      if (btn) btn.disabled = true; if (pp) pp.disabled = true; bt.textContent = t('Abrindo o pagamento…', 'Opening payment…');
      try { localStorage.setItem('cd_dados', JSON.stringify({ nome: d.nome, email: d.email, zap: d.zap })); } catch (x) {}
      var dc = (el.querySelector('[name=data]') || {}).value || '';
      var body = new URLSearchParams();
      body.append(E.texto, d.texto);
      body.append(E.uso, USO[cfg.uso] || 'Tatuagem');
      body.append(E.nome, d.nome);
      
      body.append(E.email, d.email);
      body.append(E.zap, d.zap);
      var o = origem(), ped = codigo(), pago = /^(anuncio|cpc|ppc|paid.*)$/i.test(o.m || ''), meta = /^(meta|facebook|fb|instagram|ig)/i.test(o.s || '');
      var ori = (o.s || '') + (o.m ? '/' + o.m : '');
      body.append(E.obs, 'COMPRA PELO SITE: ' + produto + ' (' + (usd ? 'US$ ' + usd2(a.valor).replace('.', ',') : brl(a.valor)) + '). Pagamento pelo link do ' + (usd ? 'PayPal' : 'Mercado Pago') + '.' + (usd && !a.link ? ' FALTA ENVIAR A COBRANÇA DO PAYPAL.' : '') + (EN ? ' Cliente em inglês.' : '') + (dc ? ' Data do casamento: ' + dc.split('-').reverse().join('/') + '.' : '') + ' Pedido: ' + ped + '.' + (ori ? ' Veio de: ' + ori + '.' : '') + (o.c ? ' Campanha: ' + o.c + '.' : '') + (o.a ? ' Anúncio: ' + o.a + '.' : ''));
      body.append(E.origem, pago && meta ? 'Anúncio no Instagram/Facebook' : 'Google / site');
      /* Dados técnicos da visita, lidos só pela planilha para ligar o pagamento ao anúncio. */
      body.append(E.cidade, 'Não informada (compra pelo site) #m=' + JSON.stringify({ p: ped, fbc: cookie('_fbc') || o.fbc || '', fbp: cookie('_fbp'), ua: navigator.userAgent.slice(0, 300), url: location.origin + location.pathname }));
      px('InitiateCheckout', { value: a.valor, currency: usd ? 'USD' : 'BRL', content_name: produto, content_category: cfg.uso }, ped);
      g('begin_checkout', { value: a.valor, currency: usd ? 'USD' : 'BRL', items: [{ item_name: produto }] });
      var foi = false;
      function ir() { if (foi) return; foi = true; location.href = a.link || ZAP + encodeURIComponent('Hi Alanne! I would like to order the ' + (cfg.uso === 'casamento' ? 'wedding monogram' : 'custom tattoo symbol') + (exp && exp.checked ? ', Express 24 hours' : '') + ' (US$ ' + usd2(a.valor) + '). Order: ' + ped + '. For: ' + d.texto + '. Name: ' + d.nome + '. Email: ' + d.email + '.'); }
      fetch(FORM, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }).then(ir, ir);
      setTimeout(ir, 2500);
    }
    if (btn) btn.addEventListener('click', function () { pagar(btn, false); });
    if (pp) pp.addEventListener('click', function () { pagar(pp, true); });
  }

  document.querySelectorAll('[data-compra-form]').forEach(function (el) {
    montar(el, { uso: el.getAttribute('data-uso') || 'tatuagem', produto: el.getAttribute('data-produto') || 'Monograma',
                 base: op(el.getAttribute('data-base')), video: op(el.getAttribute('data-video')), moldura: op(el.getAttribute('data-moldura')), molduraVideo: op(el.getAttribute('data-moldura-video')), paypal: opPP(el.getAttribute('data-paypal')), expresso: opPP(el.getAttribute('data-paypal-expresso')), mostrarPreco: el.hasAttribute('data-preco'), aceite: el.getAttribute('data-aceite'), data: el.hasAttribute('data-data') });
  });

  var prim = document.querySelector('[data-compra-form]');
  if (prim) px('ViewContent', { value: +(prim.getAttribute('data-base') || prim.getAttribute('data-paypal') || '0').split('|')[0], currency: prim.getAttribute('data-base') ? 'BRL' : 'USD', content_name: prim.getAttribute('data-produto') || 'Monograma', content_category: prim.getAttribute('data-uso') || 'tatuagem' });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-compra]');
    if (!a || !a.href || a.hidden) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var bg = document.createElement('div'); bg.className = 'cd-bg';
    bg.innerHTML = '<div class="cd" role="dialog" aria-modal="true" aria-label="Dados do monograma"><button class="cd-x" type="button" aria-label="Fechar">×</button><h2>' + esc(a.getAttribute('data-produto') || 'Monograma') + '</h2><div></div></div>';
    document.body.appendChild(bg);
    function fechar() { bg.remove(); a.focus(); }
    bg.addEventListener('click', function (ev) { if (ev.target === bg) fechar(); });
    bg.querySelector('.cd-x').addEventListener('click', fechar);
    document.addEventListener('keydown', function k(ev) { if (ev.key === 'Escape') { fechar(); document.removeEventListener('keydown', k); } });
    var v = +(a.getAttribute('data-valor') || 0);
    montar(bg.querySelector('.cd > div'), { uso: a.getAttribute('data-compra'), produto: a.getAttribute('data-produto') || 'Monograma', base: { valor: v, link: a.href }, video: null });
    bg.querySelector('[name=texto]').focus();
  }, true);
})();
