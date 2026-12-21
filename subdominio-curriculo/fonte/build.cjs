// Gera o site em portugues (raiz) e em ingles (en/). Rodar: node build.cjs
const fs = require('fs');
process.chdir(__dirname);
fs.mkdirSync('en', { recursive: true });

const historias = require('./historias.cjs');
const celular = require('./celular-textos.cjs');
const noAr = {
  agroribeiro: 'https://agroribeirofazendas.com.br/',
  ihs: 'https://ihsadvogados.com/',
  murilo: 'https://murilopereiraprofessor.com/modulacao-intestinal-2027/',
  drrafael: 'https://drrafaelnoraresende.com.br/',
};

const casos = [
  { slug: 'treino', nome: 'Treino', ano: '2026', card: 'treino-hero.jpg',
    titulo: ['Treino, um <em>personal de bolso.</em>', 'Treino, a <em>pocket trainer.</em>'],
    resumo: ['App de treino e alimentação que concebi, desenhei e desenvolvi para treinar com método sem ter um personal.', 'A workout and nutrition app I conceived, designed and built to train with a method without a personal trainer.'],
    papel: ['Produto, UI e desenvolvimento', 'Product, UI and development'], ferr: 'PWA, JavaScript, PHP, MySQL',
    tags: [['Produto', 'UI mobile', 'Design system'], ['Product', 'Mobile UI', 'Design system']],
    problema: [
      ['Eu já tinha experiência de academia, mas não tinha personal. Queria alguém que montasse minhas fichas, acompanhasse minha evolução, sugerisse o que melhorar e cuidasse também da alimentação.', 'I had gym experience but no personal trainer. I wanted something to build my routines, track my progress, suggest improvements and also help with food.'],
      ['O projeto começou com uma entrevista: pedi para a IA me questionar (Grill Me) sobre o que eu queria resolver, o que o app precisava ter e o que não deveria ter. A pesquisa partiu da minha própria rotina como usuário.', 'The project started with an interview: I had AI question me (Grill Me) about what I wanted to solve, what the app needed and what it should leave out. The research came from my own routine as a user.']],
    decisoes: [
      [['Contexto de uso', 'Context of use'], ['Uma mão e pressa.', 'One hand, in a hurry.'], ['Alvo de toque de 48 px e uma ação principal por tela, a única com a cor de destaque.', '48 px touch targets and one primary action per screen, the only one in the accent color.']],
      [['Confiança', 'Trust'], ['A IA sugere, o código calcula.', 'AI suggests, code calculates.'], ['Os números de nutrição vêm da tabela TACO e a tela avisa que a estimativa por foto pode errar.', 'Nutrition figures come from TACO, the Brazilian food composition table, and the screen warns that photo estimates can be wrong.']],
      [['Conexão ruim', 'Poor signal'], ['Funciona sem sinal.', 'Works offline.'], ['As séries ficam no celular e são enviadas quando a conexão volta.', 'Sets are stored on the phone and synced when the connection returns.']],
      [['Crítica própria', 'Self critique'], ['Reescrevi em tokens.', 'Rebuilt on tokens.'], ['Havia contraste de 2,1 a 3,1:1, 18 tamanhos de fonte e 15 raios de borda. Passaram a ser 6 tamanhos e 3 raios.', 'Contrast was 2.1 to 3.1:1, with 18 font sizes and 15 corner radii. It went down to 6 sizes and 3 radii.']],
      [['Controle', 'Control'], ['O plano só muda com aprovação.', 'Plans change only with approval.'], ['O ciclo dura quatro semanas e a troca depende de mim.', 'Cycles last four weeks and switching is my call.']]],
    telas: [['treino-antes-depois.jpg', ['Três rodadas do visual da tela inicial', 'Three rounds of the home screen'], 1], ['treino-antes-uso.jpg', ['Série em andamento, antes e depois', 'Set in progress, before and after']], ['treino-uso.jpg', ['Série e histórico', 'Set and history']]],
    fim: [
      ['Depois de semanas de uso apareceram necessidades que eu não tinha previsto: ajustar o descanso de 15 em 15 segundos, editar um treino do histórico e mudar a data de um treino finalizado.', 'After weeks of use, needs I had not planned showed up: adjusting rest in 15 second steps, editing a past workout and changing the date of a finished one.'],
      ['Até aqui o app tem um único usuário, eu. O próximo passo como produto é colocar outras pessoas para usar e observar onde elas travam.', 'So far the app has a single user, me. The next product step is to have other people use it and watch where they get stuck.']] },
  { slug: 'painel', nome: 'Painel', ano: '2026', card: 'painel-hero.jpg', fundo: '#0d0d0b',
    titulo: ['Painel, tarefas <em>sem o excesso.</em>', 'Painel, tasks <em>without the excess.</em>'],
    resumo: ['Gerenciador de tarefas pessoal que concebi, desenhei e desenvolvi, com quadro Kanban, lembretes e sincronização com o Google Agenda.', 'A personal task manager I conceived, designed and built, with a Kanban board, reminders and Google Calendar sync.'],
    papel: ['Produto, UI e desenvolvimento com IA', 'Product, UI and AI assisted development'], ferr: 'Claude Code, Next.js, React, TypeScript, MySQL',
    tags: [['Produto', 'UI', 'PWA'], ['Product', 'UI', 'PWA']],
    problema: [
      ['Eu queria um gerenciador de tarefas só para mim, nos moldes de um ClickUp simplificado: quadro Kanban com quatro colunas, etiquetas, arrastar e soltar e uma área de lembretes.', 'I wanted a task manager just for me, along the lines of a simplified ClickUp: a four column Kanban board, labels, drag and drop and a reminders area.'],
      ['O desafio era decidir o que deixar de fora. O app tem um único usuário e não precisava de um assistente que gerasse custo de API de IA.', 'The challenge was deciding what to leave out. The app has a single user and did not need an assistant that added AI API costs.']],
    decisoes: [
      [['Assistente', 'Assistant'], ['Sem chat de IA dentro do app.', 'No AI chat inside the app.'], ['O Claude Code cria as tarefas chamando a API do app com um token, então o custo de API de IA é zero. Isso substituiu a ideia inicial de um chat embutido.', 'Claude Code creates tasks by calling the app’s API with a token, so the AI API cost is zero. This replaced the initial idea of an embedded chat.']],
      [['Agenda', 'Calendar'], ['Google Agenda em mão única.', 'One way Google Calendar sync.'], ['Tarefas com prazo viram eventos de dia inteiro e lembretes viram eventos de 30 minutos, com aviso 10 minutos antes. Concluir remove o evento, e uma falha de sincronização nunca quebra o painel.', 'Tasks with a due date become all day events and reminders become 30 minute events with a 10 minute warning. Completing a task removes the event, and a sync failure never breaks the panel.']],
      [['Permissão', 'Permission'], ['O mínimo de acesso ao Google.', 'The least access to Google.'], ['O escopo é o calendar.app.created, e o app cria um calendário próprio, chamado Painel.', 'The scope is calendar.app.created, and the app creates its own calendar, called Painel.']],
      [['Limite', 'Limit'], ['Um limite que o app admite.', 'A limit the app admits.'], ['O app do Google ficou em modo de teste, e a conexão com a agenda expira a cada 7 dias. Como o botão de publicar ficou bloqueado, o app avisa a expiração, oferece reconectar e reaproveita o calendário existente, sem duplicar.', 'The Google app stayed in testing mode, so the calendar connection expires every 7 days. Since the publish button was locked, the app warns about the expiry, offers to reconnect and reuses the existing calendar without duplicating it.']],
      [['Login', 'Login'], ['Entrada só para mim.', 'Access for me only.'], ['O login principal é o do Google, e só o meu e-mail é aceito. A senha é uma alternativa opcional, escondida, com mostrar e ocultar e limite de tentativas. O token da agenda é guardado criptografado (AES-256-GCM).', 'The main login is Google, and only my email is accepted. A password is an optional, hidden alternative, with show and hide and a limit on attempts. The calendar token is stored encrypted (AES-256-GCM).']],
      [['Instalação', 'Install'], ['Instalável, sem cache offline.', 'Installable, no offline cache.'], ['O app é um PWA instalável, com manifest e ícone, e fica sem service worker de propósito, para não guardar dados privados em cache no aparelho.', 'The app is an installable PWA with a manifest and icon, and it has no service worker on purpose, so private data is never cached on the device.']]],
    telas: [['painel-celular.jpg', ['No celular: quadro e lembretes', 'On mobile: board and reminders'], 1]],
    fim: [
      ['O Painel está em produção, atrás de login, e tem um único usuário, eu. Por isso não há métrica de adoção para mostrar, e este case não traz link de acesso. As telas usam dados de exemplo.', 'Painel is in production, behind a login, and has a single user, me. So there is no adoption metric to show, and this case has no access link. The screens use sample data.'],
      ['O que ficou pendente é o limite da agenda: enquanto o app do Google estiver em modo de teste, a conexão precisa ser refeita a cada 7 dias.', 'What is still open is the calendar limit: while the Google app is in testing mode, the connection has to be redone every 7 days.']] },
  { slug: 'agroribeiro', nome: 'Agro Ribeiro', ano: '2026', card: 'ribeiro-desktop.jpg', cor: '#10301d',
    titulo: ['Agro Ribeiro, da marca <em>ao catálogo.</em>', 'Agro Ribeiro, from brand <em>to catalog.</em>'],
    resumo: ['Identidade visual e site para uma corretora de fazendas de alto padrão, com catálogo que o próprio cliente publica.', 'Visual identity and website for a high end farm brokerage, with a catalog the client publishes on their own.'],
    papel: ['Identidade, UI e desenvolvimento', 'Identity, UI and development'], ferr: 'Figma, Illustrator, Astro, Sanity',
    tags: [['Identidade', 'Web', 'CMS'], ['Identity', 'Web', 'CMS']],
    problema: [
      ['Na venda de fazendas de alto padrão, a decisão envolve valores altos e pede confiança técnica antes de qualquer visita.', 'Buying a high end farm involves large sums and calls for technical trust before any visit.'],
      ['Eram dois desafios: comunicar rigor e seriedade documental, e dar ao cliente autonomia para publicar novas fazendas sem depender de desenvolvedor.', 'There were two challenges: convey rigor and documentary seriousness, and let the client publish new farms without a developer.']],
    decisoes: [
      [['Marca', 'Brand'], ['Um selo, não um logotipo.', 'A seal, not just a logo.'], ['Uma moldura oval com a espiga e a linha do terreno, reconhecível como ícone, carimbo ou bordado.', 'An oval frame with the ear of grain and the land line, recognizable as an icon, stamp or embroidery.']],
      [['Cor', 'Color'], ['Verde floresta, dourado, off-white e grafite.', 'Forest green, gold, off-white and graphite.'], ['Quatro cores fixas, com apoio para gráficos e materiais.', 'Four fixed colors, plus support colors for charts and materials.']],
      [['Tipografia', 'Type'], ['Serifa editorial e grotesca.', 'Editorial serif and grotesque.'], ['Półtawski Nowy nos títulos e Host Grotesk no texto e na interface.', 'Półtawski Nowy for headlines, Host Grotesk for text and interface.']],
      [['Conteúdo', 'Content'], ['Autonomia para o cliente.', 'Autonomy for the client.'], ['Catálogo no Sanity. Publicar uma fazenda reconstrói o site em Astro e coloca a versão no ar sozinho.', 'Catalog in Sanity. Publishing a farm rebuilds the Astro site and deploys it automatically.']]],
    telas: [['ribeiro-tablet.jpg', ['Site no tablet', 'Site on tablet']], ['ribeiro-phone.jpg', ['Site no celular', 'Site on phone']], ['agroribeiro2-cover2.jpg', ['Placa de entrada em metal e madeira', 'Entrance sign in metal and wood'], 1], ['agroribeiro2-app4.jpg', ['Aplicação da marca', 'Brand application']], ['agroribeiro2-app5.jpg', ['Aplicação da marca', 'Brand application']]],
    fim: [['O cliente recebeu um manual de marca que serve de referência para qualquer fornecedor e um site em que ele mesmo cadastra as propriedades.', 'The client received a brand guide any supplier can follow and a website where they add properties themselves.']] },
  { slug: 'ihs', nome: 'IHS Advogados', ano: '2026', card: 'ihs-laptop.jpg', cor: '#0b2a36',
    titulo: ['IHS, clareza para <em>muito conteúdo.</em>', 'IHS, clarity for <em>dense content.</em>'],
    resumo: ['Site institucional para um escritório de advocacia, com arquitetura organizada pelas áreas de atuação.', 'Website for a law firm, with an architecture organized around practice areas.'],
    papel: ['UX, UI e desenvolvimento', 'UX, UI and development'], ferr: 'Claude Code, React/Vite, Sanity',
    tags: [['UX', 'UI', 'Responsivo'], ['UX', 'UI', 'Responsive']],
    problema: [
      ['O escritório precisava comunicar autoridade jurídica e facilitar o primeiro contato, sem uma estrutura pesada para manter.', 'The firm needed to convey legal authority and make first contact easy, without a heavy structure to maintain.'],
      ['O conteúdo institucional era extenso e precisava continuar fácil de atualizar.', 'There was a lot of institutional content and it had to stay easy to update.']],
    decisoes: [
      [['Arquitetura', 'Architecture'], ['Organizada pelas áreas de atuação.', 'Built around practice areas.'], ['Hierarquia entre história, especialidades, método, equipe e contato.', 'A hierarchy of history, specialties, method, team and contact.']],
      [['Fluxo', 'Workflow'], ['Design e código juntos.', 'Design and code together.'], ['O desenvolvimento foi feito com Claude Code, sem passagem entre ferramentas.', 'Built with Claude Code, with no handoff between tools.']],
      [['Manutenção', 'Maintenance'], ['Conteúdo em CMS.', 'Content in a CMS.'], ['As atualizações são feitas no Sanity.', 'Updates happen in Sanity.']]],
    telas: [['ihs-tablet.jpg', ['Site no tablet', 'Site on tablet']], ['ihs-phone.jpg', ['Site no celular', 'Site on phone']]],
    fim: [['O site está publicado em ihsadvogados.com, com história, áreas de atuação, equipe e artigos do escritório.', 'The site is live at ihsadvogados.com, with the firm history, practice areas, team and articles.']] },
  { slug: 'murilo', nome: 'Modulação Intestinal', ano: '2026', card: 'murilo', cor: '#072328',
    titulo: ['Modulação Intestinal, muito conteúdo <em>em uma jornada.</em>', 'Gut health course, dense content <em>in one journey.</em>'],
    resumo: ['Landing page de vendas da Formação em Modulação Intestinal 2027, do Professor Murilo Pereira, para profissionais de saúde.', 'Sales landing page for Professor Murilo Pereira’s 2027 gut health program, aimed at health professionals.'],
    papel: ['Direção de design e desenvolvimento com IA', 'Design direction and AI assisted development'], ferr: 'Claude Code, HTML/CSS/JS, GTM',
    tags: [['Landing page', 'Infoproduto', 'Performance'], ['Landing page', 'Online course', 'Performance']],
    problema: [
      ['A nova edição da formação tinha muito a apresentar: para quem é, ementa, livro, experiências presenciais, depoimentos, três modalidades de turma e dúvidas frequentes.', 'The new edition had a lot to present: audience, syllabus, book, in person experiences, testimonials, three class formats and frequent questions.'],
      ['Recebemos a copy e o briefing. O desafio era transformar esse volume em uma página que se lê bem no celular e leva à pré matrícula, sem perder os leads e a medição que o cliente já usava.', 'We received the copy and the brief. The challenge was turning all of it into a page that reads well on a phone and leads to pre enrollment, without losing the lead flow and tracking the client already had.']],
    decisoes: [
      [['Formulário', 'Form'], ['Formulário nativo, mesmo CRM.', 'A native form, same CRM.'], ['Troquei o popup carregado por iframe, que era lento, por um formulário nativo da própria página, que entrega os leads ao mesmo CRM.', 'I replaced a slow iframe popup with a form built natively into the page, delivering leads to the same CRM.']],
      [['Medição', 'Tracking'], ['Nada quebra no rastreio.', 'Tracking stays intact.'], ['Mantive os nomes dos campos que o GTM lê para registrar o lead.', 'I kept the field names that GTM reads to record each lead.']],
      [['Vídeos', 'Videos'], ['A capa primeiro, o vídeo no clique.', 'Cover first, video on click.'], ['Os depoimentos aparecem como capas verticais e o player só carrega quando a pessoa pede.', 'Testimonials show as vertical covers and the player loads only on demand.']],
      [['Escolha', 'Choice'], ['Três turmas lado a lado.', 'Three classes side by side.'], ['São Paulo, Rio e online com a mesma estrutura, para comparar datas e formato.', 'São Paulo, Rio and online share one structure, so dates and formats compare easily.']]],
    telas: [],
    fim: [['A página está no ar. Passou por rodadas de ajuste com o cliente no topo, nas animações, na logo, no livro e nas capas dos vídeos.', 'The page is live, after rounds of client feedback on the hero, motion, logo, book and video covers.']] },
  { slug: 'drrafael', nome: 'Dr. Rafael Nora Resende', ano: '2026', card: 'drrafael-laptop.jpg', cor: '#c9dcee',
    titulo: ['Dr. Rafael, do medo <em>à decisão.</em>', 'Dr. Rafael, from fear <em>to decision.</em>'],
    resumo: ['Site para um cirurgião do aparelho digestivo, pensado para explicar a técnica e reduzir o medo antes da consulta.', 'Website for a digestive surgeon, designed to explain the technique and ease fear before the appointment.'],
    papel: ['UX, texto, UI e desenvolvimento', 'UX, copy, UI and development'], ferr: 'Claude Code',
    tags: [['UX writing', 'UI', 'Saúde'], ['UX writing', 'UI', 'Healthcare']],
    problema: [
      ['O maior obstáculo do paciente antes da consulta é o medo da cirurgia, muitas vezes por informação desatualizada.', 'The biggest barrier before an appointment is fear of surgery, often based on outdated information.'],
      ['A página precisava educar e levar ao agendamento, com clareza médica.', 'The page had to educate and lead to booking, with medical clarity.']],
    decisoes: [
      [['Jornada', 'Journey'], ['A ordem da consulta real.', 'The order of a real consultation.'], ['Primeiro os sintomas, depois como a videolaparoscopia muda o cenário, o passo a passo, depoimentos e perguntas.', 'Symptoms first, then how laparoscopy changes the picture, the steps, testimonials and questions.']],
      [['Texto', 'Copy'], ['Linguagem de paciente.', 'Patient language.'], ['Iterei texto médico e hierarquia juntos, direto na página.', 'I iterated medical copy and hierarchy together, on the page itself.']],
      [['Contato', 'Contact'], ['WhatsApp no lugar do formulário.', 'WhatsApp instead of a form.'], ['É o canal que esse público já usa.', 'It is the channel this audience already uses.']]],
    telas: [['drrafael-tablet.jpg', ['Site no tablet', 'Site on tablet']], ['drrafael-phone.jpg', ['Site no celular', 'Site on phone']]],
    fim: [['O site está no ar, com 92 em performance e 100 em SEO no PageSpeed na medição da entrega.', 'The site is live, scoring 92 in performance and 100 in SEO on PageSpeed at delivery.']] },
];

