(() => {
  // Reference values supplied by the studio, not a live exchange-rate feed.
  const prices = {
    USD: {50:8.79,60:10.55,75:13.18,97:17.05,99:17.40,160:28.12,240:42.18,700:123.03,800:140.61,900:158.18,970:170.48,980:172.24,1400:246.06,2250:395.45},
    EUR: {50:8.12,60:9.75,75:12.18,97:15.76,99:16.08,160:25.99,240:38.99,700:113.72,800:129.97,900:146.21,970:157.59,980:159.21,1400:227.44,2250:365.53}
  };
  const ratios = { USD:395.45/2250, EUR:365.53/2250 };
  const lang = document.documentElement.lang || 'pt-BR';
  const en = lang.startsWith('en'), es = lang.startsWith('es');
  const initial = en ? 'USD' : (lang.toLowerCase()==='pt-pt' || es) ? 'EUR' : 'BRL';
  const key = 'studio-display-currency-v2';
  const supported = ['BRL','USD','EUR'];
  let currency = initial;
  try { const saved=localStorage.getItem(key); if(supported.includes(saved)) currency=saved; } catch {}
  const format = (amount, options={}) => {
    const value=Number(amount);
    if(!Number.isFinite(value)) return '';
    const converted=currency==='BRL' ? value : (prices[currency][value] ?? value*ratios[currency]);
    return new Intl.NumberFormat(lang,{style:'currency',currency,currencyDisplay:'symbol',...options}).format(converted);
  };
  const note = () => currency==='BRL' ? '' : en
    ? 'Reference prices converted from BRL; the final price and payment currency are confirmed by the studio.'
    : es ? 'Precios de referencia convertidos desde BRL; el importe final y la moneda de pago se confirman antes del pago.'
    : 'Valores de referência convertidos de reais. O valor final e a moeda de pagamento são confirmados antes do pagamento.';
  function update() {
    document.querySelectorAll('[data-studio-brl]').forEach(el => { const n=Number(el.dataset.studioBrl); if(Number.isFinite(n)) el.textContent=format(n); });
    document.querySelectorAll('[data-studio-fx-note]').forEach(el => { el.textContent=note(); el.hidden=!note(); });
    document.querySelectorAll('[data-studio-currency-select]').forEach(el=>{el.value=currency;});
  }
  function setCurrency(next) {
    if(!supported.includes(next)) return;
    currency=next;
    try { localStorage.setItem(key,next); } catch {}
    update();
    window.dispatchEvent(new Event('studio:fx-ready'));
  }
  window.StudioFx={format,note,setCurrency,get currency(){return currency;}};
  function init() {
    document.querySelectorAll('[data-studio-currency-select]').forEach(el=>el.addEventListener('change',()=>setCurrency(el.value)));
    update();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();