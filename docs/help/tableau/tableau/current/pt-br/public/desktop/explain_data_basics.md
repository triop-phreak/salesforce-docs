---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90ddc84fd3ef93f23c31bd3d090e39a8212fd0f18e34f5fa9e55b943142d2761
title: Introdução a Explique os dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d03643a4219a86e18b212ac5cfd8212e4d3497d8f2489c075937117c32f7844a
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Introdução a Explique os dados

Use Explique os dados em seu fluxo de análise enquanto explora as marcas em uma visualização. O Explique os dados é executado automaticamente quando o painel Guia de dados é aberto e atualizado com base na seleção atual (painel, planilha ou marca).

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">Usar Explique os dados</p><ul><li><a href="#RunExD" class="xref">Executar Explique os dados em um painel, planilha ou marca</a></li><li><a href="#Drill" class="xref">Detalhar as explicações</a></li><li><a href="#ViewFields" class="xref">Exibir campos analisados</a></li><li><a href="#TermsToKnow" class="xref">Termos e conceitos nas explicações</a></li><li><a href="https://help.tableau.com/current/public/desktop/pt-br/explain_data_explanation_types.htm">Tipos de explicação</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">Pastas de trabalho do criador e controle de acesso</p><ul><li><a href="https://help.tableau.com/current/public/desktop/pt-br/explain_data_requirements.htm" target="_blank">Requisitos e considerações para uso do Explique os dados</a></li><li><a href="https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm" target="_blank">Alterar configurações de Explique os dados (somente criadores)</a></li><li><a href="https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm" class="xref">Controle de acesso a Explique os dados</a></li><li><a href="https://help.tableau.com/current/public/desktop/pt-br/explain_data_enable.htm" class="xref">Desabilitar ou habilitar Explique os dados para um site</a></li><li><a href="https://help.tableau.com/current/public/desktop/pt-br/explain_data_explained.htm" class="xref">Como funciona o Explique os dados</a></li></ul></td></tr></tbody></table>

## Executar Explique os dados em um painel, planilha ou marca

Estas são as etapas básicas para executar o Explique os dados no Tableau Desktop, Tableau Cloud e Tableau Server:

1. Abra um painel ou planilha em uma pasta de trabalho.
2. Na barra de ferramentas da exibição, selecione Guia de dados ![Ícone Guia de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/data_guide_icon.png) para abrir o painel Guia de Dados.
3. Se você abrir um painel, o Explique os dados o analisará em busca de valores discrepantes.  
      
    ![Os valores discrepantes detectados exibidos no Guia de dados para um painel](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_dg_dashboard.png)  
      
    Se você selecionar uma planilha no painel, o Explique os dados analisa as marcas nessa planilha para valores discrepantes.  
      
    ![Explicação detalhada de Explique os dados para uma planilha selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_dg_sheet.png)  
      
    Se você selecionar uma marca no painel, o Explique os dados analisará especificamente essa marca para explicações.  
      
    ![Explicação detalhada de Explique os dados para uma marca selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_dg_mark.png)  
      
    As marcas que estão sendo explicadas são destacadas na visualização conforme você seleciona as explicações correspondentes.

Como opção, você pode selecionar uma marca em uma visualização e focalizar o cursor na marca. No menu de dica de ferramenta, selecione **Guia de dados** ![Ícone Guia de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/data_guide_icon.png).  
  
![Imagem da dica de ferramenta da marca com o ícone Guia de dados selecionado](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_tooltip_dg2.png)

No Tableau Public, selecione a lâmpada no menu de dica de ferramenta para executar o Explique os dados.  
  
![Clique no ícone da lâmpada em um menu de dica de ferramenta de marca para executar o Explique os dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_tooltip_button.png)  
  
As explicações possíveis para o valor da marca analisada são exibidas no painel Guia de dados. Selecione nomes de explicação diferentes para expandir os detalhes e começar a explorar.

