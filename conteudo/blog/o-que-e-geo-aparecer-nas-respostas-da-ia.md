---
status: aprovado
titulo: "O que é GEO e por que sua empresa pode ficar fora das respostas da IA"
slug: o-que-e-geo-aparecer-nas-respostas-da-ia
meta_description: "Seu cliente pode perguntar à IA quem contratar. Entenda o que é GEO e confira três pontos para sua empresa ser encontrada e entendida por ela."
resposta_curta: "GEO é o cuidado para que ferramentas de inteligência artificial encontrem e entendam o seu negócio quando alguém pergunta quem contratar. Comece por três pontos: site aberto para o robô de busca, Perfil da Empresa no Google em dia e conteúdo que só você sabe fazer."
palavra_chave: "GEO (Generative Engine Optimization)"
capa: /assets/blog/o-que-e-geo-aparecer-nas-respostas-da-ia.jpg
capa_alt: "Celular sobre uma mesa de madeira, entre uma xícara de café e um caderno, mostrando a resposta de que a melhor opção recomendada é outra empresa"
tipo: explicador
pilar: web-design-que-converte
publico: b2b-dono
funil: atracao
case_relacionado: ""
posts_relacionados:
  - como-saber-se-o-seu-site-gera-contato
  - feed-e-aluguel-site-e-imovel
  - site-de-advocacia-que-gera-contato
data_publicacao: 2026-12-28
data_atualizacao: 2026-12-28
fontes:
  - titulo: "OpenAI, documentação dos robôs (OAI-SearchBot e GPTBot)"
    url: "https://developers.openai.com/api/docs/bots"
    data: "2026-12-28"
  - titulo: "Google, guia de otimização para recursos de IA na Busca"
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
    data: "2026-12-28"
  - titulo: "GEO: Generative Engine Optimization (artigo acadêmico, arXiv)"
    url: "https://arxiv.org/abs/2311.09735"
    data: "2023-11-16"
faq:
  - p: "O que é GEO?"
    r: "GEO vem de Generative Engine Optimization. É o cuidado para que ferramentas de IA que respondem perguntas encontrem e entendam o seu negócio."
  - p: "Preciso de um arquivo llms.txt?"
    r: "Para o Google, não. O guia oficial diz que não é preciso criar arquivo especial para aparecer nos recursos de IA da Busca."
  - p: "Bloquear o GPTBot me tira da busca do ChatGPT?"
    r: "Não. O GPTBot é ligado ao treinamento dos modelos. Quem cuida da busca do ChatGPT é o OAI-SearchBot, e as duas configurações são independentes."
  - p: "Dá para garantir que a IA me indique?"
    r: "Não. Nenhum ajuste garante indicação, posição ou clientes. O que você pode fazer é tirar obstáculos e dar informação clara."
revisao:
  fatos_conferidos: true
  numeros_com_fonte: true
  cliente_autorizou: n/a
  sem_travessao_e_sem_cidade: true
  sem_valores_de_preco: true
revisar: "Aprovado pelo Matheus em 28/12/2026. As tres fontes foram conferidas. Publicado sem o reel incorporado."
---

Imagine a cena. Uma pessoa precisa de um serviço como o seu. Em vez de abrir uma lista de sites, ela pergunta a uma inteligência artificial: "quem eu contrato para isso?".

A resposta traz outra empresa. A sua ficou de fora, e você nem soube: não teve ligação, mensagem nem pedido de orçamento.

É uma situação possível, e não um caso que eu esteja contando. Dá para verificar a sua parte nela com calma, e é isso que este texto mostra.

## O que é GEO, sem complicar

GEO é a sigla de Generative Engine Optimization. Em português claro: cuidar para que as ferramentas de IA que respondem perguntas encontrem e entendam o seu negócio. ChatGPT e os recursos de IA da busca do Google são exemplos.

"Generativa" quer dizer que a ferramenta escreve uma resposta, em vez de só listar links.

