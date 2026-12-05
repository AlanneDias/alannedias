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
    }else host.insertBefore(selector,quote);
  }
  const menu=document.createElement('nav');menu.id='studio-language-menu';menu.hidden=true;menu.setAttribute('aria-label',labels[current.lang]);document.body.append(menu);
  const canonicalPath=location.pathname.replace(/^\/(?:pt-pt|en|es)(?=\/|$)/,'')||'/';
  const path=canonicalPath.replace(/index\.html$/,'').replace(/\/?$/,'/');
  const englishCounterpart=old.getAttribute('hreflang')==='en';
  function urlFor(item){
    if(path==='/')return item.prefix+'/';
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
    menu.append(link);return {link,item};
  });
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
  `;
  document.head.append(style);
  const duplicated=document.getElementById('studio-home-language');
  if(duplicated){document.querySelector('label[for="studio-home-language"]')?.remove();duplicated.remove();}
})();