// [texto pt, nome, empresa pt, texto en, empresa en]
const depoimentos = [
  ['Ele é o tipo de profissional que faz a diferença em qualquer projeto. As landing pages que ele cria são sempre de altíssima qualidade, com um design moderno e intuitivo. Além disso, o Matheus é super prestativo e sempre está pronto para ajudar, mesmo nas situações mais desafiadoras. Sinceramente, ele é o melhor designer com quem já tive o prazer de trabalhar. Recomendo de olhos fechados!', 'Otávio Janoski', 'Essentia', 'He is the kind of professional who makes a difference in any project. The landing pages he creates are always very high quality, with a modern and intuitive design. Matheus is also extremely helpful and always ready to pitch in, even in the most challenging situations. Honestly, he is the best designer I have had the pleasure of working with. I recommend him with my eyes closed!'],
  ['Excelente profissional! Desenvolveu minha logo e meu site com muita qualidade, atenção aos detalhes e total comprometimento. Todo o trabalho foi entregue dentro do prazo combinado, com ótima comunicação durante o processo e sempre aberto a ajustes e sugestões. Fiquei muito satisfeito com o resultado final e recomendo para quem procura um serviço profissional, criativo e confiável.', 'Felipe Eduardo', 'Agro Ribeiro', 'Excellent professional! He developed my logo and website with great quality, attention to detail and full commitment. Everything was delivered on time, with great communication throughout and always open to adjustments and suggestions. I was very satisfied with the result and recommend him to anyone looking for professional, creative and reliable work.'],
  ['O trabalho do Matheus é impecável. Rápido, prático e pró-ativo. Transformei o site de amador para profissional e com certeza os resultados respondem por si. Recomendo muito.', 'Marianna Nunes', 'Avaliação no Google', 'Matheus does impeccable work. Fast, practical and proactive. My site went from amateur to professional and the results certainly speak for themselves. Highly recommended.', 'Google review'],
  ['O melhor que tivemos! Além da entrega nos prazos estipulados, Matheus foi muito atencioso, e prestativo. Atendeu além das nossas expectativas no criativo como também na postura profissional. Recomendamos muito.', 'Victória Lombardi', 'Rede UltraObra', 'The best we have had! Besides delivering on schedule, Matheus was very attentive and helpful. He exceeded our expectations both in the creative work and in his professional attitude. Highly recommended.'],
  ['Matheus trabalha muito bem com o briefing do cliente, e traz boas ideias para aprimorar os resultados. Como proprietário da "Nuestra Casa - empanadas" [...], estou bastante satisfeito com o Padula Design Studio... e recomendo!', 'José Luiz Maio', 'Nuestra Casa Empanadas', 'Matheus works very well with the client brief and brings good ideas to improve results. As the owner of "Nuestra Casa - empanadas" [...], I am very satisfied with Padula Design Studio and I recommend it!'],
  ['Adoro o serviço do Padula Design, já contratei várias vezes e indico muito. Ágil, educado, muito bom.', 'Janaina Oliveira', 'Menndel & Melo', 'I love Padula Design. I have hired them several times and recommend them a lot. Quick, polite, very good.'],
  ['Atendimento excelente, bom preço, entrega impecável e prazo cumprido. Recomendo!', 'Renan Rocha', 'Fullzion', 'Excellent service, fair price, impeccable delivery and on time. Recommended!'],
  ['Muito satisfeito com os serviços prestados, atendimento e competência para concluir as tarefas programadas, foram o destaque da prestação executada.', 'Eduardo Faria', '5º Set', 'Very satisfied with the services. The attention and competence in completing the planned tasks stood out.'],
  ['Matheus é um excelente profissional e o trabalho é desenvolvido com foco nas demandas do cliente.', 'Andressa Almeida', 'Instituto Oka', 'Matheus is an excellent professional and the work focuses on what the client needs.'],
  ['Super aprovo! Competência e qualidade, além de cumprir todos os prazos.', 'Otavio James', 'Alavanka, Negócios Digitais', 'Fully approve! Competence and quality, and every deadline met.'],
  ['Trabalho excelente. Bom atendimento.', 'Francisco Gomes', 'Avaliação no Google', 'Excellent work. Good service.', 'Google review'],
];

