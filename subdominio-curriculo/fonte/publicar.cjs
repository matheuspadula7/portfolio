// Monta ../publico/ (autossuficiente, imagens leves). Rodar depois de build.cjs: node publicar.cjs
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
process.chdir(__dirname);
const destino = path.resolve('../publico');
const espera = ms => new Promise(r => setTimeout(r, ms));

const paginas = [...fs.readdirSync('.'), ...fs.readdirSync('en').map(f => 'en/' + f)].filter(f => f.endsWith('.html') && !f.startsWith('cv-'));
const imagens = new Map(); // arquivo de origem -> nome novo
const saidas = {};
const problemas = [];

for (const pagina of paginas) {
  const base = path.dirname(pagina), subir = base === '.' ? '' : '../';
  saidas[pagina] = fs.readFileSync(pagina, 'utf8').replace(/(src|href)="([^"]+)"/g, (tudo, atr, valor) => {
    if (/^(https?:|mailto:|#|data:)/.test(valor)) return tudo;
    const limpo = valor.split(/[?#]/)[0];
    const origem = path.resolve(base, limpo);
    if (!fs.existsSync(origem)) { problemas.push(pagina + ': ' + valor); return tudo; }
    if (!/\.(png|jpe?g|webp)$/i.test(limpo)) return tudo;
    if (!imagens.has(origem)) {
      const prefixo = origem.includes(path.sep + 'telas' + path.sep) ? 't-' : 'a-';
      const nome = path.parse(origem).name;
      imagens.set(origem, prefixo + nome + (nome === 'favicon' ? '.png' : '.webp'));
    }
    return `${atr}="${subir}img/${imagens.get(origem)}"`;
  });
}

const larguraMax = arquivo => {
  if (arquivo === 'a-favicon.png') return 128;
  if (/^t-.*-(mob|m\d)\./.test(arquivo)) return 560;
  if (/^t-/.test(arquivo)) return 1400;
  if (arquivo === 'a-matheus.webp') return 900;
  return 1600;
};

(async () => {
  fs.rmSync(destino, { recursive: true, force: true });
  fs.mkdirSync(destino + '/img', { recursive: true });
  fs.mkdirSync(destino + '/en', { recursive: true });

  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-pub-'));
  const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    ['--headless=new', '--remote-debugging-port=9377', '--user-data-dir=' + perfil, 'about:blank'], { stdio: 'ignore' });
  let alvo;
  for (let i = 0; i < 40 && !alvo; i++) {
    await espera(500);
    try { alvo = (await (await fetch('http://127.0.0.1:9377/json/list')).json()).find(t => t.type === 'page'); } catch {}
  }
  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise(r => (ws.onopen = r));
  let id = 0; const fila = {};
  ws.onmessage = m => { const d = JSON.parse(m.data); if (fila[d.id]) fila[d.id](d); };
  const cdp = (method, params = {}) => new Promise(r => { fila[++id] = r; ws.send(JSON.stringify({ id, method, params })); });

  // versoes menores para o mural da home (600px de altura = 2x o exibido)
  const noMural = new Set();
  for (const p of Object.keys(saidas)) saidas[p] = saidas[p].replace(/<div class="mural".*$/m, linha => linha.replace(/img\/([^"]+)"/g, (t, n) => (noMural.add(n), `img/mural-${n}"`)));
  const tarefas = [...imagens].map(([origem, nome]) => ({ origem, nome, alt: 0 }));
  for (const [origem, nome] of imagens) if (noMural.has(nome)) tarefas.push({ origem, nome: 'mural-' + nome, alt: 600 });
  const medidas = {};
  let antes = 0, depois = 0;
  for (const { origem, nome, alt } of tarefas) {
    const bruto = fs.readFileSync(origem);
    const tipo = origem.endsWith('.png') ? 'image/png' : origem.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
    const saida = nome.endsWith('.png') ? 'image/png' : 'image/webp';
    const r = await cdp('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(async()=>{
      const i=new Image();i.src='data:${tipo};base64,${bruto.toString('base64')}';await i.decode();
      const e=Math.min(1,${alt ? alt + '/i.naturalHeight' : larguraMax(nome) + '/i.naturalWidth'}),c=document.createElement('canvas');
      c.width=Math.round(i.naturalWidth*e);c.height=Math.round(i.naturalHeight*e);
      const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);
      return [c.toDataURL('${saida}',0.82).split(',')[1],c.width,c.height]})()` });
    const [b64, w, h] = r.result.result.value;
    medidas[nome] = [w, h];
    const dados = Buffer.from(b64, 'base64');
    fs.writeFileSync(`${destino}/img/${nome}`, dados);
    if (!alt) antes += bruto.length; depois += dados.length;
  }
  await cdp('Browser.close');

  const limpa = html => html.replace(/href="(?!mailto:|data:|#)([^"]*?)\.html(#[^"]*)?"/g, (t, caminho, ancora) =>
    /^https?:/.test(caminho) && !caminho.startsWith('https://curriculo.matheuspadula.com.br/') ? t : `href="${caminho}${ancora || ''}"`);
  for (const [pagina, html] of Object.entries(saidas)) fs.writeFileSync(destino + '/' + pagina, limpa(html)
    .replace(/<img([^>]*?) src="((?:\.\.\/)?img\/([^"]+))"/g, (t, resto, src, n) => medidas[n] && !/ width=/.test(resto) ? `<img${resto} width="${medidas[n][0]}" height="${medidas[n][1]}" src="${src}"` : t)
    .replace(/<link rel="stylesheet" href="(?:\.\.\/)?site\.css[^"]*">/, () => '<style>' + fs.readFileSync('site.css', 'utf8') + '</style>'));
  for (const f of ['site.css', 'app.js', ...fs.readdirSync('.').filter(f => f.endsWith('.pdf') || /^og(-en)?\.png$/.test(f))]) fs.copyFileSync(f, destino + '/' + f);

  // arquivos do servidor: URL sem index.html, robots e sitemap
  const site = 'https://curriculo.matheuspadula.com.br/';
  fs.writeFileSync(destino + '/.htaccess', String.raw`Options -MultiViews
RewriteEngine On

# quem pede com index ou .html vai para o endereco limpo
RewriteCond %{THE_REQUEST} \s/+(.*/)?index(\.html)?[\s?]
RewriteRule ^ /%1 [R=301,L]
RewriteCond %{THE_REQUEST} \s/+([^?\s]+)\.html[\s?]
RewriteRule ^ /%1 [R=301,L]

# barra no fim quebraria os caminhos relativos
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.+)/$ /$1 [R=301,L]

# entrega o arquivo .html por baixo
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]
`);
  fs.writeFileSync(destino + '/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + site + 'sitemap.xml\n');
  fs.writeFileSync(destino + '/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + paginas.map(f => '<url><loc>' + site + f.replace(/(index)?\.html$/, '') + '</loc></url>').join('\n') + '\n</urlset>\n');
  console.log({ paginas: paginas.length, imagens: imagens.size, antesMB: +(antes / 1e6).toFixed(1), depoisMB: +(depois / 1e6).toFixed(1), problemas });
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
