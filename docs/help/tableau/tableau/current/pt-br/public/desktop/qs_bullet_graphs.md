---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e26fa716bf1851ef8e6c77f9f5db3cc62570aa035022dc7e7184514e791871e
title: "Início rápido: Gráficos de marcador"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9083ff7cfff1f814738e5bf11d9696ee43617501ed2a55b203229c366829d14
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de marcador

Gráfico de marcador é uma variação de um gráfico de barra desenvolvido para substituir níveis e medidores do painel. O gráfico de marcador é útil para comparar o desempenho de uma medida primária com uma ou mais medidas. Consiste em uma medida formando as barras e uma segunda medida representada como uma linha de referência com faixas de distribuição. Para obter mais informações sobre como construir ou ler um gráfico de marcadores, consulte [Gráficos de marcadores](https://www.tableau.com/pt-br/chart/what-is-bullet-graph) no site do Tableau. Abaixo está um gráfico com marcadores mostrando como o turismo receptivo se compara ao turismo de saída.

Os blocos de construção básicos para um gráfico de marcadores são os seguintes:

- **Tipo de marca**: barra (ou automática)
- **Divisória de colunas**: primeira medida
- **Divisória de linhas**: dimensão
- **Detalhe** e **linha de referência com faixas de distribuição**: segunda medida

Siga estas etapas para criar um gráfico com marcadores:

1. Conecte-se à fonte de dados Indicadores mundiais.
2. Navegue até uma nova planilha.
3. No **Dados** painel, na pasta **Desenvolvimento**, selecione vários campos Turismo receptivo e Turismo de saída (mantenha pressionada a tecla Shift para selecionar vários campos).
4. No canto superior direito da barra de ferramentas, selecione Mostre-me.
5. Em Mostre-me, escolha a do **Gráfico de marcador**.
6. Cliquem em Mostre-me novamente e o feche.
7. No painel **Dados**, arraste Região até a divisória Linhas.
    
    O gráfico é atualizado para ficar assim:
    
    ![Uma visualização com um gráfico de marcadores representando o turismo receptivo por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/bullet_graph2.png)

### Verifique seu trabalho! Veja as etapas de 3 a 7 abaixo:

![Crie um gráfico de marcadores no Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/bullet_graph1.gif)

Observação: no Tableau 2020.2 e versão posterior, o painel Dados não mostra mais Dimensões e Medidas como rótulos. Os campos são listados por tabela ou pasta.

### Trocar campos da linha de referência

Às vezes, o usuário pode desejar trocar os campos de linhas de referência. Por exemplo, o turismo receptivo é mostrado como uma distribuição de referência, em vez de uma barra.

Para trocar as duas medidas, clique com o botão direito do mouse (clique em control no Mac) no eixo e selecione Trocar campos da linha de referência.

![Menu de contexto do gráfico de marcadores com a opção Trocar campos de linha de referência destacada](/tableau/current/pt-br/public/desktop/pt-br/Img/bulletgraph3_qs.png)

### Editar a distribuição

Clique com o botão direito do mouse (clique em control no Mac) no eixo na exibição e selecione Editar linha de referência e, em seguida, selecione uma das linhas de referência para modificar.

![Editar caixa de diálogo Linha de referência, Faixa ou Caixa com a opção de valor de cálculo selecionada para mostrar que as porcentagens de 60 e 80% do orçamento médio de vendas estão definidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/bulletgraph4_qs.png)