const url = (ingles, arquivo) => 'https://curriculo.matheuspadula.com.br/' + (ingles ? 'en/' : '') + (arquivo === 'index.html' ? '' : arquivo);

for (const lang of ['pt', 'en']) {
  const en = lang === 'en';
  const t = (pt, ing) => (en ? ing : pt);
  const x = a => a[en ? 1 : 0];
  const R = en ? '../' : '';
  const A = R + '../../assets/', I = A + 'images/', T = R + 'telas/';
  const PRE = en ? 'en/' : '';
  const cv = en ? 'Matheus_Padula_CV_UI_Designer_EN.pdf' : 'Matheus_Padula_CV_UI_Designer.pdf';

  const pagina = (arquivo, titulo, desc, corpo) => `<!DOCTYPE html>
<html lang="${en ? 'en' : 'pt-BR'}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}</script>
<script src="https://matheuspadula.com.br/tracking.js?v=2" defer></script>
<link rel="canonical" href="${url(en, arquivo)}">
<link rel="alternate" hreflang="pt-BR" href="${url(false, arquivo)}">
<link rel="alternate" hreflang="en" href="${url(true, arquivo)}">
<link rel="alternate" hreflang="x-default" href="${url(false, arquivo)}">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Matheus Padula">
<meta property="og:locale" content="${en ? 'en_US' : 'pt_BR'}">
<meta property="og:url" content="${url(en, arquivo)}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://curriculo.matheuspadula.com.br/${en ? 'og-en' : 'og'}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://api.fontshare.com">
<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="icon" href="${A}favicon.png">
<link rel="stylesheet" href="${R}site.css?v=28">
</head>
<body>
<div class="progresso" aria-hidden="true"></div>
<header class="barra">
  <a class="marca" href="./"><img src="${A}favicon.png" alt=""><span>Matheus Padula</span></a>
  <nav>
    <div class="links" id="links"><a class="some" href="./#projetos">${t('Projetos', 'Work')}</a><a class="some" href="./#sobre">${t('Sobre', 'About')}</a><a class="some" href="./#habilidades">${t('Habilidades', 'Skills')}</a><a class="some" href="./#trajetoria">${t('Trajetória', 'Experience')}</a><a class="contato" href="#contato">${t('Falar comigo', 'Get in touch')}</a></div>
    <a class="idioma" href="${(en ? '../' : 'en/') + (arquivo === 'index.html' ? '' : arquivo)}" hreflang="${en ? 'pt-BR' : 'en'}" aria-label="${t('View in English', 'Ver em português')}">${t('EN', 'PT')}</a>
    <a class="btn ouro ima" href="#contato">${t('Falar comigo', 'Get in touch')}</a>
    <button class="menu" type="button" aria-expanded="false" aria-controls="links" aria-label="${t('Abrir menu', 'Open menu')}"><span></span><span></span><span></span></button>
  </nav>
</header>
<main>
${corpo}
</main>
<div class="c fim" id="contato">
  <div><h2>${t('Tem uma vaga de UI? <em>Vamos conversar.</em>', 'Hiring a UI designer? <em>Let’s talk.</em>')}</h2></div>
  <div><p class="dim">${t('Respondo por e-mail e pelo LinkedIn.', 'I reply by email and on LinkedIn.')}</p><div class="acoes"><a class="btn ouro ima" href="mailto:matheuspadula7@gmail.com">${t('Enviar e-mail', 'Send an email')}</a><a class="btn ima" href="https://www.linkedin.com/in/matheus-padula/">${t('Abrir LinkedIn', 'Open LinkedIn')}</a></div></div>
</div>
<div class="c rodape"><span>Matheus Padula, UI Designer</span><span>${t('Trabalhos para clientes', 'Client work')}: <a href="http://matheuspadula.com.br/">matheuspadula.com.br</a></span></div>
<a class="zap" href="https://wa.me/5512974054956?text=${encodeURIComponent(t('Olá, Matheus! Vi seu portfólio e quero conversar sobre uma vaga.', 'Hi Matheus! I saw your portfolio and would like to talk about a role.'))}" target="_blank" rel="noopener" aria-label="${t('Conversar no WhatsApp', 'Chat on WhatsApp')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.13c-1.52 0-3-.41-4.29-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.48-.02s-.43.06-.66.31c-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg></a>
<dialog class="lente"><form method="dialog"><button class="btn">${t('Fechar', 'Close')}</button></form></dialog>
<script src="${R}app.js?v=28"></script>
</body>
</html>`;

  const tags = l => `<div class="tags">${l.map(v => `<span>${v}</span>`).join('')}</div>`;
  const linha = (q, h) => `<div class="linha"><div class="mono">${q}</div><div>${h}</div></div>`;
  const capa = c => c.cor
    ? `<div class="capa2" style="--c:${c.cor};view-transition-name:capa-${c.slug}"><div class="janela"><img src="${T}${c.slug}-desk.png" alt="${c.nome}, ${t('site no computador', 'desktop site')}"></div><div class="fone"><img src="${T}${c.slug}-mob.png" alt="${c.nome}, ${t('site no celular', 'mobile site')}"></div></div>`
    : `<div class="capa2 cheia" style="${c.fundo ? 'background:' + c.fundo + ';' : ''}view-transition-name:capa-${c.slug}"><img src="${I + c.card}" alt="${c.nome}"${c.fundo ? ' style="object-fit:contain"' : ''}></div>`;

  casos.forEach((c, i) => {
    const n = casos[(i + 1) % casos.length];
    fs.writeFileSync(PRE + c.slug + '.html', pagina(c.slug + '.html', c.nome + ' | Matheus Padula', x(c.resumo), `
<div class="c caso-topo">
  <div><h1>${x(c.titulo)}</h1><p class="lead">${x(c.resumo)}</p>${noAr[c.slug] ? `<a class="btn no-ar" href="${noAr[c.slug]}" target="_blank" rel="noopener">${t('Ver o site no ar', 'Visit the live site')} ↗</a>` : ''}</div>
  <div class="ficha"><div><span class="mono">${t('Meu papel', 'My role')}</span>${x(c.papel)}</div><div><span class="mono">${t('Ferramentas', 'Tools')}</span>${c.ferr}</div><div><span class="mono">${t('Ano', 'Year')}</span>${c.ano}</div></div>
</div>
<div class="c">${capa(c)}</div>
<div class="c bloco sobe"><h2>${t('O problema', 'The problem')}</h2><div class="texto">${c.problema.map(p => `<p>${x(p)}</p>`).join('')}</div></div>
${historias[c.slug].capitulos.map(k => `<div class="c bloco sobe"><h2>${x(k.t)}</h2><div class="texto">${k.paras.map(p => `<p>${x(p)}</p>`).join('')}</div></div>`).join('')}
${historias[c.slug].cenas.length ? `<div class="c cenas"><h2 class="sobe">${t('Tela a tela', 'Screen by screen')}</h2>${historias[c.slug].cenas.map(k => `<div class="cena sobe"><img class="amplia" src="${k.img.startsWith('t:') ? T + k.img.slice(2) + (k.img.includes('.') ? '' : '.jpg') : I + k.img}" alt="${x(k.t)}" loading="lazy"><div><h3>${x(k.t)}</h3><p>${x(k.p)}</p></div></div>`).join('')}</div>` : ''}
<div class="c bloco sobe"><h2>${t('Decisões', 'Decisions')}</h2><div>${c.decisoes.map(([q, h, d]) => linha(x(q), `<p><b>${x(h)}</b> ${x(d)}</p>`)).join('')}</div></div>
<div class="c galeria">${c.telas.map(([f, l, tudo]) => `<figure class="sobe${tudo ? ' tudo' : ''}"><img class="amplia" src="${I + f}" alt="${x(l)}" loading="lazy"><figcaption class="mono">${x(l)}</figcaption></figure>`).join('')}</div>
${celular[c.slug] ? `<div class="celulares"><div class="c bloco sobe"><h2>${t('No celular', 'On mobile')}</h2><div class="texto"><p>${x(celular[c.slug].texto)}</p></div></div><div class="c controles-cel"><div class="controles" data-alvo=".cel"><button class="btn gira" type="button" data-d="-1" aria-label="${t('Anterior', 'Previous')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="btn pausa" type="button" aria-pressed="false" aria-label="${t('Pausar movimento', 'Pause motion')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M9.25 6.5v11M14.75 6.5v11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><button class="btn gira" type="button" data-d="1" aria-label="${t('Próximo', 'Next')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div><div class="arrasta cel${celular[c.slug].baixa ? ' baixa' : ''}" data-v="30" tabindex="0" role="group" aria-label="${t('Telas no celular', 'Mobile screens')}">${celular[c.slug].telas.map(([f, pt, ing]) => `<figure><img class="amplia" src="${T + f}" alt="${t(pt, ing)}" loading="lazy"><figcaption class="mono">${t(pt, ing)}</figcaption></figure>`).join('')}</div></div>` : ''}
<div class="c bloco sobe"><h2>${t('Como ficou', 'Outcome')}</h2><div class="texto">${c.fim.map(p => `<p>${x(p)}</p>`).join('')}</div></div>
<div class="c"><a class="prox" href="${n.slug}.html"><span class="mono">${t('Próximo projeto', 'Next project')}</span><h2>${n.nome} →</h2></a></div>`));
  });

  const img = v => (v.startsWith('t:') ? T + v.slice(2) + '.png' : A + v);
  const fileira = l => l.map(v => `<img src="${img(v)}" alt="">`).join('');
  const f1 = ['images/treino-hero.jpg', 't:agroribeiro-mob', 't:ihs-desk', 't:drrafael-mob', 't:murilo-desk', 't:agroribeiro-desk'];
  const f2 = ['t:drrafael-desk', 't:ihs-mob', 'images/treino-telas.jpg', 't:agroribeiro-desk', 'images/ribeiro-phone.jpg', 't:ihs-desk'];

  const grupos = [
    ['', t('Design de interface', 'Interface design'), '', ['Figma (' + t('avançado', 'advanced') + ')', 'Framer', 'UI/UX', 'Wireframe', t('Prototipagem de alta fidelidade', 'High fidelity prototyping'), 'Design system', t('Design responsivo', 'Responsive design'), t('Acessibilidade (WCAG)', 'Accessibility (WCAG)')]],
    ['', t('Web e publicação', 'Web and shipping'), '', ['GitHub', 'Git', 'CI/CD', 'HTML/CSS', 'Astro', 'React/Vite', 'WordPress', 'Elementor', 'Sanity (CMS headless)', 'Core Web Vitals', 'SEO']],
    [' larga', t('Fluência em IA', 'AI fluency'), t('Entrevista de requisitos antes de construir, especificação escrita antes do código e revisão de tudo que a IA entrega.', 'Requirements interview before building, a written spec before code and review of everything AI delivers.'), ['Claude Code', 'Claude', 'ChatGPT', 'Grill Me', 'Spec Driven Development', 'Figma Weave', 'Midjourney', 'Adobe Firefly']],
    ['', t('Marca e criação', 'Brand and creative'), '', [t('Identidade visual', 'Visual identity'), 'Branding', 'Photoshop', 'Illustrator', 'InDesign', 'Premiere Pro', 'After Effects', 'Copywriting']],
    ['', t('Negócio e dados', 'Business and data'), '', [t('Otimização de conversão (CRO)', 'Conversion optimization (CRO)'), 'Google Analytics (GA4)', 'Facebook Ads', 'Google Ads', 'Agile/Scrum', t('Gestão de stakeholders', 'Stakeholder management')]],
  ];

  const passos = [
    [t('Perguntar', 'Ask'), t('Antes de desenhar, uma entrevista sobre o que resolver, o que precisa ter e o que fica de fora. Nos projetos maiores, com o Grill Me.', 'Before designing, an interview about what to solve, what it needs and what stays out. On larger projects, with Grill Me.'), t('No Treino, a primeira coisa foi pedir para a IA me questionar sobre o app que eu queria.', 'On Treino, the first thing was having AI question me about the app I wanted.')],
    [t('Especificar', 'Specify'), t('As respostas viram uma especificação escrita antes de qualquer tela ou linha de código.', 'The answers become a written spec before any screen or line of code.'), t('No Treino, três restrições guiaram tudo: uma mão, sinal ruim e dados de saúde sensíveis.', 'On Treino, three constraints drove everything: one hand, poor signal and sensitive health data.')],
    [t('Desenhar', 'Design'), t('Wireframe, componentes e telas, com hierarquia, estados e o texto de cada botão.', 'Wireframe, components and screens, with hierarchy, states and the copy on every button.'), t('No Treino, criticar o meu próprio design levou de 18 para 6 tamanhos de fonte.', 'On Treino, critiquing my own design took it from 18 font sizes to 6.')],
    [t('Publicar e ajustar', 'Ship and refine'), t('Desenvolvimento com IA, revisão minha e ajustes a partir do uso real.', 'AI assisted development, my review, and changes based on real use.'), t('No Treino, o uso pediu o que o plano não previa, como ajustar o descanso de 15 em 15 segundos.', 'On Treino, real use asked for what the plan missed, such as adjusting rest in 15 second steps.')],
  ];

  fs.writeFileSync(PRE + 'index.html', pagina('index.html', 'Matheus Padula | UI Designer', t('UI Designer há mais de 9 anos: desenho interfaces e coloco no ar.', 'UI Designer with 9+ years: I design interfaces and ship them.'), `
<div class="c abre2">
  <h1>${t('Design que resolve problemas <em>de ponta a ponta.</em>', 'Design that solves problems, <em>end to end.</em>')}</h1>
  <div>
    <p>${t('<b>UI Designer há mais de 9 anos.</b> Entendo o problema, desenho a solução e acompanho até ela funcionar no ar, em sites, landing pages e apps.', '<b>UI Designer for 9+ years.</b> I understand the problem, design the solution and follow it until it works in production, across websites, landing pages and apps.')}</p>
    <div class="acoes"><a class="btn ouro ima" href="${R}${cv}" download>${t('Baixar currículo', 'Download résumé')}</a><a class="btn ima" href="#projetos">${t('Ver projetos', 'See the work')}</a></div>
    <span class="status">${t('Aberto a vagas de design, inclusive remotas no exterior', 'Open to design roles, including remote ones worldwide')}</span>
  </div>
</div>
<div class="mural" aria-hidden="true"><div class="fileira" data-v="-0.35">${fileira(f1)}</div><div class="fileira volta" data-v="0.35">${fileira(f2)}</div></div>
<section class="c" id="projetos">
  <div class="cab"><h2>${t('Projetos em <em>destaque.</em>', 'Selected <em>work.</em>')}</h2><p>${t('Dois produtos próprios e quatro trabalhos para clientes, com o problema, as decisões que tomei e as telas.', 'Two products of my own and four client projects, with the problem, the decisions I made and the screens.')}</p></div>
  <div class="grade">${casos.map((c, i) => `<a class="item sobe${i === 0 ? ' maior' : ''}" href="${c.slug}.html">${capa(c)}<div class="leg"><div><h3>${c.nome}</h3><p>${x(c.resumo)}</p>${tags(x(c.tags))}</div><span class="seta" aria-hidden="true">↗</span></div></a>`).join('')}</div>
</section>
<section class="c" id="sobre"><div class="sobre">
  <img src="${A}matheus.png" alt="Matheus Padula" loading="lazy">
  <div><h2>${t('Bonito é o começo. <em>Precisa funcionar.</em>', 'Looking good is the start. <em>It has to work.</em>')}</h2>
  <p>${t('Sou o Matheus, formado em Publicidade e trabalhando com web desde 2017. Passei por agência, por operação de tráfego e tenho o meu próprio estúdio.', 'I’m Matheus. I studied Advertising and have worked on the web since 2017, in agencies, in paid traffic teams and in my own studio.')}</p>
  <p>${t('Como também publico o que desenho, projeto sabendo o que é viável construir e converso de perto com quem desenvolve.', 'Because I also ship what I design, I know what is feasible to build and work closely with developers.')}</p></div>
</div></section>
<section class="c" id="habilidades">
  <div class="cab"><h2>${t('O que eu <em>sei fazer.</em>', 'What I <em>can do.</em>')}</h2><p>${t('As ferramentas e práticas que uso no dia a dia.', 'The tools and practices I use day to day.')}</p></div>
  <div class="hab">${grupos.map(([classe, nome, frase, itens]) => `<div class="cx sobe${classe}"><h3>${nome}</h3>${frase ? `<p>${frase}</p>` : ''}${tags(itens)}</div>`).join('')}</div>
</section>
<section class="c processo">
  <div class="proc-titulo"><h2>${t('Como eu <em>trabalho.</em>', 'How I <em>work.</em>')}</h2><p>${t('Quatro etapas, com o exemplo de como cada uma aconteceu no Treino.', 'Four steps, each with how it played out on Treino.')}</p></div>
  <ol class="fluxo">${passos.map((p, i) => `<li class="sobe" style="--i:${i}"><span class="num">${i + 1}</span><div class="cx"><h3>${p[0]}</h3><p class="oque">${p[1]}</p><p class="exemplo"><span class="mono">${t('Na prática', 'In practice')}</span>${p[2]}</p></div></li>`).join('')}</ol>
</section>
<section class="c" id="trajetoria">
  <div class="tit"><h2>${t('Trajetória.', 'Experience.')}</h2><p>${t('Publicidade na formação, web no dia a dia desde 2017.', 'Trained in advertising, working on the web since 2017.')}</p></div>
  ${linha(t('2017 até hoje', '2017 to today'), t('<p><b>Padula Design Studio, fundador e web designer.</b> Projetos web de ponta a ponta para clientes, do protótipo no Figma ao site publicado, e identidades visuais.</p>', '<p><b>Padula Design Studio, founder and web designer.</b> End to end web projects for clients, from Figma prototype to live site, plus visual identities.</p>'))}
  ${linha(t('2023 a 2025', '2023 to 2025'), t('<p><b>Fullzion, web designer pleno.</b> Biblioteca de componentes no Figma, protótipos de alta fidelidade, UI/UX de landing pages e criativos para campanhas.</p>', '<p><b>Fullzion, mid level web designer.</b> Component library in Figma, high fidelity prototypes, landing page UI/UX and campaign creatives.</p>'))}
  ${linha('2021', t('<p><b>Prod Agência, assistente de design.</b> Storyboards, key visuals e materiais de campanha.</p>', '<p><b>Prod Agência, design assistant.</b> Storyboards, key visuals and campaign materials.</p>'))}
  ${linha(t('2018 a 2021', '2018 to 2021'), t('<p><b>OBF Negócios Digitais, web designer.</b> Landing pages em WordPress e anúncios.</p>', '<p><b>OBF Negócios Digitais, web designer.</b> WordPress landing pages and ads.</p>'))}
  <h3 class="sub">${t('Formação', 'Education')}</h3>
  <div class="formacao">
    <div class="cx sobe destaque"><span class="mono">${t('2026 até 2028, em andamento', '2026 to 2028, in progress')}</span><h4>${t('Segurança da Informação', 'Information Security')}</h4><p>${t('Curso superior de tecnologia, UNINTER.', 'Technology degree, UNINTER.')}</p></div>
    <div class="cx sobe destaque"><span class="mono">${t('2015 a 2018', '2015 to 2018')}</span><h4>${t('Publicidade e Propaganda', 'Advertising')}</h4><p>${t('Bacharelado, UNIFATEA.', 'Bachelor’s degree, UNIFATEA.')}</p></div>
    <div class="cx sobe"><h4>${t('Cursos', 'Courses')}</h4><ul>
      <li><span><b>Figma</b>, Felipe Santana / FEUX</span> <span class="mono">${t('desde 2023', 'since 2023')}</span></li>
      <li><span><b>${t('Marketing Digital', 'Digital Marketing')}</b>, O Novo Mercado</span> <span class="mono">${t('desde 2021', 'since 2021')}</span></li>
      <li><span><b>${t('Design Gráfico', 'Graphic Design')}</b>, Escola Casa</span> <span class="mono">2021</span></li>
      <li><span><b>WordPress + Elementor</b>, Chief of Design</span> <span class="mono">2020</span></li></ul></div>
    <div class="cx sobe"><h4>${t('Idiomas', 'Languages')}</h4><ul>
      <li><b>${t('Português', 'Portuguese')}</b> <span class="mono">${t('nativo', 'native')}</span></li>
      <li><b>${t('Inglês', 'English')}</b> <span class="mono">${t('fluente', 'fluent')}</span></li>
      <li><b>${t('Espanhol', 'Spanish')}</b> <span class="mono">${t('básico', 'basic')}</span></li></ul></div>
  </div>
</section>
<section class="solta">
  <div class="c cab"><h2><em>${t('Criativos.', 'Creatives.')}</em></h2><div class="controles-txt"><p>${t('Peças de campanha. Use as setas, arraste ou clique para ampliar.', 'Campaign pieces. Use the arrows, drag or click to enlarge.')}</p><div class="controles" data-alvo=".pecas"><button class="btn gira" type="button" data-d="-1" aria-label="${t('Anterior', 'Previous')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="btn pausa" type="button" aria-pressed="false" aria-label="${t('Pausar movimento', 'Pause motion')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M9.25 6.5v11M14.75 6.5v11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><button class="btn gira" type="button" data-d="1" aria-label="${t('Próximo', 'Next')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div></div>
  <div class="arrasta pecas" data-v="40">${[1, 2, 3, 4, 5, 6].map(n => `<img class="amplia" src="${I}grafico_${n}.jpg" alt="${t('Criativo', 'Creative')} ${n}" draggable="false">`).join('')}</div>
</section>
<section class="solta">
  <div class="c cab"><h2>${t('Quem já <em>trabalhou comigo.</em>', 'People who <em>worked with me.</em>')}</h2><div class="controles-txt">${en ? '<p>Translated from Portuguese.</p>' : ''}<div class="controles" data-alvo=".deps"><button class="btn gira" type="button" data-d="-1" aria-label="${t('Anterior', 'Previous')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="btn pausa" type="button" aria-pressed="false" aria-label="${t('Pausar movimento', 'Pause motion')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M9.25 6.5v11M14.75 6.5v11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><button class="btn gira" type="button" data-d="1" aria-label="${t('Próximo', 'Next')}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div></div>
  <div class="arrasta deps" data-v="26" tabindex="0" aria-label="${t('Depoimentos', 'Testimonials')}">${depoimentos.map(d => `<blockquote class="cx"><p>${en ? d[3] : d[0]}</p><footer>${d[1]}<span class="mono">${en ? (d[4] || d[2]) : d[2]}</span></footer></blockquote>`).join('')}</div>
</section>`));
}
console.log('ok');
