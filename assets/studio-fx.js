(() => {
  // Reference values supplied by the studio, not a live exchange-rate feed.
  const prices = {
    USD: {50:8.79,60:10.55,75:13.18,97:17.05,99:17.40,137:24.08,160:28.12,240:42.18,700:123.03,720:126.60,800:140.61,900:158.18,970:170.48,980:172.24,1400:246.06,2250:395.45},
    EUR: {50:8.12,60:9.75,75:12.18,97:15.76,99:16.08,137:22.26,160:25.99,240:38.99,700:113.72,720:117.00,800:129.97,900:146.21,970:157.59,980:159.21,1400:227.44,2250:365.53}
  };
  const ratios = { USD:395.45/2250, EUR:365.53/2250 };
  const lang = document.documentElement.lang || 'pt-BR';
  const en = lang.startsWith('en'), es = lang.startsWith('es');
  const initial = en ? 'USD' : (lang.toLowerCase()==='pt-pt' || es) ? 'EUR' : 'BRL';
  const key = 'studio-display-currency-v3:' + lang.toLowerCase();
  const supported = ['BRL','USD','EUR'];
  const defaultCurrencyFor = locale => /^en/i.test(locale) ? 'USD' : /^(pt-pt|es)/i.test(locale) ? 'EUR' : 'BRL';
  const currency = initial;
  try { localStorage.removeItem(key); } catch {}
  const format = (amount, options={}) => {
    const value=Number(amount);
    if(!Number.isFinite(value)) return '';
    const converted=currency==='BRL' ? value : (prices[currency][value] ?? value*ratios[currency]);
    return new Intl.NumberFormat(lang,{style:'currency',currency,currencyDisplay:'symbol',...options}).format(converted);
  };
  const note = () => currency==='BRL' ? '' : en
    ? 'Payment in USD. The studio confirms the final amount before payment.'
    : es ? 'Pago en EUR. El estudio confirma el importe final antes del pago.'
    : 'Pagamento em EUR. O estúdio confirma o valor final antes do pagamento.';
  // Convert only explicit visible BRL prices, never scripts, metadata or the live calculator.
  function markStaticPrices() {
    const root=document.body;
    if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];
    const money=/(?:R\$|BRL)\s*\d+(?:[.,]\d{3})*(?:[.,]\d{2})?/g;
    while(walker.nextNode()){
      const n=walker.currentNode,p=n.parentElement;
      if(!p||p.closest('script,style,textarea,select,option,svg,code,pre,[data-studio-brl],[data-studio-fx-note],#painel,#linhas,#total,#quote-mobile-total,#pix,#aviso,#studio-payment-methods,#studio-portugal-offer,#studio-language-menu'))continue;
      money.lastIndex=0;
      if(money.test(n.nodeValue))nodes.push(n);
    }
    for(const n of nodes){
      const t=n.nodeValue,fragment=document.createDocumentFragment();
      let pos=0;money.lastIndex=0;
      for(const m of t.matchAll(money)){
        const raw=m[0].replace(/^(?:R\$|BRL)\s*/,'');
        const decimal=raw.match(/[.,](\d{2})$/);
        const amount=decimal ? Number(raw.slice(0,-3).replace(/[.,]/g,'')+'.'+decimal[1]) : Number(raw.replace(/[.,]/g,''));
        if(!Number.isFinite(amount))continue;
        fragment.append(document.createTextNode(t.slice(pos,m.index)));
        const el=document.createElement('span');el.dataset.studioBrl=String(amount);el.textContent=m[0];
        fragment.append(el);pos=m.index+m[0].length;
      }
      if(pos){fragment.append(document.createTextNode(t.slice(pos)));n.replaceWith(fragment);}
    }
  }
  function update() {
    document.querySelectorAll('[data-studio-brl]').forEach(el => { const n=Number(el.dataset.studioBrl); if(Number.isFinite(n)) el.textContent=format(n); });
    document.querySelectorAll('[data-studio-fx-note]').forEach(el => { el.textContent=note(); el.hidden=!note(); });
    document.querySelectorAll('[data-studio-currency-select]').forEach(el=>{el.value=currency;el.hidden=true;el.disabled=true;});
    const payment = document.getElementById('studio-payment-methods');
    if(payment && currency!=='BRL') payment.textContent = en ? 'Payment currency: USD (US dollars). Payment details will be confirmed by the studio.' : es ? 'Moneda de pago: EUR (euros). El estudio confirmará los datos de pago.' : 'Moeda de pagamento: EUR (euros). O estúdio confirmará os dados de pagamento.';
  }
  function setCurrency(next) {
    // Currency is determined exclusively by the page locale.
    return currency;
  }
  function resetForLanguage(locale){
    try{localStorage.removeItem('studio-display-currency-v3:'+locale.toLowerCase());}catch{}
    return defaultCurrencyFor(locale);
  }
  window.StudioFx={format,note,setCurrency,resetForLanguage,defaultCurrencyFor,get currency(){return currency;}};
  function init() {
    markStaticPrices();
    document.addEventListener('change',e=>{if(e.target.matches?.('[data-studio-currency-select]'))setCurrency(e.target.value);});
    update();
    window.dispatchEvent(new Event('studio:fx-ready'));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();