# Viagem pelo Sistema Solar

Projeto avaliativo da disciplina **Introdução ao Desenvolvimento Web** (FACET-SNP-319, T01, 2026.2) da UNEMAT.

## Sobre o projeto

- **Tema:** Sistema Solar (mesmo tema da Avaliação 1).
- **Objetivo:** apresentar os oito planetas do Sistema Solar, comparar suas características e mostrar quanto uma pessoa pesaria em cada um deles.
- **Público:** estudantes e curiosos que querem aprender astronomia de forma simples.

## Integrantes e contribuições

| Integrante | Contribuição |
|---|---|
| João Gabriel Boscari Boiko | Projeto individual: estrutura HTML, estilos CSS (layout, responsividade e impressão), JavaScript (filtro e Balança espacial), ilustrações e documentação. |

## Como abrir o website

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em qualquer navegador (Chrome, Edge, Firefox).

Não é necessário servidor, instalação ou internet.

## Estrutura dos arquivos

```
index.html   página principal
style.css    estilos (inclui responsividade e impressão)
script.js    filtro de planetas e Balança espacial
img/         ilustrações em SVG (planetas e imagem principal)
```

## Funcionalidades

- Menu de navegação aderente (position: sticky) no topo, com links para as seções.
- Cartões dos planetas organizados em Grid, com filtro por tipo (rochosos, gasosos e gigantes gelados).
- **Balança espacial:** o visitante informa o peso na Terra e o site calcula o peso em cada planeta, tratando campo vazio, texto e valores fora do limite.
- Layout responsivo (celular, tablet e computador) e estilo de impressão que oculta a navegação.
