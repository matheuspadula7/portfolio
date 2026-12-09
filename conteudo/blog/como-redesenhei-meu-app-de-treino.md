---
status: rascunho
titulo: "Como redesenhei meu app de treino para usar com uma mão"
slug: como-redesenhei-meu-app-de-treino
meta_description: "Criei um app de treino para uso próprio e refiz o visual a partir de uma crítica com números. Veja decisões de design, IA e segurança, e o que ficou pendente."
resposta_curta: "Para redesenhar um app de uso diário, comecei por uma crítica com números: contraste, tamanhos de fonte, raios e alvos de toque. O critério encerrou a discussão de gosto e guiou a reescrita do visual. Foi um projeto pessoal, uma ferramenta que construí para uso próprio, feita com Desenvolvimento com IA e revisada por mim."
palavra_chave: "design de app"
tipo: bastidor
pilar: automacao-e-ia
publico: b2b-dono
funil: bastidores
case_relacionado: treino
posts_relacionados:
  - meu-design-system-comecou-em-uma-pagina
  - meu-portfolio-e-um-produto-em-evolucao
data_publicacao: 2026-12-09
data_atualizacao: 2026-12-09
capa: /assets/blog/como-redesenhei-meu-app-de-treino.jpg
capa_alt: "Três telas do app Treino em celulares: início, treino em andamento e alimentação"
capa_original: true
fontes: []
faq:
  - p: "Como saber se a interface de um app está ruim?"
    r: "Meça. Contraste do texto, quantidade de tamanhos de fonte e de raios de borda, e altura dos botões dizem mais do que a impressão geral. Números dão um critério de pronto."
  - p: "A IA pode calcular as calorias de uma refeição?"
    r: "Pode sugerir alimentos e quantidades, mas a conta deve ficar com o código, a partir de uma tabela confiável. Modelos de linguagem erram aritmética com aparência de certeza."
  - p: "Vale criar um app só para uso próprio?"
    r: "Vale quando nenhuma ferramenta pronta cabe no seu contexto de uso. O custo é manter e revisar, então convém definir antes o que o app precisa fazer e o que fica de fora."
revisao:
  fatos_conferidos: false
  numeros_com_fonte: false
  cliente_autorizou: n/a
  sem_travessao_e_sem_cidade: false
  sem_valores_de_preco: false
revisar: 'Rascunho de 09/12/2026, a partir do material do app (repositório, HISTORICO.md, DESIGN.md). Conferi no repositório: 44 registros desde 26/10/2026, e os números da crítica (2,1 a 3,1:1, 18 tamanhos, 15 raios, 40 px), da revisão de segurança e do deploy. Por escolha sua, o endereço do app não aparece e a segurança está em termos gerais, sem limites nem nomes de arquivo. Os números de nutrição e a lógica da TACO vêm do README do app. Pendente: data de publicação e confirmar que as capturas, com dados fictícios e sem nome de usuário, podem ir ao ar.'
---

## Por que criei um app de treino para mim?

Porque os que testei pediam atenção demais para tarefas pequenas. Eu treino com o celular na mão. Entre uma série e outra, quero ver a carga do último treino, marcar a série feita e deixar o descanso correr. À noite, quero registrar o jantar em poucos toques.

Então criei o Treino, uma ferramenta que construí para uso próprio. Tem um único usuário, eu, e foi feito para a mão que não segura o celular estar suada. Esse contexto virou o critério de quase toda decisão. A primeira versão está no repositório desde 26 de outubro de 2026, e o app já soma 44 registros de alteração.

As capturas deste texto usam dados fictícios.

## O que o app faz?

No treino, mostra um exercício por vez, com a carga do último treino, uma sugestão de progressão e o cronômetro de descanso. Há ciclos de quatro semanas com semana mais leve, e as mudanças de ciclo só valem depois da minha aprovação. Na alimentação, registro por foto ou texto, plano alimentar, lista de compras e acompanhamento da meta do dia.

![Três telas do app Treino: início, treino em andamento e alimentação](/assets/images/treino-hero.jpg "Início, treino em andamento e alimentação. Dados fictícios.")

## Quais decisões de produto fizeram diferença?

Quatro, e todas são sobre a relação com a IA e com o erro:

- **A IA propõe, eu aprovo.** O plano alimentar e as mudanças de ciclo nunca são aplicados sozinhos. Foi a regra mais barata de implementar e a que mais evitou surpresa.
- **Os números vêm da tabela, não do modelo.** Os macros das refeições são calculados no servidor a partir da tabela TACO. A IA só sugere nomes de alimentos e gramas. Modelos de linguagem erram aritmética com confiança, e eu não queria um app que errasse caloria com cara de precisão.
- **A tela admite o que não sabe.** A estimativa de calorias por foto pode errar 20% ou mais, e a interface diz isso.
- **Funciona com sinal ruim.** As séries ficam guardadas no celular e seguem quando a conexão volta. Perder o sinal no meio do treino não pode custar uma série.

