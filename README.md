# Alanne Dias · Brand & Web Designer

Site de alannedias.com: Início, Sobre mim e Orçamento.

## Tema claro e escuro

O site abre no tema escuro original e oferece um botão fixo para alternar para a versão clara. O tema claro usa o cinza `#A3A3A3` da primeira seção da página inicial, com textos e cartões ajustados para contraste. A preferência é guardada no `localStorage` com a chave `alanne-theme` e compartilhada entre Início, Sobre e Orçamento. Caso o armazenamento esteja bloqueado, o botão continua funcionando durante a visita.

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
- `#resumo-orcamento` volta a usar `--quote-card-bg`: no modo escuro uma regra antiga de `aside` o deixava cinza-claro, com texto claro.
