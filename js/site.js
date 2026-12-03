{
  /* ---------- data e hora de Brasília ---------- */
  const agoraSP = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', weekday: 'short', hour12: false
    }).formatToParts(new Date()).map(x => [x.type, x.value]));
    const dias = { 'dom.': 0, 'seg.': 1, 'ter.': 2, 'qua.': 3, 'qui.': 4, 'sex.': 5, 'sáb.': 6 };
    return { ano: +p.year, mes: +p.month, hora: +p.hour % 24, min: +p.minute, dia: dias[p.weekday] ?? new Date().getDay() };
  };
  const t = agoraSP();
    const anoAtual = document.getElementById('ano-atual');
  if (anoAtual) anoAtual.textContent = t.ano;

  /* ---------- aberto agora ---------- */
  const h = t.hora + t.min / 60, util = t.dia >= 1 && t.dia <= 5, sab = t.dia === 6;
  const st = {
    pa: () => (h >= 7 && h < 21) ? 'Aberto agora' : (h < 7 ? 'Abre hoje às 7h' : 'Abre amanhã às 7h'),
    consultas: () => (util && h >= 7 && h < 18) ? 'Aberto agora' : '',
    exames: () => ((util && h >= 7 && h < 18) || (sab && h >= 7 && h < 13)) ? 'Aberto agora' : ''
  };
  document.querySelectorAll('[data-status]').forEach(el => {
    const fn = st[el.dataset.status];
    if (fn) el.textContent = fn();
  });

  /* ---------- abas ---------- */
  document.querySelectorAll('[data-abas]').forEach(box => {
    const tabs = [...box.querySelectorAll('[role=tab]')];
    const ativar = tab => {
      tabs.forEach(t2 => {
        const sel = t2 === tab;
        t2.setAttribute('aria-selected', String(sel));
        t2.tabIndex = sel ? 0 : -1;
        document.getElementById(t2.getAttribute('aria-controls')).hidden = !sel;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => ativar(tab));
      tab.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        const prox = tabs[(i + d + tabs.length) % tabs.length];
        ativar(prox); prox.focus();
      });
    });
  });

  /* ---------- menu ---------- */
  const bt = document.querySelector('.menu-bt'), menu = document.getElementById('menu');
  if (bt && menu) {
    const fechar = () => { menu.classList.remove('aberto'); bt.setAttribute('aria-expanded', 'false'); };
    bt.addEventListener('click', () => {
      const abrir = !menu.classList.contains('aberto');
      menu.classList.toggle('aberto', abrir);
      bt.setAttribute('aria-expanded', String(abrir));
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) fechar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });
  }

  /* ---------- imprimir edital ---------- */
  document.querySelectorAll('[data-imprimir]').forEach(b => b.addEventListener('click', () => { try { window.print(); } catch (e) {} }));

  /* ---------- traçado da polissonografia (ilustrativo) ---------- */
  const canais = document.getElementById('canais');
  if (canais) {
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const W = 1200, H = 40, M = H / 2;
    const tipos = [
      ['Atividade cerebral', 'eeg', '#C4A76F'],
      ['Movimento dos olhos', 'olhos', '#FFFFFF'],
      ['Atividade muscular', 'musculo', '#FFFFFF'],
      ['Batimentos do coração', 'ecg', '#C4A76F'],
      ['Respiração', 'resp', '#FFFFFF'],
      ['Oxigenação', 'oxi', '#E9DCC0'],
      ['Ronco', 'ronco', '#FFFFFF'],
      ['Posição do corpo', 'pos', '#E9DCC0']
    ];
    const gerar = tipo => {
      const pts = [];
      for (let x = 0; x <= W; x += 4) {
        let y = 0;
        if (tipo === 'eeg') y = Math.sin(x * Math.PI / 20) * 5 + Math.sin(x * Math.PI / 7.5) * 3 + (rnd() - .5) * 8;
        if (tipo === 'olhos') y = Math.sin(x * Math.PI / 100) * 10 + (x % 300 < 30 ? Math.sin(x / 4) * 8 : 0);
        if (tipo === 'musculo') y = (rnd() - .5) * (x % 400 < 60 ? 22 : 4);
        if (tipo === 'ecg') { const k = x % 60; y = k === 20 ? -16 : k === 24 ? 8 : k === 36 ? -3 : 0; }
        if (tipo === 'resp') y = Math.sin(x * Math.PI / 37.5) * 12;
        if (tipo === 'oxi') y = -4 + Math.sin(x * Math.PI / 300) * 3;
        if (tipo === 'ronco') y = (x % 150 < 60) ? (rnd() - .5) * 18 * Math.sin((x % 150) / 60 * Math.PI) : (rnd() - .5) * 1.5;
        if (tipo === 'pos') y = x < 400 ? -6 : x < 800 ? 5 : -6;
        pts.push([x, M + y]);
      }
      return pts;
    };
    canais.innerHTML = tipos.map(([nome, tipo, cor]) => {
      const p = gerar(tipo);
      const d = p.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y.toFixed(1)).join(' ');
      const d2 = p.map(([x, y]) => 'L' + (x + W) + ' ' + y.toFixed(1)).join(' ');
      return `<div class="canal"><span>${nome}</span><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path stroke="${cor}" stroke-opacity=".9" d="${d} ${d2}"/></svg></div>`;
    }).join('');
  }
}