### Permissões de Explique os dados necessárias para ver as explicações

Se você vir valores discrepantes detectados com uma observação para entrar em contato com o proprietário da visualização, é porque você precisa de permissão para ver esses tipos de explicações. Selecione o nome do proprietário para acessar a página de conteúdo do Tableau com o endereço de e-mail. Entre em contato com o proprietário para pedir que ele conceda a você permissões de Explique os dados para a pasta de trabalho ou exibição.

Se você for o proprietário da pasta de trabalho, para obter mais informações sobre como definir permissões, consulte [Controlar quem pode usar Explique os dados e o que eles podem ver](https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm#Control).

### Dicas para usar Explique os dados

- Várias marcas não podem ser selecionadas para comparação entre si.
- A exibição deve conter marcas agregadas usando SUM, AVG, COUNT, COUNTD ou AGG (um campo calculado).
- Quando o Explique os dados não puder analisar o tipo de marca selecionado, uma mensagem será exibida para indicar o motivo. Para obter mais informações, consulte [Situações em que o Explique os dados não está disponível](https://help.tableau.com/current/public/desktop/pt-br/explain_data_requirements.htm#NotAvailable).
- Os dados que você analisa devem ser extraídos de uma única fonte de dados principal. O Explique os dados não funciona com fontes de dados combinadas ou em cubo.
- Para obter informações sobre quais características tornam uma fonte de dados mais interessante para uso com Explique os dados, consulte [Requisitos e considerações para uso do Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_requirements.htm).

## Detalhar as explicações

1. No painel Guia de dados, selecione um nome de explicação para ver mais detalhes.
    
    Selecione uma explicação para expandir ou reduzir seus detalhes.
2. Role para ver mais detalhes da explicação.
3. Passe o mouse sobre os gráficos nas explicações para ver detalhes sobre diferentes pontos de dados. Selecione o ícone Abrir ![Ícone Abrir exibição.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_openviewicon.png) para ver uma versão ampliada da visualização.
    
    Criadores e exploradores que abrem a exibição para edição podem selecionar o ícone Abrir ![Ícone Abrir exibição.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_openviewicon.png) para abrir a visualização como uma nova planilha e explorar mais os dados.
    
    **Observação**: Creators e Explorers com permissões de edição também podem controlar as configurações de explicação de dados. Para obter mais informações, consulte [Controle de acesso a Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm).
4. Passe o mouse sobre um ícone de Ajuda ![Ícone de ajuda do Explique os dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_helpicon.png) para ver a ajuda de dica de ferramenta para uma explicação. Selecione no ícone de Ajuda ![Ícone de ajuda do Explique os dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_helpicon.png) para manter a dica de ferramenta aberta. Selecione em um link **Saiba mais** para abrir o tópico de ajuda relacionado.

## Exibir campos analisados

1. [Executar Explique os dados em um painel, planilha ou marca](#RunExD).
2. No painel Guia de dados, em **Explorar valores subjacentes para**, selecione o nome de uma medida de destino.  
    ![Detalhes do Explique os dados sobre uma marca analisada, com texto destacado que descreve um valor de soma de distância de viagem maior que o esperado de 8.800.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_viewfields1.png)
3. Selecione o link _number-of-fields_ na parte inferior do painel.  
    ![Detalhes do Explique os dados sobre uma marca analisada, com o texto destacado dizendo “14 de 23 campos”.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_viewfields2.png)

Os criadores têm a opção de abrir as configurações de Explique os dados para controlar quais campos são incluídos na análise. Para obter mais informações, consulte [Alterar campos usados para análises estatísticas](https://help.tableau.com/current/public/desktop/pt-br/explain_data_lm_status.htm#IncludeExcludeFields).

## Termos e conceitos nas explicações

Os seguintes termos e conceitos aparecem frequentemente nas explicações. Você pode achar útil familiarizar-se com seu significado no contexto do uso de Explique os dados.

O que é uma marca?

Uma marca é um ponto de dados selecionável que resume alguns valores de registro subjacentes em seus dados. Uma marca pode ser feita em um único registro ou em vários registros agregados. As marcas no Tableau podem ser exibidas de muitas maneiras diferentes, como linhas, formas, barras e texto de célula.

O Tableau obtém os registros que constituem a marca com base na interseção dos campos na exibição.

A **marca analisada** refere-se a uma marca em um painel ou planilha que foi analisada pelo Explique os dados.

Para obter mais informações sobre marcas, consulte [Marcas](https://help.tableau.com/current/pro/desktop/pt-br/view_parts.htm#Marks).

O que significa esperado?

O valor esperado de uma marca é o valor mediano na faixa de valores esperada nos dados subjacentes em sua visualização. O intervalo esperado é o intervalo de valores entre o 15º e o 85º percentil que o modelo estatístico prevê para a marca analisada. O Tableau determina o intervalo esperado sempre que executa uma análise estatística em uma marca selecionada.

Se um resumo de valor esperado indicar que a marca é _menor do que o esperado_ ou _maior do que o esperado_, significa que o valor agregado da marca está fora do intervalo de valores previstos no modelo estatístico da marca. Se um resumo de valor esperado indicar que a marca é _um pouco menor_ ou _pouco maior_ que o esperado, _mas está dentro do intervalo de natural variação_, significa que o valor agregado da marca está dentro do intervalo de valores previstos da marca, mas é menor ou maior nesse intervalo de valores.

Para obter mais informações, consulte [O que é um intervalo esperado?](https://help.tableau.com/current/pro/desktop/pt-br/explain_data_explained.htm#ExpectedRangeLM)

O que são dimensões e medidas?

Cada nome de coluna em um banco de dados é um campo. Por exemplo, Nome do produto e Vendas são campos. No Tableau, campos como Nome do produto que categorizam os dados são chamados de dimensões; campos com dados quantificáveis como Vendas são chamados de medidas. O Tableau agrega medidas por padrão quando você as arrasta para uma exibição.

Algumas explicações descrevem como os valores de registro subjacentes, e as agregações desses valores podem estar contribuindo para o valor da marca analisada. Outras explicações podem mencionar a distribuição de valores em uma dimensão para a marca analisada.

Quando você executa o Explique os dados na marca, a análise considera as dimensões e medidas na fonte de dados que não estão representadas na exibição. Esses campos são chamados de dimensões não visualizadas e medidas não visualizadas.

Para obter mais informações sobre dimensões e medidas, consulte [Dimensões e medidas](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm).

O que é um agregado ou agregação?

Um agregado é um valor que é um resumo ou total. O Tableau aplica agregações automaticamente, como SUM ou AVG, sempre que você arrasta uma medida para Linhas, Colunas, uma opção de cartão Marcas ou exibição. Por exemplo, as medidas são exibidas como SUM(Vendas) ou AVG(Vendas) para indicar como a medida está sendo agregada.

Para usar o Explique os dados deve-se utilizar uma medida agregada com SUM, AVG, COUNT, COUNTD ou AGG.

Para obter mais informações sobre a agregação, consulte [Agregação de dados no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm).

O que é um valor recorde?

Um registro é uma linha em uma tabela de banco de dados. Uma linha contém valores que correspondem a cada campo. Neste exemplo, Categoria, Nome do produto e Vendas são campos (ou colunas). Móveis, Luminária de piso e US$ 96 são os valores.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Categoria</td><td style="font-weight: bold;">Nome do produto</td><td style="font-weight: bold;">Vendas</td></tr><tr><td>Móveis</td><td>Luminária de piso</td><td>US$ 96,00</td></tr></tbody></table>

O que é uma distribuição?

Uma distribuição é uma lista de todos os valores (ou intervalos) possíveis dos dados. Também indica a frequência com que cada valor ocorre (frequência de ocorrência).