(() => {
  const old=document.querySelector('[data-studio-language]');
  if(!old) return;
  const languages=[
    {lang:'pt-BR', code:'BR', label:'Português (Brasil)', prefix:''},
    {lang:'pt-PT', code:'PT', label:'Português (Portugal)', prefix:'/pt-pt'},
    {lang:'en',code:'EN',label:'English',prefix:'/en'},
    {lang:'es',code:'ES',label:'Español',prefix:'/es'}
  ];
  const current=languages.find(x=>x.lang.toLowerCase()===document.documentElement.lang.toLowerCase())||languages[0];
  const labels={'pt-BR':'Idioma','pt-PT':'Idioma',en:'Language',es:'Idioma'};
  const selector=document.createElement('button');
  selector.type='button';selector.className=old.className;selector.setAttribute('data-studio-language','');
  selector.setAttribute('aria-label',labels[current.lang]);selector.setAttribute('aria-haspopup','true');selector.setAttribute('aria-expanded','false');selector.setAttribute('aria-controls','studio-language-menu');
  selector.innerHTML='<span class="studio-language-tab__code">'+current.code+'</span><span class="studio-language-chevron" aria-hidden="true"></span>';
  old.replaceWith(selector);
  const quote=document.querySelector('.studio-nav .studio-quote, nav.nav .pill.cta');
  if(quote&&quote.parentElement){
    const host=quote.parentElement;
    if(host.classList.contains('studio-nav')){
      const group=document.createElement('div');group.className='studio-nav-actions';
      host.insertBefore(group,quote);group.append(selector,quote);
    }else {const group=document.createElement('div');group.className='studio-nav-actions';host.insertBefore(group,quote);group.append(selector,quote);}
  }
  const menu=document.createElement('nav');menu.id='studio-language-menu';menu.hidden=true;menu.setAttribute('aria-label',labels[current.lang]);document.body.append(menu);
  const canonicalPath=location.pathname.replace(/^\/(?:pt-pt|en|es)(?=\/|$)/,'')||'/';
  const path=canonicalPath.replace(/index\.html$/,'').replace(/\/?$/,'/');
  const englishCounterpart=old.getAttribute('hreflang')==='en';
  function urlFor(item){
    if(path==='/')return item.prefix+'/';
    if(path==='/orcamento/')return item.prefix+path+location.hash;
    const translated=document.querySelector('link[rel="alternate"][hreflang="'+item.lang+'"]');
    if(translated)return new URL(translated.href).pathname+location.hash;
    if(item.lang==='pt-PT'||item.lang==='es'){
      const alternate=document.querySelector('link[rel="alternate"][hreflang="'+item.lang+'"]');
      if(alternate)return new URL(alternate.href).pathname+location.hash;
      return item.prefix+'/';
    }
    if(item.lang==='en'&&current.lang!=='en'&&!englishCounterpart&&current.lang==='pt-BR')return '/en/';
    return item.prefix+path+location.hash;
  }
  const links=languages.map(item=>{
    const link=document.createElement('a');link.lang=item.lang;link.hreflang=item.lang;link.textContent=item.label;link.href=urlFor(item);
    if(item.lang===current.lang)link.setAttribute('aria-current','page');
    link.addEventListener('click',()=>{if(item.lang!==current.lang){try{localStorage.removeItem('studio-display-currency-v3:'+item.lang.toLowerCase());}catch{}}});
    menu.append(link);return {link,item};
  });
  const currencyLabel=document.createElement('label');
  currencyLabel.className='studio-global-currency';
  currencyLabel.htmlFor='studio-global-currency';
  const currencyText={en:'Currency',es:'Moneda','pt-BR':'Moeda','pt-PT':'Moeda'};
  currencyLabel.append(document.createTextNode(currencyText[current.lang]||'Moeda'));
  const currencySelect=document.createElement('select');
  currencySelect.id='studio-global-currency';currencySelect.setAttribute('data-studio-currency-select','');
  currencySelect.setAttribute('aria-label',currencyText[current.lang]||'Moeda');
  [['BRL','BRL · R$'],['EUR','EUR · €'],['USD','USD · US$']]].forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;currencySelect.append(option);});
  currencyLabel.append(currencySelect);menu.append(currencyLabel);
  function activateCurrency(){
    if(!window.StudioFx)return;
    currencySelect.value=window.StudioFx.currency;
    for(const id of ['studio-home-currency','studio-quote-currency']){
      const node=document.getElementById(id);
      if(!node)continue;
      const host=node.parentElement;
      document.querySelector('label[for="'+id+'"]')?.remove();node.remove();
      if(host&&!host.textContent.trim()&&!host.children.length)host.remove();
    }
  }
  window.addEventListener('studio:fx-ready',activateCurrency);
  currencySelect.addEventListener('change',()=>window.StudioFx?.setCurrency(currencySelect.value));
  if(window.StudioFx)activateCurrency();
  else if(!document.querySelector('script[src*="/assets/studio-fx.js"]')){
    const fx=document.createElement('script');fx.src='/assets/studio-fx.js?v=locale3';fx.addEventListener('load',activateCurrency);document.head.append(fx);
  }
  function position(){
    const rect=selector.getBoundingClientRect();
    menu.style.top=Math.min(rect.bottom+8,Math.max(8,innerHeight-menu.offsetHeight-8))+'px';
    menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,rect.right-menu.offsetWidth))+'px';
  }
  function close(){menu.hidden=true;selector.setAttribute('aria-expanded','false');}
  selector.addEventListener('click',()=>{
    if(!menu.hidden){close();return;}
    links.forEach(({link,item})=>link.href=urlFor(item));
    menu.hidden=false;selector.setAttribute('aria-expanded','true');position();
  });
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!selector.contains(e.target))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();selector.focus();}});
  window.addEventListener('resize',()=>{if(!menu.hidden)position();});
  window.addEventListener('scroll',()=>{if(!menu.hidden)position();},{passive:true});
  const style=document.createElement('style');
  style.textContent=`
    html body button[data-studio-language]{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;min-width:42px!important;width:auto!important;padding:0 8px!important;cursor:pointer;font:inherit}
    html body button[data-studio-language] .studio-language-chevron{width:5px;height:5px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:rotate(45deg);margin-top:-3px;flex:none}
    #studio-language-menu[hidden]{display:none!important}
    #studio-language-menu{position:fixed;z-index:100000;display:flex;flex-direction:column;width:184px;max-width:calc(100vw - 16px);padding:5px;background:#fff;color:#171717;box-shadow:0 5px 24px #0002;border-radius:6px;font-family:Jost,Arial,sans-serif;box-sizing:border-box}
    html[data-theme="dark"] #studio-language-menu{background:#191919;color:#f4f4f4}
    #studio-language-menu a{display:block;padding:9px 12px;font-size:13px;line-height:1.3;color:inherit;text-decoration:none!important;text-align:left;white-space:nowrap}
    #studio-language-menu a:hover,#studio-language-menu a:focus-visible{background:#80808015}
    #studio-language-menu a[aria-current="page"]{font-weight:600}

    html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta,button[data-studio-language]){
      box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;
      height:44px!important;min-height:44px!important;max-height:44px!important;line-height:1!important;border:0!important;border-radius:999px!important;margin:0!important;
      background:#85CED1!important;color:#0A0A0A!important;-webkit-text-fill-color:#0A0A0A!important;font:400 12px/1 Jost,Arial,sans-serif!important;white-space:nowrap!important
    }
    html:not(#_):not(#__):not(#___):not(#____):not(#_____) body button[data-studio-language]{width:auto!important;min-width:64px!important;padding:0 12px!important;gap:5px!important;position:static!important;inset:auto!important;transform:none!important}
    html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta){width:auto!important;min-width:0!important;padding:0 20px!important}
    html body .studio-nav-actions{display:flex!important;align-items:center!important;gap:8px!important;flex-shrink:0}
    html body button[data-studio-language] .studio-language-chevron{width:5px!important;height:5px!important;transform:rotate(45deg)!important}
    @media(max-width:760px){
      html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta,button[data-studio-language]){height:40px!important;min-height:40px!important;max-height:40px!important;font-size:11px!important}
      html:not(#_):not(#__):not(#___):not(#____):not(#_____) body button[data-studio-language]{min-width:52px!important;padding:0 8px!important}
      html:not(#_):not(#__):not(#___):not(#____):not(#_____) body :is(.studio-nav .studio-quote,nav.nav .pill.cta){padding:0 11px!important}
      html body .studio-nav-actions{gap:6px!important}
    }
    @media(max-width:360px){html body :is(.studio-logo,nav.nav .logo){font-size:12px!important;letter-spacing:.05em!important}}
    #studio-language-menu .studio-global-currency{display:flex;flex-direction:column;gap:6px;padding:9px 12px 7px;border-top:1px solid #8883;font-size:12px;color:inherit}
    #studio-language-menu select{font:inherit;font-size:13px;background:transparent;color:inherit;border:0;padding:4px 0;width:100%;cursor:pointer}
    #studio-language-menu a{text-transform:none!important;letter-spacing:normal!important}
    #studio-language-menu{max-height:calc(100dvh - 16px);overflow:auto}
  `;
  document.head.append(style);
  const duplicated=document.getElementById('studio-home-language');
  if(duplicated){document.querySelector('label[for="studio-home-language"]')?.remove();duplicated.remove();}
})();