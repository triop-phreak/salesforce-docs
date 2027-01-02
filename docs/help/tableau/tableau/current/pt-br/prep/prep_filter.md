---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0950a4bab6dc83a728dfe8008d3c3b410bd869f3aaaa0b65e848bf5286595219
title: Filtrar dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_filter.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 135c6d9acec265c6255e5e9b62d8c8908bd4f12028b38dd3fc3bcd299aad5a3d
description: Filter and hide fields and values in a Tableau Prep flow.
products:
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Filtrar dados

**Observação**: a partir da versão 2020.4.1, é possível criar e editar fluxos no Tableau Server e Tableau Cloud. O conteúdo deste tópico se aplica a todas as plataformas, salvo observação específica. Para obter mais informações sobre os fluxos de criação na Web, consulte **Tableau Prep na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).

O Tableau Prep fornece várias opções que podem ser usadas para filtrar seus dados. Por exemplo, use Manter apenas ou Excluir para filtrar com um clique em um valor específico de um campo em um cartão Perfil, uma grade de dados ou um cartão de resultados, ou selecione entre uma variedade de opções de filtro para necessidades de filtro mais complexas. Você também pode manter ou remover campos inteiros.

Filtre dados em qualquer etapa do fluxo. Se você quiser simplesmente alterar um valor específico, poderá selecionar Editar valor para editar o valor em linha ou substituir o valor por Nulo. Para obter mais informações sobre como editar valores de campo, consulte [Editar valores de campo](https://help.tableau.com/current/prep/pt-br/prep_clean.htm#editvalues).

![A opção de menu do botão direito em um valor de campo mostrando a opção de menu Excluir.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_values.png)

## Manter ou remover campos

À medida que você trabalha com seus dados no fluxo, talvez queira remover campos indesejados. No painel Perfil ou na grade de dados em qualquer etapa de limpeza ou ação, selecione um ou mais campos e clique com o botão direito do mouse (MacOS) e selecione Remover para remover os campos selecionados ou selecione Manter apenas (Tableau Prep Builder versão 2019.2.2 e posterior e na Web) para manter somente os campos selecionados e remover todos os campos não selecionados.

![Uma tabela de dados com opções para classificar por data do pedido, região e data de envio.](/tableau/current/pt-br/prep/pt-br/Img/prep_keep_only_fields.png)

## Ocultar campos

_Com suporte no Tableau Prep Builder versão 2021.1.4 e posteriores e no Tableau Server ou Tableau Cloud a partir da versão 2021.1._

Se você tiver campos em seu fluxo que não precisam de limpeza, mas ainda quiser incluí-los no fluxo, poderá ocultar os campos em vez de removê-los. Os dados desses campos não serão carregados até que você reexiba os campos ou execute seu fluxo para gerar a saída.

Quando você oculta campos, um novo cartão de perfil chamado Campos ocultos é adicionado automaticamente ao painel Perfil, permitindo que você reexiba campos com facilidade na lista conforme necessário.

Você pode incluir campos ocultos na maioria das operações, mas uniões de colunas, agregações e tabelas dinâmicas exigem que o campo seja reexibido para usá-lo em um desses tipos de etapa. Se você ocultar o campo após ele ter sido usado em uma dessas operações, o campo aparecerá como oculto e a operação não será afetada.

Todos os campos ocultos são marcados com um ícone de olho ![Um ícone de olho riscado com uma linha diagonal.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_icon.png).

![Uma tabela de dados com um cursor pairando sobre um campo oculto.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_output.png)

### Ocultar e reexibir campos

Para ocultar ou reexibir campos, você deve estar em uma etapa de Entrada ou em uma etapa de Limpeza. Na etapa de Limpeza, você pode ocultar ou reexibir campos no painel Perfil, na grade de data e na exibição Lista.

**Na etapa de Entrada**

1. Conecte-se aos seus dados.
2. Na etapa de Entrada, selecione o campo que deseja ocultar ou reexibir.
3. Clique no ícone de olho ![Um ícone de olho riscado com uma linha diagonal.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_icon.png) para ocultar ou reexibir o campo.
    
    A seleção múltipla de campos na etapa de entrada é aceita a partir da versão 2023.1.
    
    ![Uma tabela de dados e um cursor pairando sobre um ícone para ocultar um campo.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_input.png)

**No painel Perfil**

1. Selecione os campos que deseja ocultar.
2. Clique com o botão direito do mouse, pressione Ctrl e clique (MacOS) no menu Mais opções ![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png), ou no menu da barra de ferramentas, selecione Ocultar campo ou Ocultar campos.
    
    ![Uma coluna de tabela de dados selecionada e "Ocultar campos" selecionado.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields.png)
3. Um novo cartão de perfil é gerado mostrando os campos ocultos.
    
    ![Um cartão de perfil em um fluxo do Tableau Prep mostrando campos ocultos, designados por um ícone de um olho com uma linha atravessando-o.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_card.png)
4. Para reexibir campos, no cartão de perfil Campos ocultos, selecione um ou mais campos; e clique no ícone de olho ![Um ícone de olho riscado com uma linha diagonal.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_icon.png), clique com o botão direito do mouse ou pressione Ctrl e clique (MacOS) e selecione Reexibir campos no menu.

**Na exibição Lista**

1. Em uma etapa de Limpeza, na barra de ferramentas, clique no ícone de exibição Lista ![O ícone Exibição de lista para alterar o painel Perfil de cartões para uma lista de campos.](/tableau/current/pt-br/prep/pt-br/Img/prep_list_view_icon.png) para mudar para a exibição de lista.
2. Selecione um ou mais campos para ocultar ou reexibir.
3. Clique no ícone de olho ![Um ícone de olho riscado com uma linha diagonal.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_icon.png) para ocultar ou reexibir os campos.
    
    ![Uma tabela de dados com um cursor pairando sobre o ícone de exibição de campos.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_fields_list.png)

## Filtros disponíveis para cada tipo de dados

<table class="simple-table"><tbody><tr><td><span class="uicontrol">Tipo de dados</span></td><td><span class="uicontrol">Filtros disponíveis</span></td></tr><tr><td>Cadeia de caracteres</td><td>Cálculo, Correspondência curinga, Valores nulos, Valores selecionados</td></tr><tr><td>Número</td><td>Cálculo, Intervalo de valores, Valores nulos, Valores selecionados</td></tr><tr><td>Data e Data e hora</td><td>Cálculo, Intervalo de datas, Data relativa, Valores nulos, Valores selecionados</td></tr></tbody></table>

## Onde estão minhas opções de filtro?

Para ver as diferentes opções de filtro disponíveis para os campos, no cartão Perfil, na grade de dados ou no painel de resultados, clique no menu Mais opções![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png). Para ver o menu na grade de dados, clique primeiro no botão Ocultar painel Perfil e depois clique em Mais opções![Um ícone de um retângulo com dois retângulos menores acima dele.](/tableau/current/pt-br/prep/pt-br/Img/prep_hide_show_profileicon.png) ![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png).

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_filter_context2.png" alt="O menu de filtro Mais opções para um campo de data."></td><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_filterdatagrid2.png" alt="O menu Mais opções de filtro para um campo de texto."></td></tr></tbody></table>

## Filtro de cálculo

Ao selecionar Cálculo, a caixa de diálogo Adicionar filtro é aberta. Insira o cálculo, verifique se é válido e clique em Salvar. A partir da versão 2021.4.1, você também pode incluir parâmetros nos filtros de cálculo. Para obter mais informações, consulte [Aplicar parâmetros de usuário para filtrar cálculos](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#filter_parameters).

**Observação:** na etapa de entrada, este é o único tipo de filtro disponível. Todos os outros tipos de filtro estão disponíveis nos cartões Perfil, na grade de dados ou no painel de resultados.

![O Editor de cálculo mostra como adicionar um filtro com um campo calculado.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_calc.png)

## Filtro de valores selecionados

No Tableau Prep Builder versão 2019.2.3 e posterior e na Web, você pode usar o filtro Valores selecionados para escolher os valores que deseja manter ou excluir de um campo, mesmo valores que não estão em sua amostra. No painel direito, clique na guia Manter apenas ou Excluir para selecionar a ação e, em seguida, insira os termos de pesquisa para procurar valores ou clique em Adicionar um valor ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) para adicionar valores que estão no seu conjunto de dados, mas não estão incluídos na amostra. Clique em Concluir para aplicar o filtro.

**Observação:** essas opções de filtro não estão disponíveis para os tipos de etapa Agregação ou Dinamização .

![Valores selecionados para um filtro.](/tableau/current/pt-br/prep/pt-br/Img/prep_select_filter2.png)

## Filtro de intervalo de valores

Filtre valores que estão em um intervalo específico. Ao selecionar Intervalo de valores, é possível especificar um intervalo ou definir valor mínimo e máximo.

![A caixa de diálogo Filtro para Intervalo de datas, mostrando a guia Intervalo.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_range.png)

## Filtro de intervalo de datas

Filtre valores que estão em um intervalo de datas específico. Ao selecionar Intervalo de datas, é possível especificar um intervalo de datas ou definir uma data mínima e máxima.

![A caixa de diálogo Filtro para Intervalo de datas, mostrando a guia Mínimo.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_date_range.png)

## Filtro de data relativa

Use o filtro Datas relativas para especificar o intervalo exato de anos, trimestres, meses, semanas ou dias que você deseja ver nos dados. Além disso, é possível configurar uma referência relativa a uma data específica e incluir valores nulos.

**Observação:** os períodos de data "última" incluem a unidade de tempo atual completa, mesmo que algumas datas ainda não tenham ocorrido. Por exemplo, se você selecionar o último mês e a data atual for 7 de janeiro, o Tableau exibirá as datas de 1 a 31 de janeiro.

![A caixa de diálogo Filtro para Datas Relativas.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_date.png)

## Filtro de correspondência curinga

Ao selecionar Correspondência curinga, é possível filtrar os valores de campo para manter ou excluir os valores que correspondam a um padrão. No editor de filtros, selecione a guia Manter apenas ou Excluir, insira um valor a ser correspondido e depois defina os critérios Opções de correspondência para retornar os valores que está procurando.

Os resultados filtrados são exibidos no painel à esquerda do editor de filtros para que você possa revisar e experimentar com os resultados. Assim que tiver os resultados desejados, clique em Concluído para aplicar a alteração.

![Um filtro que permite aos usuários incluir ou excluir produtos que correspondem a uma sequência de texto curinga.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_wcmatch.png)

## Filtro de valores nulos

Ao selecionar Valores nulos, é possível filtrar os valores no campo selecionado para mostrar apenas os valores nulos ou excluir todos os valores nulos.

![A caixa de diálogo Filtro para valores nulos.](/tableau/current/pt-br/prep/pt-br/Img/prep_filter_null.png)