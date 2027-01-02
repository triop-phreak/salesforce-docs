---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b0c774e4ff138d6186b8b6ecc6d58c15dea20f6bca9f1ded0661643e5cbd120
title: Organizar e personalizar campos do painel Dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/datafields_dwfeatures.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 502169eb7c7a71c368e6d338c5932dd103ed66e457d2eeffd2a1cd4f81162653
description: Organize and customize fields in the Data pane using folders, sorting, and search.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Organizar e personalizar campos do painel Dados

O painel Dados tem muitos recursos para ajudar você a organizar e personalizar suas semânticas de fonte de dados.

Agrupar e classificar opções estão disponíveis apenas para fontes de dados relacionais—não para fontes de dados Cubo (multidimensionais).

## Organizar o painel Dados

O padrão das fontes de dados de tabela única é o agrupamento por pasta. Fontes de dados de várias tabelas são padronizadas para agrupar campos pela tabela de onde vieram.

O agrupamento por pasta permite que você decida manualmente como organizar os campos.

O agrupamento por tabela coloca dimensões e medidas juntas sob sua tabela. Essa estrutura é útil quando campos com nomes semelhantes aparecem em várias tabelas.

Independentemente do padrão, você pode alternar entre agrupamento por tabela de fonte de dados e agrupamento por pasta.

> [!TIP]
> 
> **Dica**: você pode alternar entre agrupamento por pasta ou agrupamento por tabela a qualquer momento. Todas as informações da pasta são preservadas.

### Agrupar por pasta

Itens no painel Dados como campos, parâmetros e conjuntos podem ser manualmente agrupados em pastas.

- Abra o menu do painel Dados (sob as fontes de dados) e selecione **Agrupar por pasta**.

![Abra o menu do painel de dados mostrando as opções de agrupar e classificar por](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_data_pane_menu.png)

- Clique com o botão direito do mouse no painel Dados e selecione **Propriedades padrão** > **Cor**.

![Abra o menu de campo mostrando a opção agrupar por](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_group_by_folder.png)

**Observação**: nuitos dos menus de contexto no painel Dados mudam dependendo de como você os acessa. Se o menu não tiver o que você está procurando, tente abrir o menu de outro lugar. É acessível clicando com o botão direito do mouse em um campo, clicando com o botão direito do mouse em um espaço em branco no painel Dados ou usando o menu suspenso na barra de pesquisa.  
  
Algumas opções aparecem apenas ou ficam indisponíveis com base em outras configurações (como Criar pasta).

Antes de as pastas serem configuradas, todos os campos são listados juntos com as dimensões na parte superior e as medidas na parte inferior.

### Criar pastas

Depois de definir a opção Agrupar por como Pasta, crie as pastas.

1. No painel Dados, selecione os campos que deseja agrupar e clique com o botão direito do mouse (clique pressionando a tecla Control na área vazia do painel Dados).
2. Selecione Pastas > **Criar pasta**.
3. Quando solicitado, nomeie a nova pasta.

As pastas são classificadas em ordem alfabética no painel Dados. Você pode iniciar o nome da pasta com um número para forçá-los a aparecer em uma ordem específica.

### Adicionar campo à pasta

Depois de criar a estrutura de pastas, é hora de colocar os campos nas pastas.

- Arraste um campo sobre o nome da pasta. Caso a pasta seja expandida, você pode arrastar o campo até a área geral da pasta.

![Uma pasta destacada e os campos, no painel Dados](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_drag_to_folder.png)

- Ou clique com o botão direito do mouse em um campo e selecione **Pasta** > **Adicionar à pasta** > e escolha a pasta desejada.

![Menu de contexto expandido a partir de um campo, com a opção de adicionar à pasta destacada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_add_to_folder.png)

Os campos só podem aparecer em uma pasta, mas você pode duplicar (clique com o botão direito do mouse > Duplicar) um campo que deseja disponibilizar em mais de uma pasta.

## Classificar campos no painel Dados

Quer sejam agrupados por tabela ou por pasta, você pode configurar como os campos são classificados. Essas opções de **Classificar por** também estão no menu do painel Dados.

![Abra o menu do painel de dados mostrando as opções de agrupar e classificar por](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_data_pane_menu.png)

As opções de classificação são as seguintes:

- Classificar por nome. Lista as dimensões e as medidas em ordem alfabética de acordo com seus aliases de campo.
- Classificar por ordem da fonte de dados. Lista as dimensões e as medidas na ordem em que estiverem listadas na fonte de dados subjacentes.

## Localizar campos

Você pode filtrar o painel Dados para mostrar apenas determinados tipos de campos. Selecione o ícone Filtrar por ao lado da caixa de pesquisa para mostrar a lista clicável de opções: dimensões, medidas, cálculos ou campos com comentários. Limpe o filtro usando o X na caixa de pesquisa.

![O menu Filtrar por mostrando as quatro opções](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_filter_by.png)

### Pesquisar um campo

Você pode pesquisar itens como campos, pastas ou hierarquias no painel Dados.

1. Clique na barra de pesquisa na parte superior do painel Dados nas fontes de dados.
2. À medida que você digita na caixa de pesquisa, o conteúdo do painel Dados é filtrado para mostrar os itens que contêm a cadeia de caracteres digitada.

![Painel Dados com texto inserido no campo de pesquisa do filtro.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_field_type_search.png)

