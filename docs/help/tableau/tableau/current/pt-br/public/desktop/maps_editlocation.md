---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b93677f859b54f2fa2e709b03e9b0d042451d874f16817e6f650f47315ea6fa2
title: Editar locais desconhecidos ou ambíguos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b37ac359a72c161993d5089eef3b643b3c9d85c7b47629b6b04224a3179bd175
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Editar locais desconhecidos ou ambíguos

Às vezes, o Tableau não reconhecerá um ou mais nomes de local nos seus dados. Se isso ocorrer, esses valores são marcados como **desconhecidos** no canto inferior direito da Visualização de mapa. Isso pode acontecer se houver um local ou uma abreviação que o Tableau não reconheça, ou se o local for ambíguo e existir em vários lugares.

Nesse caso, você pode adicionar informações à exibição para definir locais ou editar os nomes de locais desconhecidos para mapeá-los como conhecidos.

## Adicionar mais campos à exibição

Se o conjunto de dados incluir locais ambíguos (por exemplo, "Aberdeen", que poderá aparecer em vários estados ou países), adicionar outro campo geográfico, como Estado ou País, à exibição definirá o local correto para esses dados. Se houver uma hierarquia no painel de dados, o Tableau usará automaticamente os níveis apropriados da hierarquia para resolver ambiguidades de localização.

## Editar locais no menu Valores especiais

Às vezes, locais desconhecidos podem ser notificados devido a um erro ortográfico ou outro problema. Se isso acontecer, você pode corrigir os locais desconhecidos ou ambíguos nos dados usando o menu Valores especiais . Para fazer isso: 

1. No canto inferior direito da exibição, clique no indicador de valores especiais que lista o número de locais desconhecidos no seu mapa. Isso abre a menu Valores especiais.
2. Na caixa de diálogo Valores especiais, selecione Editar localizações.
    
    ![Um mapa dos Estados Unidos com círculos azuis indicando pontos de dados, exibindo uma mensagem sobre três locais não identificados.](/tableau/current/pt-br/public/desktop/pt-br/Img/editlocation1.png)

**Observação:** se o indicador de valores especiais não estiver visível, você também poderá selecionar Mapa \> Editar locais.

A caixa de diálogo Editar locais permite esclarecer os valores não reconhecidos e ambíguos de locais no Tableau.

### Editar locais ambíguos

Os locais não reconhecidos e ambíguos podem ser listados na caixa de diálogo Editar locais.

Você pode corrigir alguns locais ambíguos especificando o País/região e/ou Estado/província para cada cidade de um determinado campo nos dados, seja com hard-coding de um valor, se os dados abrangerem apenas um estado ou país, ou informando ao Tableau quais campos se referem a essas informações. Essa opção está na seção Funções geográficas da caixa de diálogo Editar locais. Por exemplo, se você tem várias cidades que são ambíguas, você pode especificar um Estado/Província para corrigi-las.

![Janela Editar locais com a lista suspensa Estado/Província expandida, mostrando uma alteração de Nenhum para o campo De (estado ou província).](/tableau/current/pt-br/public/desktop/pt-br/Img/editlocation4.png)

Se houver locais ambíguos ou desconhecidos nas guias País/região ou Estado/província no menu Editar locais, corrigir isso primeiro pode resolver alguns locais ambíguos em funções geográficas menores, como cidades.

### Editar locais desconhecidos

Na caixa de diálogo Editar locais, clique em uma das células Não reconhecidas para combinar um local conhecido aos dados desconhecidos. Ao clicar em uma célula não reconhecida, uma caixa de pesquisa é exibida. Conforme você começa a digitar na caixa de pesquisa, o Tableau gera uma lista de locais possíveis. Selecione uma localização na lista.

![Janela Editar locais com opções para definir funções geográficas e uma lista suspensa com opções de cidade expandidas na seção Corresponder valores aos locais.](/tableau/current/pt-br/public/desktop/pt-br/Img/editlocation2_482x412.png)

Como alternativa, você pode inserir latitude e longitude para mapear manualmente um valor para um local no mapa. Para fazer isso, comece a digitar na célula não reconhecida e selecione Inserir latitude e longitude no menu suspenso.

![Entrar na caixa de diálogo Latitude e Longitude para dados geográficos não reconhecidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_editlocation.png)

**Observação:** Ao informar latitude e longitude, digite os valores em formato decimal. Por exemplo, Addis Ababa tem latitude: 9.033140 e longitude: 38.750080.

### Restringir locais na lista

Por padrão, todos os locais possíveis são listados no menu suspenso. Para restringir a lista de locais que ainda não foram combinados com seus dados, selecione a opção Mostrar apenas locais não combinados na lista suspensa no canto inferior esquerdo da caixa de diálogo Editar locais.

## Consulte também:

[Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm)

[Dados de localização que o Tableau suporta para a criação de exibições de mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_data.htm)