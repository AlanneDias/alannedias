/* Escolha das artes e resumo do pedido nas páginas de serviço. */
(() => {
  const raiz = document.querySelector('[data-pedido]');
  if (!raiz) return;
  const { preco, inclui, extra, diasUteis, ...T } = JSON.parse(raiz.dataset.pedido);
  const lang = document.documentElement.lang || 'pt-BR';
  const reais = v => window.StudioFx?.format(v) ?? 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
  const faltam = n => n === 1 ? T.falta1 : T.faltaN.replace('{n}', n);
  const caixas = [...raiz.querySelectorAll('.pd-l input')];
  const q = s => raiz.querySelector(s);
  const escolhidas = [];

  function uteisAte(data) {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    let n = 0;
    while (d < data && n < 400) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n++; }
    return n;
  }
  function linha(nome, valor) {
    const li = document.createElement('li');
    for (const t of [nome, valor]) if (t) { const s = document.createElement('span'); s.textContent = t; li.append(s); }
    return li;
  }
  function atualizar() {
    const pagas = Math.max(0, escolhidas.length - inclui), total = preco + pagas * extra;
    caixas.forEach(c => {
      const i = escolhidas.indexOf(c.value);
      c.closest('label').querySelector('em').textContent = i >= inclui || (i < 0 && escolhidas.length >= inclui) ? '+ ' + reais(extra) : '';
    });
    q('.pd-r ul').replaceChildren(...[...q('.pd-r').dataset.base.split('|')].map(n => linha(n)),
      ...escolhidas.map((n, i) => linha(n, i >= inclui ? '+ ' + reais(extra) : '')));
    const falta = inclui - escolhidas.length;
    if (falta > 0) q('.pd-r ul').append(linha(faltam(falta)));
    q('.pd-t strong').textContent = reais(total);
    const metade = q('[data-metade]');
    if (metade) metade.textContent = reais(total / 2);

    const v = q('.pd-data input').value, data = v && new Date(v + 'T00:00');
    const dias = data ? uteisAte(data) : null;
    const aviso = q('.pd-av');
    aviso.hidden = !(data && dias < diasUteis);
    let t = T.ola + '\n';
    if (escolhidas.length) t += '\n' + T.artes + '\n' + escolhidas.map((n, i) => '• ' + n + (i >= inclui ? ' (' + T.extraTxt + ')' : '')).join('\n') + '\n';
    if (falta > 0) t += '\n' + faltam(falta) + '\n';
    t += '\n' + T.total + ': ' + reais(total);
    if (data) t += '\n' + T.data + ': ' + data.toLocaleDateString(lang === 'en' ? 'en-US' : lang, { day: 'numeric', month: 'long', year: 'numeric' });
    q('.pd-r .cta').href = 'https://wa.me/5583998361156?text=' + encodeURIComponent(t);
  }
  raiz.addEventListener('change', e => {
    if (caixas.includes(e.target)) {
      const i = escolhidas.indexOf(e.target.value);
      if (e.target.checked && i < 0) escolhidas.push(e.target.value);
      if (!e.target.checked && i >= 0) escolhidas.splice(i, 1);
    }
    atualizar();
  });
  caixas.forEach(c => c.checked && escolhidas.push(c.value)); // volta do navegador
  atualizar();
  window.addEventListener('studio:fx-ready', atualizar);
})();
