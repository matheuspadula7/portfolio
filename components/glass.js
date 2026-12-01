/* Vidro liquido: refracao, brilho que segue o ponteiro e gota deslizante.
   ?vidro=0 na URL desliga tudo, para comparar. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (new URLSearchParams(location.search).get('vidro') === '0') { root.classList.add('sem-vidro'); return; }

  // refracao (filtro SVG em backdrop-filter) so funciona bem em navegadores baseados em Chromium
  var chromium = navigator.userAgentData && navigator.userAgentData.brands.some(function (b) { return /Chromium/i.test(b.brand); });
  if (chromium && matchMedia('(min-width:901px)').matches) {
    document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lente" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
    root.classList.add('lente');
  }

  var SELETOR = '.cta-btn,.btn,.hf-btn,.filter-btn,.testi,.sx-why>div,.stats,.sv-btn,.sv-card,.sv-case,.hero-cta,.result-card,.btn-cta,.chip,.card,.case-card,.author-box,.cta-block';
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || !e.target.closest) return;
    var el = e.target.closest(SELETOR);
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  function gota(caixa, itens, ativo) {
    if (!caixa || !itens.length) return;
    caixa.classList.add('com-gota');
    var g = document.createElement('span');
    g.className = 'gota';
    g.setAttribute('aria-hidden', 'true');
    caixa.insertBefore(g, caixa.firstChild);
    function vai(el) {
      if (!el) { g.style.opacity = '0'; return; }
      g.style.opacity = '1';
      g.style.width = el.offsetWidth + 'px';
      g.style.height = el.offsetHeight + 'px';
      g.style.transform = 'translate(' + el.offsetLeft + 'px,' + el.offsetTop + 'px)';
    }
    function volta() { vai(ativo ? ativo() : null); }
    itens.forEach(function (el) {
      el.addEventListener('mouseenter', function () { vai(el); });
      el.addEventListener('focus', function () { vai(el); });
      el.addEventListener('click', function () { setTimeout(volta, 0); });
    });
    caixa.addEventListener('mouseleave', volta);
    addEventListener('resize', volta);
    volta();
    setTimeout(volta, 600); // as fontes mudam a largura depois do primeiro desenho
  }

  function inicia() {
    var menu = document.querySelector('#nav .nav-links');
    if (menu) gota(menu, [].slice.call(menu.querySelectorAll('a')));
    var filtro = document.querySelector('.filter-btn');
    if (filtro) {
      var caixa = filtro.parentNode;
      gota(caixa, [].slice.call(caixa.querySelectorAll('.filter-btn')));
    }
  }
  if (document.readyState === 'complete') inicia();
  else addEventListener('load', inicia);
})();
