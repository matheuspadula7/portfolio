// Narrativa de cada case. 't:' = captura em telas/, o resto vem de assets/images.
const c = (img, tPt, tEn, pPt, pEn) => ({ img, t: [tPt, tEn], p: [pPt, pEn] });
const cap = (tPt, tEn, ...paras) => ({ t: [tPt, tEn], paras });

module.exports = {
  treino: {
    capitulos: [
      cap('Por que criar um app para mim', 'Why build an app for myself',
        ['Eu treino com o celular na mão. Entre uma série e outra quero ver a carga do último treino, marcar a série feita e deixar o descanso correr. À noite, quero registrar o jantar em poucos toques.', 'I train with my phone in hand. Between sets I want to see last session’s load, tick the set and let the rest timer run. At night I want to log dinner in a few taps.'],
        ['Os apps que testei pediam atenção demais para tarefas pequenas, ou traziam recursos que eu nunca usaria. Esse contexto, com uma mão e com pressa, virou o critério de quase toda decisão.', 'The apps I tried demanded too much attention for small tasks, or came with features I would never use. That context, one hand and in a hurry, became the test for almost every decision.']),
      cap('Começar perguntando', 'Starting with questions',
        ['Antes da primeira tela, pedi para a IA me entrevistar sobre o aplicativo: o que eu queria resolver, o que ele precisava ter e o que não tinha que ter. Responder obrigou a separar desejo de necessidade.', 'Before the first screen, I had AI interview me about the app: what I wanted to solve, what it needed and what it should not have. Answering forced me to separate wants from needs.'],
        ['A ideia central saiu daí: um personal de bolso, que monta as fichas, acompanha a evolução e sugere melhorias, com a alimentação no mesmo lugar.', 'The core idea came out of it: a pocket trainer that builds routines, tracks progress and suggests improvements, with food in the same place.']),
      cap('A crítica que mudou o app', 'The critique that changed the app',
        ['Com o app em uso, fiz uma crítica dele rodando em 375 pixels de largura. O texto branco sobre o card laranja tinha contraste de 2,1 a 3,1 para 1, quando o mínimo para texto normal é 4,5 para 1.', 'With the app in use, I critiqued it at 375 pixels wide. White text on the orange card had 2.1 to 3.1:1 contrast, while the minimum for normal text is 4.5:1.'],
        ['A mesma cor marcava ação principal, aba ativa, dia feito e barras, então nada se destacava. Eram 18 tamanhos de fonte, 15 raios de borda, botões de 40 pixels e nenhum estilo de foco para teclado.', 'The same color marked the primary action, the active tab, completed days and bars, so nothing stood out. There were 18 font sizes, 15 corner radii, 40 pixel buttons and no keyboard focus style.'],
        ['Reescrevi o CSS em tokens. A regra que mais mudou a cara do app foi simples: uma ação principal por tela, e só ela leva a cor de destaque.', 'I rebuilt the CSS on tokens. The rule that changed the app the most was simple: one primary action per screen, and only it gets the accent color.']),
      cap('Três rodadas visuais', 'Three visual rounds',
        ['A primeira, em grafite sem brilho, corrigiu contraste e hierarquia, mas ficou burocrática. A segunda trouxe fundo quase preto, barra de abas flutuante e um medidor em arco para a meta do dia, e foi aí que o app ganhou personalidade.', 'The first, in flat graphite, fixed contrast and hierarchy but felt bureaucratic. The second brought a near black background, a floating tab bar and an arc gauge for the daily goal, and that is where the app got a personality.'],
        ['Na terceira, troquei o laranja pelo verde-limão. Como a cor vem de uma única variável, a troca foi de um valor. Só os ícones do app instalado, que são imagens, precisaram ser refeitos.', 'In the third I swapped orange for lime. Since the color comes from a single variable, it was a one value change. Only the installed app icons, which are images, had to be redone.']),
      cap('O que a IA faz e o que eu decido', 'What AI does and what I decide',
        ['A IA escreveu e revisou código comigo. Eu decidi o produto, o que entra, o que fica de fora e como o app se comporta quando erra.', 'AI wrote and reviewed code with me. I decided the product, what goes in, what stays out and how the app behaves when it gets things wrong.'],
        ['O desenho que repito: a IA lê um print, sugere um alimento e redige um comentário. O código garante a conta, a regra e a aprovação.', 'The pattern I repeat: AI reads a screenshot, suggests a food and drafts a comment. Code guarantees the math, the rule and the approval.']),
    ],
    cenas: [
      c('treino-antes-uso.jpg', 'A série em andamento', 'The set in progress', 'É a tela mais usada. Um exercício por vez, carga anterior à vista, sugestão de progressão e a série atual em destaque.', 'The most used screen. One exercise at a time, last load in sight, a progression suggestion and the current set highlighted.'),
      c('treino-rolagem.jpg', 'O que não precisa estar no topo', 'What does not need to be on top', 'Semana do ciclo, check-in, exercícios parados e histórico ficam mais abaixo, para não disputar atenção com o treino do dia.', 'Cycle week, check in, stalled exercises and history sit further down, so they don’t compete with today’s workout.'),
      c('treino-uso.jpg', 'Corrigir também é uma função', 'Editing is a feature too', 'O botão de editar ficou visível em cada treino do histórico, um pedido que só apareceu com o uso.', 'An edit button is visible on every past workout, a need that only showed up through use.'),
    ],
  },
  painel: {
    capitulos: [
      cap('O que é o Painel', 'What Painel is',
        ['É um app web só para mim, tipo um ClickUp simplificado. O quadro tem quatro colunas, A fazer, Fazendo, Em revisão e Concluído, com etiquetas e arrastar e soltar. Abaixo fica a área de lembretes.', 'It is a web app just for me, like a simplified ClickUp. The board has four columns, To do, Doing, In review and Done, with labels and drag and drop. Below it sits the reminders area.']),
      cap('A decisão que mais pesou', 'The decision that weighed most',
        ['A ideia inicial era ter um chat de IA dentro do app. Troquei por algo mais simples: o Claude Code cria as tarefas chamando a API do app com um token. O app não tem chat e o custo de API de IA é zero.', 'The initial idea was an AI chat inside the app. I swapped it for something simpler: Claude Code creates tasks by calling the app’s API with a token. The app has no chat and the AI API cost is zero.']),
      cap('Sóbrio e plano', 'Calm and flat',
        ['O visual é sóbrio, no estilo Notion, com superfícies planas e o dourado #EBBE38 como cor de destaque. As fontes são Cabinet Grotesk e Inter, e o vidro aparece só em detalhes pequenos.', 'The look is calm, in the style of Notion, with flat surfaces and gold #EBBE38 as the accent. The fonts are Cabinet Grotesk and Inter, and glass shows up only in small details.'],
        ['No celular, refinei dois pontos: as abas de filtro ficam sem barra de rolagem e um indicador discreto da agenda fica ao lado de Nova tarefa.', 'On mobile I refined two things: the filter tabs have no scrollbar and a discreet calendar indicator sits next to New task.']),
      cap('Construído em conversa', 'Built in conversation',
        ['Construí o Painel em conversa com o Claude Code, do zero até o deploy em produção. Eu decido o que o app faz e o que fica de fora, e reviso o que a IA entrega.', 'I built Painel in conversation with Claude Code, from scratch to production. I decide what the app does and what stays out, and I review what AI delivers.'],
        ['Por baixo, é Next.js (App Router), React, TypeScript e MySQL, hospedado na Hostinger em um subdomínio próprio. O repositório é privado, e cada push no GitHub faz o deploy automático.', 'Under the hood it is Next.js (App Router), React, TypeScript and MySQL, hosted on Hostinger on its own subdomain. The repository is private, and every push to GitHub deploys automatically.']),
    ],
    cenas: [
      c('painel-hero.jpg', 'O quadro e o celular juntos', 'The board and the phone together', 'A mesma lista no computador e no celular. Quatro colunas, etiquetas coloridas e, à direita de cada cartão, o prazo: atrasada, hoje, amanhã ou a data.', 'The same list on desktop and phone. Four columns, colored labels and, on the right of each card, the due date: overdue, today, tomorrow or the date.'),
      c('painel-lista.jpg', 'A mesma informação, mais densa', 'The same information, denser', 'Alterno entre Quadro e Lista. As abas filtram por Todas, Abertas, Atrasadas, Vencem hoje e Sem prazo, com a contagem de cada uma, e a busca tem o atalho Ctrl K.', 'I switch between Board and List. Tabs filter by All, Open, Overdue, Due today and No date, with a count on each, and search has a Ctrl K shortcut.'),
      c('painel-dialogo.jpg', 'Editar sem sair do quadro', 'Editing without leaving the board', 'A edição abre em um diálogo, com título, descrição, coluna, prazo e etiquetas.', 'Editing opens in a dialog, with title, description, column, due date and labels.'),
    ],
  },
  agroribeiro: {
    capitulos: [
      cap('O contexto', 'Context',
        ['Quem procura uma fazenda não compra por impulso. Antes de visitar, a pessoa quer saber se a documentação está em ordem, o que a terra produz e quanto vale.', 'Nobody buys a farm on impulse. Before visiting, the buyer wants to know whether the paperwork is in order, what the land produces and what it is worth.'],
        ['Por isso o projeto começou pela marca, um selo que remete a conferência e autenticidade, e o site levou a mesma ideia para a ordem do conteúdo.', 'So the project started with the brand, a seal that evokes verification and authenticity, and the website carried the same idea into the order of the content.']),
    ],
    cenas: [
      c('t:agroribeiro-s0', 'A promessa e a busca na mesma tela', 'Promise and search on one screen', 'A frase principal fala de avaliação antes da oferta. Logo abaixo, a busca por região, finalidade e valor, para quem já sabe o que quer.', 'The headline says land is assessed before it is offered. Right below, search by region, purpose and price for those who already know what they want.'),
      c('t:agroribeiro-s1', 'Catálogo que se compara', 'A catalog made to compare', 'Cada propriedade em um cartão com a mesma ordem de informação. O cliente publica novas fazendas pelo painel e o cartão se monta sozinho.', 'Each property in a card with the same order of information. The client publishes new farms from the panel and the card builds itself.'),
      c('t:agroribeiro-s2', 'Confiança em forma de lista', 'Trust as a checklist', 'Em vez de adjetivos, o site mostra o que é verificado em cada imóvel: documentação, georreferenciamento, ambiental, ônus, produção e valor.', 'Instead of adjectives, the site shows what gets checked on every property: records, georeferencing, environmental registry, liens, output and value.'),
      c('t:agroribeiro-s3', 'Uma pessoa por trás do selo', 'A person behind the seal', 'Depois dos critérios, quem faz a análise. A foto em campo sustenta o que o texto afirma.', 'After the criteria, who does the analysis. A photo in the field backs what the text says.'),
      c('t:agroribeiro-s4', 'O fim convida para a conversa', 'The close invites a conversation', 'Quem não achou no catálogo tem um caminho: dizer o que procura. Uma ação só, no verde da marca.', 'Those who did not find it in the catalog have a path: say what they are looking for. A single action, on the brand green.'),
    ],
  },
  ihs: {
    capitulos: [
      cap('O contexto', 'Context',
        ['Um escritório com atuação desde 2008 tem muito a dizer: história, presença em vários países, áreas, método, valores, equipe e artigos. O risco era virar um paredão de texto.', 'A firm working since 2008 has a lot to say: history, presence in several countries, practice areas, method, values, team and articles. The risk was a wall of text.'],
        ['A saída foi dar a cada assunto o formato que ajuda a ler: lista que abre, linha do tempo, colunas e abas. A informação completa está lá, e a página continua curta para quem só passa os olhos.', 'The answer was giving each subject the format that helps reading: expandable lists, a timeline, columns and tabs. All the information is there, and the page stays short for skimmers.']),
    ],
    cenas: [
      c('t:ihs-s0', 'Três áreas, ditas logo', 'Three practice areas, up front', 'O título nomeia patrimonial, sucessório e empresarial. Quem chega sabe em segundos se está no lugar certo, com um único botão de contato.', 'The headline names property, succession and business law. Visitors know within seconds whether they are in the right place, with a single contact button.'),
      c('t:ihs-s1', 'Presença internacional sem mapa enfeitado', 'International presence, no decorative map', 'Os países viram uma lista que abre. Ocupa pouco e permite detalhar cada um.', 'Countries become an expandable list. It takes little space and allows detail on each.'),
      c('t:ihs-s2', 'A história em linha do tempo', 'History as a timeline', 'Os marcos do escritório em sequência, com o título fixo ao lado para a pessoa não se perder.', 'The firm’s milestones in sequence, with the heading alongside so readers keep their place.'),
      c('t:ihs-s3', 'Áreas de atuação que abrem sob demanda', 'Practice areas on demand', 'A primeira aparece aberta, mostrando como funciona. As outras esperam o clique.', 'The first one is open, showing how it works. The others wait for a click.'),
      c('t:ihs-s4', 'O método em três colunas', 'The method in three columns', 'Profundidade técnica, atendimento e direcionamento, lado a lado, sobre o azul da marca para separar do restante.', 'Technical depth, service and strategy side by side, on the brand navy to set it apart.'),
      c('t:ihs-s7', 'Artigos que o escritório publica', 'Articles the firm publishes', 'O Radar Jurídico é alimentado pelo CMS, sem precisar de desenvolvedor.', 'The legal news section is fed from the CMS, with no developer needed.'),
      c('t:ihs-s8', 'Contato com endereço e canais', 'Contact with every channel', 'A chamada final repete o convite e junta os canais em um só lugar.', 'The closing call repeats the invitation and gathers all channels in one place.'),
    ],
  },
  drrafael: {
    capitulos: [
      cap('O contexto', 'Context',
        ['Quem pesquisa um cirurgião costuma chegar com medo. Muito desse medo vem de uma ideia antiga de cirurgia, com corte grande e recuperação longa.', 'People searching for a surgeon usually arrive afraid. Much of that fear comes from an old idea of surgery, with large incisions and long recovery.'],
        ['A página foi ordenada como uma boa consulta: primeiro ouvir o que incomoda, depois explicar o que mudou, mostrar como é o atendimento e só então tirar dúvidas.', 'The page is ordered like a good consultation: first hear what bothers you, then explain what has changed, show how care works and only then answer questions.']),
    ],
    cenas: [
      c('t:drrafael-s0', 'Nome da doença em linguagem comum', 'Conditions in plain language', 'Hérnia, vesícula, refluxo, bariátrica. O médico aparece na primeira tela e o botão verde leva ao WhatsApp.', 'Hernia, gallbladder, reflux, bariatric. The doctor is on the first screen and the green button leads to WhatsApp.'),
      c('t:drrafael-s1', 'A pessoa se reconhece', 'Visitors recognize themselves', 'Sintomas numerados, escritos como o paciente falaria, antes de qualquer termo técnico.', 'Numbered symptoms, written the way a patient would say them, before any technical term.'),
      c('t:drrafael-s2', 'O que mudou na cirurgia', 'What changed in surgery', 'A resposta ao medo: benefícios em lista curta, ao lado de uma foto calma.', 'The answer to fear: benefits in a short list, next to a calm photo.'),
      c('t:drrafael-s4', 'O atendimento passo a passo', 'Care, step by step', 'Números grandes mostram o que acontece em cada etapa. Saber o caminho reduz a ansiedade.', 'Large numbers show what happens at each stage. Knowing the path eases anxiety.'),
      c('t:drrafael-s6', 'Quem vai operar', 'Who will operate', 'A formação vem depois da explicação, quando a pessoa já quer saber em quem confiar.', 'Credentials come after the explanation, when the visitor wants to know whom to trust.'),
      c('t:drrafael-s7', 'Dúvidas antes de agendar', 'Questions before booking', 'Perguntas frequentes que abrem no clique, seguidas do convite para agendar.', 'Expandable frequent questions, followed by the invitation to book.'),
    ],
  },
  murilo: {
    capitulos: [
      cap('Meu papel', 'My role',
        ['A copy e o briefing chegaram prontos. O desenvolvimento foi todo com IA, comigo na direção: como a página ficaria, o que precisava de destaque e o que ajustar a cada rodada.', 'Copy and brief arrived ready. All development was AI assisted, with me directing: how the page should look, what needed emphasis and what to change in each round.']),
      cap('Sem construtor, direto no código', 'No page builder, straight code',
        ['A página é estática e foi publicada na hospedagem do cliente, sem passar pelo construtor do WordPress. O formulário é nativo da própria página, e os leads continuam chegando ao mesmo CRM.', 'The page is static and hosted on the client’s server, without the WordPress page builder. The form is native to the page, and leads keep arriving in the same CRM.']),
    ],
    cenas: [
      c('t:murilo-desk.png', 'A promessa antes de tudo', 'The promise first', 'Título, formato do curso, um botão e os números da formação na primeira tela.', 'Headline, course format, one button and the program figures on the first screen.'),
      c('t:murilo-s0', 'Cada profissional se encontra', 'Each professional finds themselves', 'Quatro cartões separam nutricionistas, médicos, outros profissionais e estudantes.', 'Four cards separate nutritionists, doctors, other professionals and students.'),
      c('t:murilo-s1', 'Uma ementa que dá para varrer', 'A syllabus you can scan', 'Os seis pilares como ícones e os módulos numerados em duas colunas.', 'The six pillars as icons and the numbered modules in two columns.'),
      c('t:murilo-s2', 'O livro como diferencial', 'The book as a differentiator', 'Um bloco só para ele, com o mockup sobre fundo claro para respirar depois da ementa.', 'A block of its own, with the mockup on a light background to breathe after the syllabus.'),
      c('t:murilo-s3', 'O que acontece no presencial', 'What happens in person', 'Fotos reais das turmas mostram o que o texto promete.', 'Real class photos show what the copy promises.'),
      c('t:murilo-s5', 'Depoimentos em vídeo', 'Video testimonials', 'Capas verticais, no formato em que o público já assiste vídeo no celular.', 'Vertical covers, the format the audience already watches on phones.'),
      c('t:murilo-s7', 'A escolha da turma', 'Choosing a class', 'Três cartões com datas e um botão cada. Quem já é aluno tem um caminho separado.', 'Three cards with dates and a button each. Former students get a separate path.'),
    ],
  },
};
