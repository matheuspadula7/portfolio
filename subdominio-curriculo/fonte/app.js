const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const tudo = (s, r = document) => [...r.querySelectorAll(s)];

// entrada dos blocos
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); }
}), { rootMargin: '0px 0px -60px' });
tudo('.sobe').forEach(e => obs.observe(e));

// barra de progresso e fileiras que andam com a rolagem
const barra = document.querySelector('.progresso');
const menu = document.querySelector('.barra');
const fluxo = document.querySelector('.fluxo');
const botaoMenu = menu.querySelector('.menu');
const abrirMenu = sim => { menu.classList.toggle('aberta', sim); botaoMenu.setAttribute('aria-expanded', sim); };
botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberta')));
menu.querySelectorAll('.links a').forEach(l => l.addEventListener('click', () => abrirMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') abrirMenu(false); });
addEventListener('click', e => { if (!menu.contains(e.target)) abrirMenu(false); });
const fileiras = tudo('.fileira');
let pedido = false;
function rolar() {
  pedido = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  barra.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  menu.classList.toggle('rolou', scrollY > 24);
  fluxo?.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .6 - fluxo.getBoundingClientRect().top) / fluxo.offsetHeight)));
  if (!calmo) fileiras.forEach(f => {
    const base = f.classList.contains('volta') ? -600 : -40;
    f.style.transform = `translate3d(${base + scrollY * +f.dataset.v}px,0,0)`;
  });
}
addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(rolar); } }, { passive: true });
rolar();

// capas em camadas e botoes magneticos, so com mouse
if (mouse && !calmo) {
  const segue = (el, fn) => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      fn((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
    });
    el.addEventListener('pointerleave', () => fn(0, 0));
  };
  tudo('.capa2').forEach(c => segue(c, (x, y) => { c.style.setProperty('--x', x); c.style.setProperty('--y', y); }));
  tudo('.ima').forEach(b => segue(b, (x, y) => { b.style.translate = `${x * 10}px ${y * 8}px`; }));
}

// carrosseis: passam sozinhos em volta continua, com setas, arraste e pausa
let arrastou = false;
tudo('.arrasta').forEach(trilho => {
  const ctl = document.querySelector(`.controles[data-alvo=".${trilho.classList[1]}"]`);
  const originais = [...trilho.children];
  // copias suficientes para a volta continua tambem em telas largas
  const largura = originais.reduce((soma, el) => soma + el.offsetWidth + 20, 0);
  const copias = Math.ceil(Math.max(screen.width, innerWidth) / largura) || 1;
  for (let n = 0; n < copias; n++) originais.forEach(el => {
    const copia = el.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    trilho.append(copia);
  });
  const volta = () => trilho.children[originais.length].offsetLeft - originais[0].offsetLeft;
  const passo = () => originais[0].offsetWidth + 20;
  const velocidade = +trilho.dataset.v;
  let pos = 0, antes = 0, visivel = false, pausado = calmo, sobre = false, foco = false, espera = 0, inicio = null, de = 0;
  const segura = ms => { espera = performance.now() + ms; };
  const botao = ctl.querySelector('.pausa');
  const rotulo = () => { botao.innerHTML = pausado ? '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M9 6.8v10.4a.6.6 0 0 0 .92.5l8-5.2a.6.6 0 0 0 0-1l-8-5.2a.6.6 0 0 0-.92.5z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M9.25 6.5v11M14.75 6.5v11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'; botao.setAttribute('aria-pressed', pausado); };
  botao.addEventListener('click', () => { pausado = !pausado; espera = 0; rotulo(); });
  rotulo();

  tudo('.gira', ctl).forEach(g => g.addEventListener('click', () => {
    const d = +g.dataset.d;
    segura(4000);
    if (d < 0 && trilho.scrollLeft < passo()) trilho.scrollLeft += volta();
    trilho.scrollBy({ left: d * passo(), behavior: calmo ? 'auto' : 'smooth' });
  }));

  trilho.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') sobre = true; });
  trilho.addEventListener('pointerleave', () => { sobre = false; });
  trilho.addEventListener('focusin', () => { foco = true; });
  trilho.addEventListener('focusout', () => { foco = false; });
  trilho.addEventListener('touchstart', () => segura(1e9), { passive: true });
  trilho.addEventListener('touchend', () => segura(2500));
  trilho.addEventListener('touchcancel', () => segura(2500));
  trilho.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    inicio = e.clientX; de = trilho.scrollLeft; arrastou = false;
  });
  addEventListener('pointermove', e => {
    if (inicio === null) return;
    if (Math.abs(e.clientX - inicio) > 5) { arrastou = true; trilho.classList.add('puxando'); }
    const v = volta();
    trilho.scrollLeft = ((de - (e.clientX - inicio)) % v + v) % v;
  });
  addEventListener('pointerup', () => { inicio = null; trilho.classList.remove('puxando'); });

  new IntersectionObserver(es => { visivel = es[0].isIntersecting; }).observe(trilho);
  requestAnimationFrame(function anda(agora) {
    const dt = Math.min(agora - antes, 50);
    antes = agora;
    if (visivel && !pausado && !sobre && !foco && inicio === null && agora > espera && !document.querySelector('.lente[open]')) {
      if (Math.abs(trilho.scrollLeft - pos) > 2) pos = trilho.scrollLeft;
      pos = (pos + velocidade * dt / 1000) % volta();
      trilho.scrollLeft = pos;
    }
    requestAnimationFrame(anda);
  });
});

// ampliar imagem
const lente = document.querySelector('.lente');
tudo('.amplia').forEach(i => {
  i.tabIndex = i.closest('[aria-hidden]') ? -1 : 0;
  i.setAttribute('role', 'button');
  const abreImg = () => {
    if (arrastou) { arrastou = false; return; }
    const g = lente.querySelector('img') || lente.insertBefore(new Image(), lente.firstChild);
    g.src = i.src; g.alt = i.alt;
    lente.showModal();
  };
  i.addEventListener('click', abreImg);
  i.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); arrastou = false; abreImg(); } });
});
lente.addEventListener('click', e => { if (e.target === lente) lente.close(); });
