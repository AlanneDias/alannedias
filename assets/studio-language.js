(() => {
  const old = document.querySelector('[data-studio-language]');
  if (!old) return;
  const languages = [
    {lang:'pt-BR',code:'BR',label:'Português (Brasil)',prefix:''},
    {lang:'pt-PT',code:'PT',label:'Português (Portugal)',prefix:'/pt-pt'},
    {lang:'en',code:'EN',label:'English',prefix:'/en'},
    {lang:'es',code:'ES',label:'Español',prefix:'/es'}
  ];
  const current = languages.find(x=>x.lang.toLowerCase()===document.documentElement.lang.toLowerCase()) || languages[0];
  const languageLabel = current.lang==='en'?'Language':'Idioma';
  const currencyLabel = current.lang==='en'?'Currency':current.lang==='es'?'Moneda':'Moeda';
  const btn=document.createElement('button');
  btn.type='button';btn.className=old.className;btn.dataset.studioLanguage='';
  btn.setAttribute('aria-label',languageLabel);btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','studio-language-menu');
  btn.innerHTML='<span class="studio-language-tab__code">'+current.code+'</span><span class="studio-language-chevron" aria-hidden="true"></span>';
  old.replaceWith(btn);
  const quote=document.querySelector('.studio-nav .studio-quote,nav.nav .pill.cta');
  if(quote&&quote.parentElement){
    let group=quote.closest('.studio-nav-actions');
    if(!group){group=document.createElement('div');group.className='studio-nav-actions';quote.before(group);group.append(quote);}
    group.prepend(btn);
  }
  const menu=document.createElement('nav');menu.id='studio-language-menu';menu.hidden=true;menu.setAttribute('aria-label',languageLabel);document.body.append(menu);
  const path=(location.pathname.replace(/^\/(?:pt-pt|en|es)(?=\/|$)/,'')||'/').replace(/index\.html$/,'').replace(/\/?$/,'/');
  function urlFor(item){
    if(path==='/')return item.prefix+'/';
    if(path==='/orcamento/')return item.prefix+path+location.hash;
    const alternate=document.querySelector('link[rel="alternate"][hreflang="'+item.lang+'"]');
    if(alternate)return new URL(alternate.href).pathname+location.hash;
    if(item.lang===current.lang)return location.pathname+location.hash;
    return item.prefix+'/';
  }
  const links=languages.map(item=>{
    const link=document.createElement('a');link.lang=item.lang;link.hreflang=item.lang;link.textContent=item.label;link.href=urlFor(item);
    if(item.lang===current.lang)link.setAttribute('aria-current','page');
    link.addEventListener('click',()=>{if(item.lang!==current.lang){try{localStorage.removeItem('studio-display-currency-v3:'+item.lang.toLowerCase());}catch{}}});
    menu.append(link);return {link,item};
  });
  const label=document.createElement('label');label.className='studio-global-currency';label.htmlFor='studio-global-currency';label.append(document.createTextNode(currencyLabel));
  const select=document.createElement('select');select.id='studio-global-currency';select.dataset.studioCurrencySelect='';select.setAttribute('aria-label',currencyLabel);
  for(const [value,name] of [['BRL','BRL · R$'],['EUR','EUR · €'],['USD','USD · US$']]){
    const option=document.createElement('option');option.value=value;option.textContent=name;select.append(option);
  }
  label.append(select);menu.append(label);
  function activateCurrency(){
    if(!window.StudioFx)return;
    select.value=window.StudioFx.currency;
    for(const id of ['studio-home-currency','studio-quote-currency','studio-home-language']){
      const node=document.getElementById(id);if(!node)continue;
      const parent=node.parentElement;document.querySelector('label[for="'+id+'"]')?.remove();node.remove();
      if(parent&&!parent.textContent.trim()&&!parent.children.length)parent.remove();
    }
  }
  window.addEventListener('studio:fx-ready',activateCurrency);
  if(window.StudioFx)activateCurrency();
  else if(!document.querySelector('script[src*="/assets/studio-fx.js"]')){
    const script=document.createElement('script');script.src='/assets/studio-fx.js?v=locale3';script.addEventListener('load',activateCurrency);document.head.append(script);
  }
  function position(){
    const rect=btn.getBoundingClientRect();
    menu.style.top=Math.max(8,Math.min(rect.bottom+8,innerHeight-menu.offsetHeight-8))+'px';
    menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,rect.right-menu.offsetWidth))+'px';
  }
  function close(){menu.hidden=true;btn.setAttribute('aria-expanded','false');}
  btn.addEventListener('click',()=>{
    if(!menu.hidden){close();return;}
    links.forEach(({link,item})=>link.href=urlFor(item));activateCurrency();
    menu.hidden=false;btn.setAttribute('aria-expanded','true');position();
  });
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!btn.contains(e.target))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();btn.focus();}});
  window.addEventListener('resize',()=>{if(!menu.hidden)position();});
  window.addEventListener('scroll',()=>{if(!menu.hidden)position();},{passive:true});
  const style=document.createElement('style');
  style.textContent=[
    'html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta,button[data-studio-language]){box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;height:44px!important;min-height:44px!important;max-height:44px!important;line-height:1!important;border:0!important;border-radius:999px!important;margin:0!important;background:#85CED1!important;color:#0A0A0A!important;-webkit-text-fill-color:#0A0A0A!important;font:400 12px/1 Jost,Arial,sans-serif!important;white-space:nowrap!important}',
    'html:not(#_):not(#__):not(#___):not(#____):not(#_____) body button[data-studio-language]{width:auto!important;min-width:64px!important;padding:0 12px!important;gap:5px!important;position:static!important;inset:auto!important;transform:none!important;cursor:pointer}',
    'html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta){width:auto!important;min-width:0!important;padding:0 20px!important}',
    'html body .studio-nav-actions{display:flex!important;align-items:center!important;gap:8px!important;flex-shrink:0}',
    'html body button[data-studio-language] .studio-language-chevron{width:5px!important;height:5px!important;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:rotate(45deg)!important;margin-top:-3px;flex:none}',
    '#studio-language-menu[hidden]{display:none!important}',
    '#studio-language-menu{position:fixed;z-index:100000;display:flex;flex-direction:column;width:200px;max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);overflow:auto;padding:5px;background:#fff;color:#171717;box-shadow:0 5px 24px #0002;border-radius:6px;font-family:Jost,Arial,sans-serif;box-sizing:border-box}',
    'html[data-theme="dark"] #studio-language-menu{background:#191919;color:#f4f4f4}',
    '#studio-language-menu a{display:block;padding:9px 12px;font-size:13px;line-height:1.3;color:inherit;text-decoration:none!important;text-align:left;white-space:nowrap;text-transform:none!important;letter-spacing:normal!important}',
    '#studio-language-menu a:hover,#studio-language-menu a:focus-visible{background:#80808015}',
    '#studio-language-menu a[aria-current="page"]{font-weight:600}',
    '#studio-language-menu .studio-global-currency{display:flex;flex-direction:column;gap:6px;padding:9px 12px 7px;border-top:1px solid #8883;font-size:12px;color:inherit}',
    '#studio-language-menu select{font:inherit;font-size:13px;background:transparent;color:inherit;border:0;padding:4px 0;width:100%;cursor:pointer}',
    '@media(max-width:760px){html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta,button[data-studio-language]){height:40px!important;min-height:40px!important;max-height:40px!important;font-size:11px!important}html:not(#_):not(#__):not(#___):not(#____):not(#_____) body button[data-studio-language]{min-width:52px!important;padding:0 8px!important}html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta){padding:0 11px!important}html body .studio-nav-actions{gap:6px!important}}',
    '@media(max-width:360px){html body :is(.studio-logo,nav.nav .logo){font-size:12px!important;letter-spacing:.05em!important}}'
  ].join('\n');
  document.head.append(style);
})();