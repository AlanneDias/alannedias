# Alanne Dias · Brand & Web Designer

Site de alannedias.com: Início, Sobre mim e Orçamento.

## Tema

O site tem só o tema claro. Não há botão para alternar, e o sistema escuro do aparelho do visitante não muda nada.

- Toda página traz `<html data-theme="light">` e a meta `theme-color` clara (`#ECECEC`), então funciona também sem JavaScript.
- Os scripts do `<head>` gravam `alanne-theme=light` e ignoram qualquer `dark` que já esteja guardado no navegador.
- Antes, as páginas de casamentos, catálogos e criação de sites (nos 4 idiomas), os posts do blog e as páginas de identidade visual, monogramas e tatuagem só ficavam claras dentro de `@media (prefers-color-scheme: light)`. Quem usava o aparelho no escuro via essas páginas pretas. Essa condição saiu e as cores claras valem sempre. A página 404 também ficou clara.
- Sobram nas páginas regras CSS do tema escuro (`html[data-theme="dark"] …`). Nada as ativa. Dá para apagá-las com calma, página por página.

## Cores por função e hierarquia dos botões

`assets/studio-tokens.css` dá nome de função às cores que o site já usa (nenhuma cor nova) e define os três níveis de botão. Está ligado em todas as páginas, menos na página inicial, que segue o `studio-home.css`.

| Nível | Aparência | Quando usar |
|---|---|---|
| Primário | turquesa cheio (`--color-accent`) | A ação principal da tela: pedir, reservar, enviar. Uma por tela. |
| Secundário | cinza cheio | Alternativas e caminhos de leitura: orçar um serviço, ler artigo, conhecer o serviço. |
| Terciário | sem fundo, texto sublinhado | Apoio: copiar resumo, enviar por e-mail, WhatsApp direto. |

- Hoje `.cta`, `.studio-cta` e `#zap` são primários; `.lk`, `.journal-read` e `.portfolio-behance-all` são secundários; `.btn.ghost`, `.btn.line` e `.studio-cta-secondary` são terciários.
- Para marcar à mão, use `data-btn="primary|secondary|tertiary"` (exemplo: "Conhecer o serviço" nos posts do blog, e os quatro botões da 404).
- As regras ficam em `@layer studio-buttons` com `!important`, para vencer as regras antigas sem disputa de especificidade.
- Botões lado a lado têm a mesma largura: no resumo do orçamento, "Enviar por e-mail" e "Copiar resumo" dividem a linha em duas colunas iguais.
- Raios concêntricos: onde um cartão guarda outro elemento arredondado, o raio de fora é o de dentro mais o espaço entre eles (`--r-inner` + `--gap`).

## Botão flutuante do WhatsApp

`assets/studio-whatsapp.js` cria, em todas as páginas, um botão redondo no canto inferior direito que abre a conversa com a Alanne. É o único uso do verde oficial do WhatsApp (`#25D366`) no site; o resto segue a paleta da marca.

- O rótulo e a mensagem inicial seguem o idioma da página (pt-BR, pt-PT, en, es).
- Cada clique conta como `whatsapp_click` no GA4: pelo `studio-analytics.js` nas páginas que o carregam e, nas demais, pelo próprio botão (com `placement: "floating"`). Nunca os dois.
- Para tirar de uma página, remova a linha `<script src="/assets/studio-whatsapp.js…">` dela.
- No Ano Novo, Marca Nova, o botão sobe quando a barra "Reservar pelo WhatsApp" aparece no celular, para não cobrir a barra.

## Leitura e acessibilidade

`assets/studio-ajustes.css` é a primeira folha de todas as páginas. Aumenta letras pequenas, reforça o peso do texto, garante 44 px de toque nas perguntas frequentes e tira os traços delas. Não cria cor nova. Precisa continuar sendo a primeira: com `!important`, a camada declarada primeiro vence as outras.

Prazo da identidade visual de casamento: 20 dias úteis, na página de casamentos e no orçamento (`diasUteisPrazoNormal`, nos 4 idiomas).

## Faixa de fotos e depoimentos

`assets/studio-faixa.css` e `assets/studio-faixa.js` fazem a faixa que atravessa a tela e os depoimentos em `/simbolo-para-tatuagem/` e `/monograma-casamento/`. A faixa anda sozinha, para com o mouse, o toque ou o botão, e fica parada para quem pede menos animação. Os depoimentos são trechos de avaliações reais do Google (dez/2026: nota 5,0, 30 avaliações). Ao mudar, copie o texto da avaliação e atualize o número.

## Símbolo para tatuagem em inglês

