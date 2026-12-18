// "No celular": [arquivo em telas/, legenda pt, legenda en]
const f = (img, pt, en) => [img, pt, en];
module.exports = {
  treino: {
    baixa: true,
    texto: ['O Treino nasceu para o celular e é usado entre uma série e outra. São quatro abas, cada uma com um objetivo: saber o que treinar, registrar a série, acompanhar a alimentação e revisar o histórico.', 'Treino was born on the phone and is used between sets. Four tabs, one job each: know what to train, log the set, track food and review history.'],
    telas: [f('treino-m1.png', 'Início', 'Home'), f('treino-m2.png', 'Série em andamento', 'Set in progress'), f('treino-m3.png', 'Alimentação', 'Nutrition'), f('treino-m4.png', 'Histórico', 'History')],
  },
  agroribeiro: {
    texto: ['No celular a ordem é a mesma do computador, em uma coluna: primeiro a promessa e a busca, depois as fazendas, os critérios e a pessoa por trás da análise. Os cartões do catálogo ocupam a largura toda, para a foto e os números continuarem legíveis.', 'On phones the order matches desktop, in one column: promise and search first, then the farms, the criteria and the person behind the analysis. Catalog cards take the full width so photos and figures stay readable.'],
    telas: [f('agroribeiro-m0.jpg', 'Promessa e busca', 'Promise and search'), f('agroribeiro-m2.jpg', 'Catálogo', 'Catalog'), f('agroribeiro-m3.jpg', 'O que é verificado', 'What gets checked'), f('agroribeiro-m4.jpg', 'Quem analisa', 'Who does the analysis'), f('agroribeiro-m5.jpg', 'Convite à conversa', 'Invitation to talk')],
  },
  ihs: {
    texto: ['É onde o excesso de texto mais pesa. As listas que abrem e a linha do tempo seguram o tamanho da página, o menu fica recolhido e o botão de WhatsApp acompanha a rolagem.', 'This is where dense text hurts most. Expandable lists and the timeline keep the page short, the menu stays collapsed and the WhatsApp button follows the scroll.'],
    telas: [f('ihs-m0.jpg', 'Primeira tela', 'First screen'), f('ihs-m2.jpg', 'Linha do tempo', 'Timeline'), f('ihs-m3.jpg', 'Áreas de atuação', 'Practice areas'), f('ihs-m4.jpg', 'Método', 'Method'), f('ihs-m7.jpg', 'Artigos', 'Articles'), f('ihs-m8.jpg', 'Contato', 'Contact')],
  },
  murilo: {
    texto: ['A página foi pensada para rolar no celular sem cansar: foto e título na primeira tela, blocos curtos, cartões empilhados e um botão de inscrição sempre por perto.', 'The page is built to scroll on phones without fatigue: photo and headline first, short blocks, stacked cards and an enrollment button always close.'],
    telas: [f('murilo-mob.png', 'Primeira tela', 'First screen'), f('murilo-m1.jpg', 'Ementa', 'Syllabus'), f('murilo-m2.jpg', 'O livro', 'The book'), f('murilo-m5.jpg', 'Depoimentos', 'Testimonials'), f('murilo-m7.jpg', 'Turmas', 'Classes')],
  },
  drrafael: {
    texto: ['Quem sente dor pesquisa pelo celular. Os sintomas viram blocos numerados e fáceis de reconhecer, o passo a passo desce em sequência e o agendamento fica a um toque, pelo WhatsApp.', 'People in pain search on their phones. Symptoms become numbered blocks that are easy to recognize, the steps flow in sequence and booking is one tap away on WhatsApp.'],
    telas: [f('drrafael-m0.jpg', 'Primeira tela', 'First screen'), f('drrafael-m1.jpg', 'Sintomas', 'Symptoms'), f('drrafael-m2.jpg', 'O que mudou', 'What changed'), f('drrafael-m4.jpg', 'Passo a passo', 'Step by step'), f('drrafael-m6.jpg', 'O médico', 'The doctor'), f('drrafael-m7.jpg', 'Dúvidas', 'Questions')],
  },
};