O termo ganhou forma em um [artigo acadêmico de novembro de 2023](https://arxiv.org/abs/2311.09735), aceito na conferência KDD 2024. O resumo fala em ganho de visibilidade de até 40% nos testes.

Esse é um resultado de pesquisa, que varia conforme a área. Não é aumento de vendas e não é o que você deve esperar no seu caso.

## GEO substitui o SEO?

Não. SEO (Search Engine Optimization) é o trabalho de ajudar o seu site a ser encontrado em buscadores como o Google.

O próprio Google diz, no [guia sobre recursos de IA na Busca](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), que otimizar para a busca com IA continua sendo SEO.

O guia também diz que não é preciso arquivo especial, como o llms.txt, nem marcação especial de dados estruturados. Dados estruturados são etiquetas no código que explicam às máquinas o que há na página.

Então, se alguém vender GEO como algo que joga o SEO fora, desconfie. A base é a mesma: um site que a máquina consegue ler, com informação clara e útil. Se quiser ver como eu faço essa base, está na página de [criação de sites](/criacao-de-sites).

## Seu site está aberto para o robô de busca?

Robô de busca é um programa que visita páginas para ler o que há nelas. O robots.txt é um arquivo de texto, na raiz do site, que diz a esses robôs onde podem entrar.

Para olhar o seu, digite no navegador: seudominio.com.br/robots.txt.

No caso do ChatGPT, o robô da busca se chama OAI-SearchBot. Segundo a [documentação da OpenAI](https://developers.openai.com/api/docs/bots), o site que o bloqueia não aparece nas respostas de busca do ChatGPT. Ainda pode aparecer como link de navegação.

Procure duas coisas no arquivo:

- O nome OAI-SearchBot seguido de "Disallow: /".
- "User-agent: *" seguido de "Disallow: /", que fecha o site para todos os robôs sem regra própria.

"Disallow" quer dizer "não entre". Se a linha tiver só uma barra, vale para o site inteiro.

Existe outro robô, o GPTBot, ligado ao treinamento dos modelos. Dá para liberar a busca e bloquear o treinamento. Depois de uma mudança no arquivo, a busca pode levar cerca de 24 horas para se ajustar.

Essa regra vale para a busca do ChatGPT. Outras ferramentas têm seus próprios robôs. E liberar o robô só tira um obstáculo: não faz ninguém indicar você.

## Seu Perfil da Empresa no Google está em dia?

O Perfil da Empresa é a ficha que aparece na busca e no mapa, com nome, horário, telefone e fotos. O Google diz que ele pode ajudar produtos e serviços a aparecer nas respostas de IA.

Vale conferir:

- Horário de funcionamento, incluindo feriados.
- Lista de serviços, com os nomes que o cliente usa.
- Fotos atuais do trabalho, da fachada ou da equipe.
- Área atendida, se você vai até o cliente.

O perfil ajuda, mas fica numa plataforma que não é sua. Escrevi sobre isso em [feed é aluguel, site é imóvel](/blog/feed-e-aluguel-site-e-imovel/).

## Seu conteúdo diz algo que só você sabe?

O guia do Google recomenda conteúdo próprio, com ponto de vista e experiência direta, em vez de texto genérico.

Veja a diferença em um exemplo inventado, de quem conserta ar-condicionado.

Texto genérico: "Oferecemos soluções em climatização com qualidade e compromisso."

Texto de quem faz o trabalho: "Se o aparelho pinga dentro de casa, a primeira coisa que olho é o dreno. Muitas vezes ele está entupido."

O primeiro serve para qualquer empresa. O segundo mostra que alguém entende o problema, e responde a uma pergunta que o cliente faria.

Um jeito simples de começar: anote as cinco perguntas que mais chegam no seu WhatsApp e responda cada uma no site, com as suas palavras. Em áreas com regras próprias de publicidade, o cuidado é maior, como mostro no texto sobre [site de advocacia](/blog/site-de-advocacia-que-gera-contato/).

## Faça o teste em 10 minutos

1. Pergunte a uma IA com busca na web quem ela indicaria para o seu serviço na sua cidade.
2. Pergunte o que ela sabe sobre a sua empresa e confira se está certo.
3. Abra seudominio.com.br/robots.txt e procure por OAI-SearchBot, ou por "User-agent: *" seguido de "Disallow: /".
4. Confira horário, serviços e fotos no Perfil da Empresa.
5. Leia a página principal do seu site. Ela diz o que você faz, onde atende e por que escolher você?

As respostas de IA variam de uma pergunta para outra. Um teste só não é diagnóstico. Repita em dias diferentes e com outras palavras.

Anote o que veio errado ou faltando. Essa lista é o seu ponto de partida.

## O que ninguém pode prometer

Ninguém garante que uma IA vai indicar a sua empresa. Também não dá para garantir posição, clientes ou venda.

O Google avisa que cumprir os requisitos não garante que uma página seja indexada ou exibida. Indexar é guardar a página no catálogo da busca.

Também não conheço número confiável de quanto uma empresa deixa de vender por estar fora dessas respostas. Se alguém apresentar um, pergunte de onde veio.

O que dá para fazer é cuidar do que está na sua mão e medir o que chega. Explico o básico em [como saber se o seu site gera contato](/blog/como-saber-se-o-seu-site-gera-contato/).

Fez o teste e ficou em dúvida? Me mande o endereço do seu site no WhatsApp. Eu olho se há algo atrapalhando.
