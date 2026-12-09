# Redes: design system próprio (B19)

## LinkedIn: artigo

Capa do artigo (16:9, 1280x720): `img/meu-design-system-comecou-em-uma-pagina-artigo-linkedin-capa.jpg`

Imagens para subir no corpo, nesta ordem (todas em `assets/blog/`): `ds-home.jpg`, `ds-tipografia.jpg`, `ds-cores.jpg`, `ds-formas.jpg`, `ds-projeto.jpg`, `ds-vidro.jpg`. No LinkedIn, cada imagem entra no ponto marcado com [IMAGEM].

---

**Título:** Criei um design system para mim. Ele começou com uma página sobre uma troca de fonte.

**Subtítulo:** Como saí de um documento de poucas linhas para um sistema completo, o que ele registra hoje e por que isso importa para quem trabalha com IA.

---

Eu publico no site, no blog e nas redes. E, a cada peça nova, as mesmas perguntas voltavam: qual fonte, qual peso, onde entra a cor de destaque, como quebrar o título.

Decidir de novo cansa. Com o Desenvolvimento com IA, cansa ainda mais, porque a IA produz rápido, mas parte do que recebe. Sem regra escrita, ela completa as lacunas com o que é mais comum, e o mais comum raramente é a sua marca.

Foi assim que nasceu o meu design system. Não foi um projeto planejado. Foi um documento que cresceu porque eu precisava dele.

## Tudo começou com uma troca de fonte

Em novembro de 2026, troquei a fonte da marca de Bricolage Grotesque para Cabinet Grotesk. A anterior tinha virado figurinha repetida em material gerado com IA, e eu não queria que o meu estúdio parecesse mais um.

Trocar uma fonte parece pouca coisa. Na prática, obriga a responder o que estava só na cabeça: que pesos existem, o que fazer onde o peso antigo não existe na fonte nova, qual é a fonte reserva. Anotei as respostas em um documento curto, guardado junto do código do site.

No começo de dezembro, o site ganhou uma nova página inicial e um novo acabamento, o vidro líquido. Eram decisões demais para ficar sem registro, e o documento cresceu.

[IMAGEM: ds-home.jpg]

## O que está escrito nele hoje

O documento cobre oito assuntos:

- **Essência:** tema escuro quente, tipografia grande e leve, um único acento dourado.
- **Cores:** cada cor com valor exato e função. Não existe segunda cor de destaque.
- **Tipografia:** Cabinet Grotesk nos títulos, Inter no corpo, JetBrains Mono em rótulos e dados.
- **Espaço e formas:** base de 4 pixels e um canto definido para cada tipo de peça.
- **Vidro líquido:** só no que flutua ou se clica, nunca em texto corrido.
- **Movimento:** o que sobe, quanto sobe, e o desligamento para quem prefere menos animação.
- **Componentes:** menu, topo, lista de serviços, páginas de projeto, currículo e blog.
- **Texto e voz:** primeira pessoa, frases curtas, sem travessão.

Há ainda um mapa que diz em qual arquivo cada coisa mora, e uma seção para peças fora do site, como os carrosséis.

[IMAGEM: ds-tipografia.jpg]

[IMAGEM: ds-cores.jpg]

[IMAGEM: ds-formas.jpg]

[IMAGEM: ds-projeto.jpg]

## A parte mais útil: o que não fazer

Se eu tivesse que guardar uma só seção, seria esta. É nela que as peças costumam escorregar. O meu documento proíbe vidro dentro de vidro, excesso de selos e numeração, emoji como decoração e degradê azul e roxo.

Essa lista protege o resultado de uma tentação comum: acrescentar mais um efeito só porque ele é possível. E vale ainda mais para quem pede ajuda a uma IA, porque dizer o que evitar é tão útil quanto dizer o que usar.

Os motivos também ficam escritos. Cartões repetidos usam um vidro sem desfoque porque muitos desfoques pesam na rolagem. Com a razão anotada, fica mais fácil perceber quando uma sugestão cumpre a regra na letra, mas contraria a intenção.

[IMAGEM: ds-vidro.jpg]

## Quando duas fontes discordam, quem manda?

O código do site. Está escrito no próprio documento: se algo divergir de outra fonte, vale o que está no código.

Isso importa porque cópias envelhecem. Eu mantenho uma versão do design system em uma ferramenta de IA, e ela ainda tem trechos antigos. O documento diz quais são e que não valem mais. Sem essa regra de desempate, qualquer pessoa, ou qualquer ferramenta, escolheria a cópia que encontrasse primeiro.

## O que muda no trabalho com IA

Antes, eu descrevia a marca a cada pedido. Agora aponto para o documento e peço que siga. Ele foi escrito para se explicar sozinho, inclusive em uma conversa nova ou em outro projeto.

Revisar continua sendo parte do meu trabalho, e uma regra escrita não garante que foi seguida. O que muda é a conversa. Ela deixa de ser "não gostei" e passa a ser "o destaque está na cor errada" ou "esse peso não existe". A segunda é mais rápida de resolver e não depende de gosto.

## O que ainda falta

É uma primeira versão, e eu prefiro dizer isso a fingir que está fechado:

- **Um só lugar para os valores.** Contei no dia 1º de dezembro: 24 das 28 páginas principais do site ainda declaram as próprias variáveis de estilo. Documentar uma cor não faz o código usá-la de um lugar só.
- **Cópias em dia.** Cada versão fora do código precisa ser atualizada ou marcada como antiga.
- **Peças antigas.** O que foi publicado com a fonte anterior fica como está e muda quando precisar.
- **Uso contínuo.** Cada dúvida que aparecer duas vezes deve virar uma linha no documento.

Nada disso impede o site de funcionar. É o mesmo raciocínio de tratar o portfólio como um produto em evolução.

## O que isso muda para quem tem um negócio

A lógica é a mesma, em escala menor. Se o seu site, o orçamento em PDF e o post da semana parecem de três empresas diferentes, o problema costuma ser falta de regra escrita, mais do que falta de capricho. E quanto mais gente ou ferramenta produz por você, mais isso aparece.

Quem contrata ajuda externa também ganha. Um documento curto responde antes as perguntas que virariam retrabalho.

## Como eu começaria o seu

1. Uma página, com fontes, cores e códigos exatos.
2. O motivo das escolhas que podem gerar dúvida.
3. O que não pode acontecer.
4. Onde a regra já vale e onde ainda não vale.
5. Qual fonte vence quando duas discordarem.
6. Um lugar onde as pessoas e as ferramentas que produzem consigam consultar.

Se a sua marca ainda muda toda semana, vale decidir só o básico e experimentar. E se você publica muito pouco, uma folha com cores, fontes e logotipo já resolve, sem precisar chamar de sistema.

## Para ver com mais detalhe

Escrevi a versão do blog, com mais imagens e o passo a passo:
https://matheuspadula.com.br/blog/meu-design-system-comecou-em-uma-pagina/?utm_source=linkedin&utm_medium=social&utm_campaign=blog_meu-design-system-comecou-em-uma-pagina

E você: as regras da sua marca estão escritas, ou só na cabeça de alguém?

---

## LinkedIn: post de divulgação do artigo

Publiquei um artigo sobre o design system que criei para mim.

Ele começou com uma página sobre uma troca de fonte e hoje registra cores com função, fontes, cantos, vidro líquido, movimento e regras de texto. O que mais ajudou foi a lista do que não fazer.

Se você trabalha com IA, ter a marca escrita em um lugar só muda a revisão: sai o "não gostei" e entra o "esse peso não existe".

Artigo completo aqui no LinkedIn. Me conta nos comentários: as regras da sua marca estão escritas?
