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
 * 3) Carrega o GA4 e o Clarity depois do load (ou na primeira interação), fora do caminho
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

  function carregaTags() {
    if (carregado) { return; }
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

  gatilhos.forEach(function (nome) { window.addEventListener(nome, carregaTags, { passive: true }); });
  function depoisDoLoad() { setTimeout(carregaTags, 1500); }
  if (document.readyState === 'complete') { depoisDoLoad(); }
  else { window.addEventListener('load', depoisDoLoad); }
})();