## O que a crítica de design encontrou?

O primeiro visual era laranja com degradê. Bonito em captura, ruim no uso. Em 3 de dezembro de 2026, fiz uma crítica do próprio app, rodando em 375 pixels de largura, e a lista foi objetiva:

- o texto branco sobre o card laranja tinha contraste de 2,1 a 3,1 para 1, e o mínimo para texto normal é 4,5 para 1;
- a mesma cor marcava ação principal, aba ativa, dia feito e barras, então nada se destacava;
- eram 18 tamanhos de fonte e 15 raios de borda;
- os botões pequenos tinham 40 pixels de altura;
- não havia estilo de foco para teclado.

Reescrevi o CSS em torno de tokens: 6 tamanhos de fonte, 3 raios, alvo de toque de 48 pixels e foco visível. A regra que mais mudou a cara do app foi simples: uma ação principal por tela, e só ela leva a cor de destaque. Registrei tudo em um documento de design, no mesmo espírito do [design system que criei para o meu site](/blog/meu-design-system-comecou-em-uma-pagina/).

![Tela inicial do Treino em três versões: a original em laranja, a rodada em grafite e o resultado final em verde-limão](/assets/blog/treino-antes-depois.jpg "A tela inicial na versão original, na rodada em grafite e no resultado final.")

## Como foi o redesenho?

Em três rodadas, e as duas primeiras não bastaram. A primeira, em grafite sem brilho, corrigiu contraste e hierarquia, mas ficou burocrática. A segunda trouxe fundo quase preto, uma barra de abas flutuante e um medidor em arco para a meta do dia, e foi aí que o app ganhou personalidade.

Na terceira, troquei o laranja pelo verde-limão. O texto sobre ele é sempre escuro, com contraste confortável. Como a cor vem de uma única variável, a troca foi de um valor. Os ícones do app instalado, que são imagens, precisaram ser refeitos.

![Tela de série em andamento, antes em laranja e depois em verde-limão](/assets/blog/treino-antes-uso.jpg "A tela de treino em andamento antes e depois do redesenho.")

## O que a IA fez e o que eu decidi?

A IA escreveu e revisou código comigo, no que chamo de Desenvolvimento com IA. Eu decidi o produto, o que entra e o que fica de fora, e como o app se comporta quando erra. A revisão ficou comigo: cada mudança passa por testes automáticos, e o que depende do banco ou da IA eu só confirmo no servidor real.

Esse é o desenho que repito: a IA lê um print, sugere um alimento e redige um comentário. O código garante a conta, a regra e a aprovação.

## E a segurança?

Fiz uma revisão do código e testei requisições sem login. Corrigi o que apareceu: limite de tentativas no login, proteção contra requisições forjadas, cabeçalhos de segurança, mensagens de erro genéricas e recuperação de senha por link de uso único. A chave da IA fica só no servidor. Não apareceram falhas de injeção de SQL, XSS nem dependências vulneráveis, mas a revisão não incluiu teste de carga nem de força de senha.

## O que deu certo e o que ficou pendente?

O que deu certo: o critério numérico acabou com a discussão de gosto, e tokens com um documento de design deram um vocabulário comum. Deixar a tabela fazer as contas tirou da IA a parte em que ela é pior. E publicar passou a levar menos de 1 minuto, com testes antes.

O que ficou pendente: não há banco de dados local, então cada publicação pede mais conferência no servidor real do que eu gostaria. Os testes não cobrem ainda a meta calórica nem as regras da tabela. E há um plano escrito, ainda não implementado, para suportar uma segunda pessoa.

![Tela de treino em andamento e histórico de treinos do Treino](/assets/blog/treino-uso.jpg "Treino em andamento e histórico, com o botão de editar visível em cada treino.")

## O que eu faria

1. Mediria a interface antes de reclamar dela: contraste, tamanhos, raios e alvos de toque.
2. Escolheria uma ação principal por tela.
3. Deixaria a IA sugerir e o código calcular, sempre que houver número em jogo.
4. Diria na tela o que é estimativa.
5. Colocaria as decisões em um documento enquanto elas acontecem.

Se quiser ver o resultado como página de portfólio, ele está no [case do Treino](/treino).

## Quando isso não se aplica

Se uma ferramenta pronta já cabe no seu uso, criar um app próprio custa mais do que vale. O Treino só fez sentido porque o contexto de uso, com uma mão e com pressa, não era atendido. E um app com dados pessoais pede cuidado extra: o que é seu e funciona hoje ainda precisa de revisão antes de abrir para outras pessoas.
