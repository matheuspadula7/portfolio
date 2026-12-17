/* Home: faixa em curva e idioma lembrado entre paginas. */
(function () {
  'use strict';

  // faixa: os cartoes das bordas viram para o centro e crescem
  var tira = document.querySelector('.hf-tira');
  if (tira) {
    var cartoes = [].slice.call(tira.children);
    var parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var desloc = 0, antes = 0, pausa = false, visivel = true, W, w, h, passo;
    var mede = function () {
      W = tira.clientWidth || innerWidth;
      var alto = (tira.parentNode.clientHeight || innerHeight) * .68;
      w = Math.min(alto / 1.12, 620, W * .72); h = w * 1.12; passo = w + 28;
      cartoes.forEach(function (a) { a.style.width = w + 'px'; a.style.height = h + 'px'; });
    };
    var desenha = function () {
      var total = passo * cartoes.length;
      cartoes.forEach(function (a, i) {
        var x = ((i * passo - desloc) % total + total) % total;
        if (x > total / 2) x -= total;
        var u = x / (W / 2), k = Math.min(Math.abs(u), 1.6);
        a.style.transform = 'translate(' + (W / 2 + x - w / 2) + 'px,-50%) perspective(1100px) rotateY(' + (-u * 26) + 'deg) scale(' + (0.9 + k * k * 0.18) + ')';
        a.style.zIndex = String(Math.round(k * 10));
      });
    };
    var laco = function (t) {
      var dt = antes ? Math.min(t - antes, 50) : 0; antes = t;
      if (visivel) { if (!pausa && !parado) desloc += dt * 0.028; desenha(); }
      requestAnimationFrame(laco);
    };
    cartoes.forEach(function (a) {
      a.addEventListener('mouseenter', function () { pausa = true; });
      a.addEventListener('mouseleave', function () { pausa = false; });
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; }).observe(tira);
    addEventListener('resize', mede);
    mede(); desenha(); tira.classList.add('on'); requestAnimationFrame(laco);
  }

  function pronto() {
    var salvo = 'pt';
    try { salvo = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'pt'; } catch (e) {}
    // o clique aciona os dois dicionarios (o da home e o do layout)
    var botao = salvo === 'en' && document.querySelector('.lang button[data-lang="en"]');
    if (botao) { botao.click(); try { localStorage.setItem('lang', 'en'); } catch (e) {} }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.lang button');
      if (b) { try { localStorage.setItem('lang', b.dataset.lang); } catch (err) {} }
    });
  }
  // layout.js injeta o menu no DOMContentLoaded; este roda logo depois
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(pronto, 0); });
  else setTimeout(pronto, 0);
})();

// carrossel do blog: as setas andam um cartao e apagam nas pontas
document.querySelectorAll('.bh-car').forEach(car => {
  const trilho = car.querySelector('.bh-track');
  const [ant, prox] = car.querySelectorAll('.bh-arrow');
  const atualiza = () => {
    ant.disabled = trilho.scrollLeft < 4;
    prox.disabled = trilho.scrollLeft > trilho.scrollWidth - trilho.clientWidth - 4;
  };
  car.querySelectorAll('.bh-arrow').forEach(b => b.addEventListener('click', () => {
    const card = trilho.querySelector('.bh-card');
    const passo = card.offsetWidth + parseFloat(getComputedStyle(trilho).columnGap || 0);
    trilho.scrollBy({ left: passo * Number(b.dataset.dir) });
  }));
  trilho.addEventListener('scroll', atualiza, { passive: true });
  new ResizeObserver(atualiza).observe(trilho);
});
