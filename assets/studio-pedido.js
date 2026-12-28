/* Escolha das artes e resumo do pedido nas páginas de serviço. */
(() => {
  const raiz = document.querySelector('[data-pedido]');
  if (!raiz) return;
  const { titulo, preco, inclui, extra, diasUteis } = JSON.parse(raiz.dataset.pedido);
  const reais = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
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
    if (falta > 0) q('.pd-r ul').append(linha(falta === 1 ? '1 arte para escolher' : falta + ' artes para escolher'));
    q('.pd-t strong').textContent = reais(total);
    q('[data-pix]').textContent = reais(Math.round(total * 95) / 100);

    const v = q('.pd-data input').value, data = v && new Date(v + 'T00:00');
    const dias = data ? uteisAte(data) : null;
    const aviso = q('.pd-av');
    aviso.hidden = !(data && dias < diasUteis);
    let t = 'Olá, Alanne! Quero a ' + titulo + '.\n';
    if (escolhidas.length) t += '\nArtes que escolhi:\n' + escolhidas.map((n, i) => '• ' + n + (i >= inclui ? ' (extra)' : '')).join('\n') + '\n';
    if (falta > 0) t += '\nFalta escolher ' + (falta === 1 ? '1 arte' : falta + ' artes') + '.\n';
    t += '\nTotal: ' + reais(total);
    if (data) t += '\nData do casamento: ' + data.toLocaleDateString('pt-BR');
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
})();