`/en/custom-tattoo-symbol/` cobra em dólar: o valor e o link ficam em `data-paypal="21|link"`, no formulário. O expresso de 24 horas fica em `data-paypal-expresso="31.50|link"` (31.50 é o total: US$ 21 + 50%). Se mudar, altere também o preço no link do PayPal. `/en/simbolo-para-tatuagem/` só redireciona para lá. Não mostre preço em real nessa página. O link é do PayPal (Links de pagamento, "Custom Tattoo Symbol"). Sem link, o pedido vai para o WhatsApp e a planilha recebe "FALTA ENVIAR A COBRANÇA DO PAYPAL". O preço também aparece no topo da página e na descrição.

## Ano Novo, Marca Nova

`/ano-novo-marca-nova/` tem o CSS num único bloco `<style>`. Todas as seções começam na mesma margem (`--edge`).

- **Troca de peças:** funciona como no orçamento de casamento. São três incluídas (`INCLUI`) e R$ 75 por peça extra (`EXTRA`), no script da página. Se o valor mudar, altere também o texto do FAQ (na página e no JSON-LD). Cada opção em `.opcoes` tem o mesmo `value` do `data-id` da simulação em `.pecas`.
- **Simulação das peças:** o nome digitado aparece nas peças escolhidas (`[data-nome]`). O nome também entra na mensagem dos botões de WhatsApp da página. Ele não é enviado ao Analytics.
- **Projetos em várias áreas:** foto à esquerda e lista à direita. A ordem das fotos em `.areas-fotos` é a mesma das áreas em `.areas-nomes`; ao incluir um projeto, acrescente nos dois. Não use nome de cliente: só a área.

## Monograma de casamento em inglês

`/en/wedding-monogram/` segue a mesma lógica: US$ 21 e expresso a US$ 31,50, com links próprios do PayPal ("Custom Wedding Monogram"). O atributo `data-data` no formulário pergunta a data do casamento. Não mostre preço em real nessa página. Nas páginas em inglês, o monograma custa US$ 21; na Início e no orçamento o valor é `119.48`, que o conversor mostra como US$ 21,00.

## Página de links da bio

`/links/` recebe o clique da bio do TikTok e do Instagram: quatro botões e o ícone do WhatsApp no canto, sem menu. Use os endereços `https://alannedias.com/links/?utm_source=tiktok&utm_medium=bio` e `?utm_source=instagram&utm_medium=bio`: a origem segue até a planilha de pedidos. A mensagem do WhatsApp diz "Vim do TikTok"; com `utm_source=instagram`, diz "Vim do Instagram". Os preços estão escritos na página; ao mudar um preço, altere aqui também. As fotos `img/links-*.webp` são recortes leves.

## Páginas de serviço e início

- Páginas de serviço usam `<main class="srv">`: foto, preço e botão no topo, projetos, blocos com título à esquerda e texto à direita. O estilo fica no fim de `assets/studio-ajustes.css`; as fotos quadradas, em `img/projetos/`. Legenda em duas linhas (`<b>` competência, `<small>` segmento), sem nome de cliente. Sem subtítulos: só entra texto que informa.
- A capa da Início (foto, "Brand & Web Designer", menu) não deve ser alterada. A seção "Projetos" (`.home-pj`) vem depois de Serviços. Ordem dos serviços: empresas (branding), sites e catálogos (design digital), casamentos e, por último, monogramas, que são porta de entrada.
- `/monogramas-para-tatuagem/` e `/en/monogramas-para-tatuagem/` só redirecionam para `/simbolo-para-tatuagem/` e `/en/custom-tattoo-symbol/`, que aparecem no Google.

## Padrão entre as páginas

- Todas as páginas usam fundo `#ECECEC`, logo "ALANNE DIAS" em Josefin 17 px, conteúdo de até 1200 px, títulos finos e botão principal `#85CED1`.
- Páginas de compra e campanha (símbolo, monograma de casamento, Ano Novo) usam `<body class="padrao">` e `<header class="topo-padrao">`: logo, idioma e botão que leva ao formulário. Sem a barra Início/Sobre/Blog, para não tirar a pessoa da compra. Estilo em `assets/studio-ajustes.css`.
- Rodapé único em todas as páginas: serviços, studio, redes sociais, bandeiras de pagamento e aviso de medição. Estilo em `assets/studio-rodape.css`; ao mudar o HTML, mude em todas as páginas.
- Valores: site a partir de R$ 800; hospedagem do site institucional R$ 60/mês ou R$ 720/ano; identidade visual e monograma de casamento com até 3 rodadas de ajustes.

## Projetos, sites e campanha

- Os cards de "Projetos" (Início e Identidade visual) abrem o projeto certo em `/post/exemplos-de-identidade-visual/#...` (também em `/en/` e `/es/`). Projeto novo: criar o `<h3 id>` com texto e foto nos três artigos e apontar o card para ele.
- `criacao-de-sites` mostra sites no ar (`.srv-sites`, fotos `img/projetos/site-*.webp`). Conferir de tempos em tempos se os links ainda abrem.
- Prazos: site 15 a 30 dias úteis, sem opção de urgência no orçamento; identidade para empresas 10; casamento 20.
- Campanha Ano Novo: a chamada da Início some e a página avisa o encerramento sozinha em 31/12/2026 (data no código das duas páginas).