4. Use **Filtrar por** prefixos para limitar sua pesquisa a tipos específicos de campos, como digitar "D:" antes de pesquisar "nome" para retornar apenas dimensões que contenham a cadeia de caracteres "nome".

- **C:** para cálculos
- **D:** para dimensões
- **M:** para medidas
- **F:** para campos com comentários

## Localizar um campo no painel Dados

Em um campo na exibição, você pode localizar facilmente o mesmo campo no painel Dados. Isso pode ser útil quando você precisa trabalhar um campo específico em uma longa lista de campos ou quando os campos têm nomes semelhantes.

Para localizar um campo no painel de dados:

1. Clique com o botão direito do mouse na pílula na exibição para abrir o menu suspenso.
2. Selecione **Localizar no painel Dados**.

O campo no painel Dados é destacado, assim como aparece quando você clica nele.

![o menu suspenso do campo Gênero e o mesmo campo destacado no painel Dados](/tableau/current/pt-br/pro/desktop/pt-br/Img/inspectdata_find-in-data-pane.png)

## Renomear campos

É possível renomear campos no painel Dados. Por exemplo, renomeie um campo chamado Segmento de cliente na fonte de dados para Segmento de negócios no Tableau. Renomear um campo não altera o nome do campo na fonte de dados subjacente, apenas o nome que aparece no Tableau. O nome do campo alterado é salvo com a pasta de trabalho e quando a fonte de trabalho é exportada. É possível renomear qualquer tipo de campo: dimensões, medidas, conjuntos ou parâmetros.

### Renomear um campo

1. Clique no nome de campo no painel Dados e mantenha pressionado o botão do mouse, até que o nome do campo seja mostrado em uma caixa de edição:
    
    ![Renomeie um campo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/field_rename.gif)
    
    Outra opção é pressionar F2 ou Ctrl + Enter para tornar o nome de campo editável.
2. Digite o novo nome para o campo e pressione Enter.

O campo mostra o novo nome no painel Dados.

### Reverter para o nome do campo padrão

Para reverter um nome do campo, clique no nome de campo no painel Dados e mantenha pressionado o botão do mouse, até que campo seja mostrado em uma caixa de edição. À direita do campo de edição, há uma seta circular pequena que pode ser clicada para restaurar o nome de campo da fonte de dados original:

![Renomeie um campo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/field_rename2.gif)

Para reverter os nomes de vários campos da fonte de dados original, selecione todos, clique neles com o botão direito do mouse e selecione Redefinir nomes.

## Combinar campos

Combine campos para criar um produto cruzado de membros de dimensões diferentes. Combine dimensões se quiser codificar uma exibição de dados usando várias dimensões.

Para combinar os campos, selecione várias dimensões no painel Dados e, em seguida, clique com o botão direito (clique pressionando a tecla Control, no Mac) nos campos e selecione Criar > Campo combinado.

**Observação:** para fontes de dados de cubo (multidimensionais), selecione níveis de hierarquia diferentes. No Tableau, as fontes de dados de cubo são compatíveis apenas com o Windows.

Por exemplo, as seleções no exemplo produzem um novo campo composto das dimensões Categoria e Subcategoria.

![Um menu suspenso com a opção para criar um campo combinado selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/Combine_fields_menu.png)

As duas dimensões são combinadas em uma nova dimensão. O nome do campo é automaticamente criado a partir dos nomes dos campos originais. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no novo campo e selecione Renomear para alterar o nome.

Quando você usar o novo campo em uma exibição, será criado um cabeçalho para cada combinação das duas dimensões originais. Por exemplo, a exibição seguinte mostra os membros dos campos Categoria e Subcategoria combinados.

![Planilha que mostra dados de vendas por Região e Categoria de produto.](/tableau/current/pt-br/pro/desktop/pt-br/Img/groups16.png)

**Observação:** para fontes de dados de cubo, para exibir o nome totalmente qualificado. Basta clicar com o botão direito do mouse no campo combinado no painel Dados e selecionar Qualificar nomes de membro.

## Ocultar ou reexibir campos

É possível ocultar ou mostrar campos de maneira seletiva no painel Dados.

- **Para ocultar um campo**: clique com o botão direito do mouse (clique pressionando a tecla Control) no campo e selecione Ocultar.
- **Para mostrar campos ocultos**: selecione Mostrar campos ocultos no menu do painel Dados. Os campos ocultos são então mostrados no painel Dados com um ícone oculto ![](/tableau/current/pt-br/pro/desktop/pt-br/Img/mfr_icon_hidden.png "ícone oculto").
- **Para exibir um campo**: mostre campos ocultos e clique no ícone para reexibir o campo.
- **Para ocultar todos os campos não utilizados**: selecione Ocultar todos os campos não utilizados no menu do painel Dados para ocultar rapidamente todos os campos que não estão sendo usados​na pasta de trabalho.

![seta suspensa destacada ao lado do campo de pesquisa no painel Dados, com o menu expandido e a opção Mostrar campos ocultos destacada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dw_unhide.png)

**Observação:** ocultar campos pode ser uma boa forma de reduzir o tamanho de um arquivo de extração de dados pois os campos ocultos são automaticamente excluídos da extração.

## Adicionar campos calculados ao painel Dados

É possível criar campos calculados que aparecem no painel Dados. Esses novos campos calculados podem ser usados como qualquer outro campo. Selecione Criar campo calculado no menu do painel Dados. Ou selecione Análise > Criar campo calculado.

![Crie um campo calculado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/field_createcalcfield.gif)

## Outros artigos nesta seção