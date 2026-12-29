/* Slide "Onde usar o monograma" (/monograma-casamento/): setas, contagem e atalhos por momento do casamento.
   Sem este arquivo, a trilha continua funcionando arrastando para o lado. */
document.querySelectorAll('.uso').forEach(function(s){
  var t=s.querySelector('.uso-trilho'),li=[].slice.call(t.children),conta=s.querySelector('.uso-conta'),
      nav=s.querySelector('.uso-nav'),gs=[].slice.call(nav.children),setas=[].slice.call(s.querySelectorAll('.uso-seta')),
      calmo=matchMedia('(prefers-reduced-motion: reduce)'),pedido=false,atual=null;
  nav.hidden=false;s.querySelector('.uso-ctrl').hidden=false;
  function passo(){return li[1].offsetLeft-li[0].offsetLeft}
  function primeiro(){return Math.round(t.scrollLeft/passo())}
  function cabem(){return Math.max(1,Math.floor((t.clientWidth+20)/passo()))}
  function fim(){return t.scrollLeft>=t.scrollWidth-t.clientWidth-4}
  function vai(i){t.scrollTo({left:Math.max(0,i)*passo(),behavior:calmo.matches?'auto':'smooth'})}
  function pinta(){
    pedido=false;
    var n=cabem(),f=fim(),a=f?li.length-n:Math.min(primeiro(),li.length-n),b=a+n;
    conta.textContent=(n>1?(a+1)+' a '+b:b)+' de '+li.length;
    setas[0].setAttribute('aria-disabled',t.scrollLeft<4);setas[1].setAttribute('aria-disabled',f);
    var g=gs[f?gs.length-1:+li[a].dataset.g];
    if(g!==atual){
      if(atual)atual.removeAttribute('aria-current');
      g.setAttribute('aria-current','true');
      if(atual)nav.scrollTo({left:g.offsetLeft-nav.offsetLeft-(nav.clientWidth-g.offsetWidth)/2,behavior:calmo.matches?'auto':'smooth'});
      atual=g;
    }
  }
  function agenda(){if(!pedido){pedido=true;requestAnimationFrame(pinta)}}
  setas.forEach(function(b){b.addEventListener('click',function(){vai(primeiro()+b.dataset.d*cabem())})});
  gs.forEach(function(b){b.addEventListener('click',function(){vai(li.findIndex(function(x){return x.dataset.g===b.dataset.g}))})});
  t.addEventListener('scroll',agenda,{passive:true});addEventListener('resize',agenda);pinta();
});