## Segurança e publicação

O projeto é estático e não possui login, tokens de acesso nem backend de autenticação. O orçamento é calculado no navegador e enviado como mensagem pré-preenchida ao WhatsApp, portanto os valores devem ser confirmados antes de qualquer cobrança. Não adicione senhas, credenciais, tokens de API ou informações privadas aos arquivos publicados. Proteja a conta GitHub com autenticação em dois fatores e mantenha HTTPS ativado na hospedagem.

## Estilos da página inicial

A primeira seção da Início (capa cinza com retrato) mantém o CSS original dentro de cada `index.html`. Todo o resto da Início — Serviços, clientes pelo mundo, fechamento "Me conta." e rodapé — é estilizado por `assets/studio-home.css`, carregado em `/`, `/en/`, `/es/` e `/pt-pt/`.

O arquivo usa `@layer` com `!important` de propósito: os estilos antigos acumulam muitas regras `!important`, e declarações importantes dentro de uma camada vencem as de fora dela sem disputa de especificidade. Ele não introduz cores: usa só as variáveis do tema (`--fg`, `--soft`, `--muted`, `--line`, `--pink`) e valores que já existem na paleta. Para mudar o layout abaixo da capa, edite esse arquivo em vez dos blocos `<style>` antigos.

## Portfólio de monogramas

A página `/monogramas/portfolio/` ("Entre curvas e retas") existe só em português do Brasil. Ela usa `data-studio-page="portfolio"`, o estilo `assets/studio-portfolio.css` (também em `@layer` com `!important`, escopado a esse valor) e as fotos de `img/monogramas-portfolio/`: `mNN-720.webp` / `mNN-1000.webp` para a página, `mNN.webp` para a ampliação e `d1`–`d4.webp` para os recortes de detalhe.

- **Nova imagem na galeria:** copie o par de arquivos para a pasta, acrescente um `<a data-lightbox style="--ar:…">` em uma `.pf-row` (`--ar` é largura ÷ altura: `.5625` para retrato 9:16, `1` para quadrado). Cada linha mantém a mesma altura sozinha. Preencha o `alt` descrevendo o desenho.
- **Legendas:** o site esconde todo `main figure > figcaption` (`studio-layout.css`), por isso as legendas da seção "O traço de perto" são parágrafos `.pf-detail__cap`.
- **Botão:** segue o padrão cinza do site (`studio-rules.css`); o cinza `#A3A3A3` do fechamento é o da primeira seção da home.
- **Ampliação:** `<dialog>` nativo, com setas ← → e Esc. Sem JavaScript, cada imagem abre o arquivo grande normalmente.

## Escolhas do orçamento

`assets/studio-quote.css` (carregado nas quatro páginas `orcamento/`) transforma cada escolha do primeiro passo e dos extras em um cartão clicável: fundo, borda, cursor de mão, destaque ao passar o mouse e ✓ quando marcado. Usa só `--quote-card-bg`, o teal `#85CED1` e o preto `#0A0A0A`, os mesmos dos cartões de hospedagem e de peças.

- O arquivo declara `@layer studio-quote, quote-approved, quote-stage-state;` na primeira linha. A ordem importa: com `!important`, a camada declarada primeiro vence, e é isso que faz estas regras ganharem das antigas, que ficam inline em cada página.
- A linha "Escolha uma opção para montar seu orçamento." vem de `renderSteps()` em cada `orcamento/index.html` (en: "Choose an option to build your quote.", es: "Elige una opción para preparar tu presupuesto.", pt-PT: "Escolha uma opção para preparar o seu orçamento."). Ao mudar o texto, altere nas quatro páginas.
- Os cartões de hospedagem e de peças (`.quote-hosting-cards`, `.quote-piece-groups`) não usam `.opts`, por isso não são afetados.
- Página mais simples: uma fonte só (Jost, pesos 300 e 400, sem negrito), sem subtítulos visíveis e sem caixa-alta fora das abas. A fonte vem de `--quote-font`, redefinida em `studio-quote.css`.
- "Como funciona" virou uma lista numerada sempre aberta (antes eram quadrados fechados atrás de um "+"). O 1º passo (escolher) fica escondido, e o passo "O que você recebe" só aparece quando há uma escolha. O título do passo usa a classe `quote-stage-title`, não `pt`: a regra `studio-navigation-case` (em `studio-rules.css`) põe `.pt` em caixa-alta e vem antes desta folha na ordem das camadas, então não dá para vencê-la daqui.
- As perguntas frequentes ficam num único item fechado (`details.quote-faq-all`). O script antigo que fazia o acordeão dos passos foi removido.
- `#resumo-orcamento` usa `--quote-card-bg` (`#f7f7f7`), em vez do fundo cinza-claro que uma regra antiga de `aside` impunha.
