---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39bc9af38addcb589d3ba69fce23f2736ee528b001020f982b12199d028ffdd6
title: Criar um gráfico de pizza
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75ae3c5e3b1b243d392122d22b5dc40dc448d317bdeab1c03d67c4c12dab6140
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de pizza

Use gráficos de pizza para mostrar as proporções de um todo. É uma prática recomendada usar apenas gráficos de pizza com um pequeno número de fatias.

Os principais elementos de um gráfico de pizza são:

- **Tipo de marca**: pizza
- **Cor**: dimensão.
    - Cada membro da dimensão é representado como uma fatia ou fatia na pizza. Tente usar uma dimensão com no máximo 5 valores exclusivos.
- **Ângulo**: medida. A propriedade **Ângulo** aparece no cartão Marcas quando o tipo de marca é definido como Pizza.

Para criar uma exibição de gráfico de pizza que mostre como diferentes categorias de produto contribuem para o total de lucro, siga estas etapas:

1. Conecte-se a Exemplo - Superloja fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a medida Lucro até Colunas e arraste a dimensão Categoria até Linhas.

O Tableau agrega a medida Vendas como uma soma. Por padrão, o Tableau exibe um gráfico de barras.

![Gráfico de barras de lucro por categoria](/tableau/current/pt-br/public/desktop/pt-br/Img/pie_1_10.0.png)5. Clique em Mostre-me na barra de ferramentas e selecione o tipo de gráfico de pizza. Os gráficos de pizza exigem pelo menos uma ou duas dimensões e uma ou duas medidas. Campos agregados, como Razão de lucro, não contribuem para esses requisitos.

![Menu Mostre-me exibindo vários tipos de gráficos](/tableau/current/pt-br/public/desktop/pt-br/Img/pie_2.png)

Três ações ocorrem depois que você clica no ícone de pizza em Mostre-me:

- O tipo de marca muda para **Pizza**.
- A medida **Lucro** que você colocou na divisória **Colunas**, que havia sido agregada como SUM, move-se para ambas propriedades **Tamanho** e **Ângulo** no cartão Marcas.
- A dimensão **Categoria** que você colocou na divisória **Linhas** se move para a propriedade **Cor** no cartão Marcas.

![Um gráfico de pizza](/tableau/current/pt-br/public/desktop/pt-br/Img/pie_3_10.0.png)

O resultado é uma pequena pizza. Para aumentar o gráfico:

1. Navegue até o menu Ajustar na barra de ferramentas e selecione Exibição completa.
2. Clique na propriedade **Tamanho** no cartão Marcas e arraste o controle deslizante até que o gráfico de pizza fique do tamanho desejado.

12. Adicione rótulos ao arrastar a dimensão Categoria do painel Dados até Rótulo no cartão Marcas.

![Um gráfico de pizza com rótulos de subcategoria](/tableau/current/pt-br/public/desktop/pt-br/Img/pie_4.png)

**Observação:** os gráficos de pizza também podem ser usados como um tipo de marca em uma visualização. Para obter mais informações, consulte [Marca de pizza](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_marktypes.htm#PieMark).