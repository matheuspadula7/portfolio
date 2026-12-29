/*
 * Padula tracking helper
 * 1) Marca o seu navegador como tráfego interno (GA4 e Clarity), independente do IP.
 *    Abra o site uma vez com ?internal=1 para marcar e ?internal=0 para desmarcar.
 *    Acessos por localhost ou arquivo local também contam como internos.
 * 2) Registra o evento generate_lead no GA4 em cliques de WhatsApp, e-mail e telefone
 *    e no envio de formulários, com os parâmetros:
 *      lead_method   whatsapp | email | phone | form
 *      link_location onde o contato foi clicado (menu, hero, rodape, contato, depoimentos
 *                    ou case-<pagina>)
 *      page_path     caminho da página
 *
 * 3) Pede consentimento e só carrega o GA4 e o Clarity depois do "Aceitar". A escolha fica em
 *    localStorage (padula_consent) e pode ser mudada em "Preferências de cookies", no rodapé.
 *    Com o aceite, os scripts entram depois do load (ou na primeira interação), fora do caminho
 *    crítico. O <head> de cada página só traz o stub do gtag e este arquivo com defer; o
 *    gtag('config') é chamado aqui, já com o flag de tráfego interno definido.
 */
(function () {
  var KEY = 'padula_internal';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  var internal = false;
  try {
    var flag = new URLSearchParams(window.location.search).get('internal');
    if (flag === '1') { localStorage.setItem(KEY, '1'); }
    if (flag === '0') { localStorage.removeItem(KEY); }
    internal = localStorage.getItem(KEY) === '1';
  } catch (e) {}

  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname) || window.location.protocol === 'file:') {
    internal = true;
  }

  window.padulaInternal = internal;

  if (internal) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('set', 'internal', 'true');
  }

  // Descobre onde, na página, o contato foi clicado.
  function leadLocation(el) {
    if (!el || !el.closest) { return 'pagina'; }
    if (el.closest('nav, .nav')) { return 'menu'; }
    if (el.closest('footer')) { return 'rodape'; }
    if (el.closest('.testi-section')) { return 'depoimentos'; }
    if (el.closest('#contato, .contact')) { return 'contato'; }
    if (el.closest('.hero, header')) { return 'hero'; }
    var slug = window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
    if (slug === 'curriculo') { return 'curriculo'; }
    return slug ? 'case-' + slug.replace(/\//g, '-') : 'pagina';
  }

  function sendLead(method, el, extra) {
    var params = {
      lead_method: method,
      link_location: leadLocation(el),
      page_path: window.location.pathname,
      transport_type: 'beacon'
    };
    if (extra) { for (var k in extra) { params[k] = extra[k]; } }
    window.gtag('event', 'generate_lead', params);
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a || a.hasAttribute('data-no-lead')) { return; }
    var href = a.getAttribute('href') || '';
    var method = null;
    // Só conta como lead o link para uma conversa com número (wa.me/55...). O botão "compartilhar"
    // dos artigos usa wa.me/?text=..., que não é contato comigo.
    if (/^https?:\/\/wa\.me\/\d/i.test(href) || /^https?:\/\/(api|web)\.whatsapp\.com\/send\?[^#]*phone=\d/i.test(href) || /^whatsapp:\/\/send\?[^#]*phone=\d/i.test(href)) {
      method = 'whatsapp';
    } else if (/^mailto:/i.test(href)) {
      method = 'email';
    } else if (/^tel:/i.test(href)) {
      method = 'phone';
    }
    if (!method) { return; }
    sendLead(method, a, { link_url: href });
  }, true);

  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    if (!f || f.tagName !== 'FORM') { return; }
    sendLead('form', f, { form_id: f.id || '' });
  }, true);

  // Exposto para a página /whatsapp, que envia o lead sem um clique real.
  window.padulaSendLead = sendLead;

  // GA4 e Clarity saem do caminho critico de carregamento: entram logo depois do load
  // ou na primeira interacao (o que vier antes). Os eventos chamados ate la ficam na fila
  // do dataLayer e do clarity e sao enviados assim que os scripts chegam.
  var GA_ID = 'G-CSJHZ8GRJ0';
  var CLARITY_ID = 'yiovw00pqz';
  var carregado = false;
  var gatilhos = ['pointerdown', 'keydown', 'scroll', 'touchstart'];

  var CONSENT = 'padula_consent';
  var escolha = null;
  try { escolha = localStorage.getItem(CONSENT); } catch (e) {}

  function carregaTags() {
    if (carregado || escolha !== 'sim') { return; }
    carregado = true;
    gatilhos.forEach(function (nome) { window.removeEventListener(nome, carregaTags); });

    window.gtag('js', new Date());
    window.gtag('config', GA_ID, internal ? { traffic_type: 'internal' } : {});
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(g);

    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    var c = document.createElement('script');
    c.async = true;
    c.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
    document.head.appendChild(c);
  }

  // Aviso de cookies: barra baixa, com recusar e aceitar do mesmo tamanho.
  var TEXTOS = {
    pt: { msg: 'Uso cookies do Google Analytics e do Microsoft Clarity para medir as visitas. Eles só são ligados se você aceitar.', nao: 'Rejeitar', sim: 'Aceitar', pref: 'Preferências de cookies', rotulo: 'Aviso de cookies' },
    en: { msg: 'I use Google Analytics and Microsoft Clarity cookies to measure visits. They only run if you accept.', nao: 'Reject', sim: 'Accept', pref: 'Cookie preferences', rotulo: 'Cookie notice' }
  };
  var barra = null;
  var pref = null;

  function textos() {
    var lang = 'pt';
    try { lang = new URLSearchParams(window.location.search).get('lang') || localStorage.getItem('lang') || 'pt'; } catch (e) {}
    if (/^\/en(\/|$)/.test(window.location.pathname)) { lang = 'en'; }
    return TEXTOS[lang === 'en' ? 'en' : 'pt'];
  }

  function escrever() {
    var x = textos();
    if (pref) { pref.textContent = x.pref; }
    if (!barra) { return; }
    barra.setAttribute('aria-label', x.rotulo);
    barra.querySelector('p').textContent = x.msg;
    barra.querySelector('[data-c="nao"]').textContent = x.nao;
    barra.querySelector('[data-c="sim"]').textContent = x.sim;
  }

  function apagarCookies() {
    var host = window.location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (par) {
      var nome = par.split('=')[0].trim();
      if (!/^(_ga|_gid|_clck|_clsk)/.test(nome)) { return; }
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = nome + '=; Max-Age=0; path=/' + d;
      });
    });
  }

  function escolher(valor) {
    var antes = escolha;
    escolha = valor;
    try { localStorage.setItem(CONSENT, valor); } catch (e) {}
    barra.remove();
    document.documentElement.classList.remove('pdl-aviso');
    barra = null;
    if (valor === 'sim') { carregaTags(); return; }
    apagarCookies();
    // Quem retira o aceite precisa que os scripts já carregados parem.
    if (antes === 'sim') { window.location.reload(); }
  }

  function mostrarAviso() {
    if (barra) { return; }
    barra = document.createElement('div');
    barra.className = 'pdl-cookies';
    barra.setAttribute('role', 'region');
    barra.innerHTML = '<p></p><div><button type="button" data-c="nao"></button><button type="button" data-c="sim"></button></div>';
    barra.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-c]');
      if (b) { escolher(b.getAttribute('data-c')); }
    });
    document.body.appendChild(barra);
    escrever();
    document.documentElement.style.setProperty('--pdl-aviso', barra.offsetHeight + 'px');
    document.documentElement.classList.add('pdl-aviso');
  }

  function porLinkNoRodape() {
    var rodape = document.querySelector('footer');
    if (!rodape || pref) { return; }
    pref = document.createElement('button');
    pref.type = 'button';
    pref.className = 'pdl-cookies-pref';
    pref.addEventListener('click', mostrarAviso);
    rodape.appendChild(pref);
    escrever();
  }

  function iniciarAviso() {
    // A página /whatsapp só redireciona: ali não há o que escolher.
    if (/^\/whatsapp/.test(window.location.pathname)) { return; }
    var css = document.createElement('style');
    css.textContent = '.pdl-cookies{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:680px;margin:0 auto;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:14px 16px;border-radius:16px;background:rgba(20,19,16,.94);border:1px solid rgba(245,245,240,.14);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);color:#f5f5f0;font:14px/1.45 Inter,system-ui,sans-serif}'
      + '.pdl-cookies p{margin:0;flex:1 1 300px;color:#d6d6cf;font-size:14px}'
      + '.pdl-cookies div{display:flex;gap:8px;flex:1 0 220px}'
      + '.pdl-cookies button{flex:1;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,245,240,.45);background:transparent;color:#f5f5f0;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}'
      + '.pdl-cookies button:hover,.pdl-cookies button:focus-visible{border-color:#ebbe38;color:#ebbe38}'
      + '.pdl-cookies-pref{display:block;margin:16px auto;padding:8px 12px;background:none;border:0;color:#8a8a82;font:13px Inter,system-ui,sans-serif;text-decoration:underline;cursor:pointer}';
    document.head.appendChild(css);

    // O rodapé é montado por outro script: o link entra quando a página termina de carregar.
    if (document.readyState === 'complete') { porLinkNoRodape(); }
    else { window.addEventListener('load', porLinkNoRodape); }
    if (escolha !== 'sim' && escolha !== 'nao') { mostrarAviso(); }
    // O botão de idioma troca os textos sem recarregar.
    document.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('[data-lang]')) { setTimeout(escrever, 0); }
    });
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', iniciarAviso); }
  else { iniciarAviso(); }

  gatilhos.forEach(function (nome) { window.addEventListener(nome, carregaTags, { passive: true }); });
  // /whatsapp redireciona em menos de 1 segundo: ali a espera perderia o lead.
  if (/^\/whatsapp/.test(window.location.pathname)) { carregaTags(); }
  function depoisDoLoad() { setTimeout(carregaTags, 1500); }
  if (document.readyState === 'complete') { depoisDoLoad(); }
  else { window.addEventListener('load', depoisDoLoad); }
})();
