/* Faz a .faixa andar devagar e recomeçar sem salto. Sem movimento para quem pede menos animação: aí é só arrastar. */
document.querySelectorAll('.faixa').forEach(function(f){
  var botao=f.parentNode.querySelector('.faixa-pausa button');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){botao.parentNode.hidden=true;return}
  var itens=[].slice.call(f.children),parada=false,fora=false,toque=0,pos=0,antes=0;
  itens.forEach(function(li){var c=li.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelector('img').alt='';f.appendChild(c)});
  function volta(){return f.children[itens.length].offsetLeft-f.children[0].offsetLeft}
  function anda(t){
    var d=Math.min(50,t-antes);antes=t;
    if(!parada&&!fora&&t>toque){
      if(Math.abs(pos-f.scrollLeft)>2)pos=f.scrollLeft;
      pos+=d*.03;if(pos>=volta())pos-=volta();
      f.scrollLeft=pos;
    }
    requestAnimationFrame(anda);
  }
  f.addEventListener('mouseenter',function(){fora=true});f.addEventListener('mouseleave',function(){fora=false});
  f.addEventListener('focus',function(){fora=true});f.addEventListener('blur',function(){fora=false});
  ['touchstart','touchmove','touchend','wheel'].forEach(function(e){f.addEventListener(e,function(){toque=performance.now()+2500},{passive:true})});
  botao.addEventListener('click',function(){parada=!parada;botao.textContent=/^en/i.test(document.documentElement.lang)?(parada?'Resume motion':'Pause motion'):(parada?'Continuar movimento':'Pausar movimento')});
  requestAnimationFrame(anda);
});
