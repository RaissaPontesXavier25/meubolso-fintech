# MeuBolso | Tela de Visão Geral

Projeto Fintech da FIAP (Análise e Desenvolvimento de Sistemas).
**Aluna:** Raissa Pontes Xavier · **RM:** 574636 · **Turma:** 1TDSOU

O **MeuBolso** é um app de controle de finanças pessoais. Esta tela é a **Visão geral** (dashboard), recriada a partir do protótipo desenhado na Fase 2, usando **HTML, CSS e Tailwind CSS**.

![Tela no desktop](docs/preview-desktop.png)

## O que a tela mostra

- Saldo disponível em destaque, com receitas, despesas e taxa de economia do mês
- Gráfico de barras de receitas x despesas dos últimos 6 meses
- Gráfico de rosca com os gastos por categoria
- Lista das últimas transações
- Alertas de orçamento, fatura e meta

## Como abrir

Basta abrir o arquivo **`index.html`** no navegador (dois cliques).
Não precisa instalar nada nem estar conectado à internet: o CSS, a fonte e as imagens estão todos dentro do projeto.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica da página (`header`, `nav`, `main`, `section`, `article`) |
| Tailwind CSS 3 | Layout e estilização com classes utilitárias, direto no HTML |
| CSS | Arquivo `css/style.css`, separado do HTML, gerado pelo Tailwind |

Não foi usado JavaScript.

## Estrutura de pastas

```
meubolso-fintech/
├── index.html               # a tela (HTML)
├── css/
│   └── style.css            # CSS final gerado pelo Tailwind (é o que o HTML usa)
├── src/
│   └── input.css            # arquivo fonte do Tailwind (diretivas e componentes)
├── assets/
│   ├── img/                 # logo e ilustração (SVG)
│   └── fonts/               # fonte Inter (local)
├── docs/                    # prints da tela para este README
├── tailwind.config.js       # identidade visual: cores, fonte e sombras
└── package.json             # scripts para gerar o CSS
```

## Identidade visual

- **Cor principal:** verde MeuBolso `#0E6B57`
- **Receitas** sempre em verde e **despesas** sempre em vermelho
- Cada categoria tem uma cor fixa (Moradia azul, Alimentação laranja, Transporte roxo, Lazer rosa)
- **Fonte:** Inter
- Cartões brancos com borda clara e cantos arredondados de 16 px

As cores e a fonte ficam centralizadas no `tailwind.config.js`, e os componentes repetidos (cartões, botões e itens de menu) ficam no `src/input.css` com `@apply`.

## Responsividade

A tela se adapta usando os breakpoints do Tailwind (`sm`, `md`, `lg`, `xl`):

- **Celular:** o menu lateral some e aparece um menu inferior com o botão "+" para nova transação; os cartões ficam empilhados
- **Tablet:** indicadores em três colunas e gráficos um abaixo do outro
- **Desktop:** menu lateral fixo, indicadores em uma linha e gráficos lado a lado

<img src="docs/preview-mobile.png" alt="Tela no celular" width="300">

## Como gerar o CSS de novo (opcional)

Só é necessário se alguma classe for alterada no HTML:

```bash
npm install
npm run build
```
