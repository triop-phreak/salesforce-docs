---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20c730a151a1775e804235058334b1fb30092f27d6085f62cc53d8039dfc6d1b
title: Ações de filtro
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aa7c4653cd6a70c205f49ae4a7b4cfd823473f0976c0584d15a96948430cdd8
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ações de filtro

As ações de filtro enviam informações entre planilhas. Geralmente, uma ação envia informações de uma marca selecionada para outra planilha que mostra informações relacionadas. Em segundo plano, as ações de filtro enviam valores de dados dos campos de origem relevantes, como filtros para a planilha de destino.

Por exemplo, considere uma exibição que mostre os preços de venda de casas. Quando você seleciona uma determinada casa, uma ação de filtro pode mostrar todas as casas comparáveis em uma exibição diferente, com base no preço de vendas e na metragem.

**Assista a um vídeo para ver exemplos reais de ações. As ações de filtro são abordados em 2:20.** O vídeo está com a interface do usuário desatualizada e nenhuma pasta de trabalho para download, mas o conteúdo ainda é relevante.

## Criar ou editar uma ação de filtro

1. Faça um destes procedimentos:
    
    - Em uma planilha, selecione Planilha \> Ações.
    - Em um painel, selecione Painel > Ações.
        
        No menu suspenso de uma planilha de painel, você pode selecionar Usar como filtro. Na caixa de diálogo Ações, "gerado" aparece nos nomes padrão das ações criadas desta forma.
        
        ![Um menu com opções para usar um gráfico como filtro.](/tableau/current/pt-br/pro/desktop/pt-br/Img/filter_actions1.png)
2. Na caixa de diálogo Ações, clique em Adicionar ação e selecione Filtro. Ou selecione uma ação existente e selecione Editar.
    
    ![Janela de ações com opções para adicionar, editar ou remover ações em uma planilha. O menu Adicionar ações é expandido e a opção Filtro é selecionada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/filteraction1.png)
3. Especifique um nome para a ação.
    
    ![Parte da caixa de diálogo Adicionar ação de filtro com o nome do filtro.](/tableau/current/pt-br/pro/desktop/pt-br/Img/filteraction2.png)
    
    **Dica:** se você planeja abrir uma ação usando um menu de dica de ferramenta, use um nome descritivo para que os usuários entendam a finalidade da ação. No menu à direita da caixa Nome, você pode [inserir variáveis que são retiradas dos valores dos campos selecionados](https://help.tableau.com/current/pro/desktop/pt-br/actions_fieldvalues_names.htm).
4. Selecione uma planilha de origem ou uma fonte de dados. Se selecionar uma fonte de dados ou um painel, você poderá selecionar as planilhas relacionadas das quais deseja abrir a ação.
    
    ![Parte da caixa de diálogo Adicionar ação de filtro com as opções de planilhas de origem destacadas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/filteraction3.png)
5. Especifique como a ação é executada:
    
    - Focalizar — é executada quando um usuário focaliza nas marcas na exibição.
    - Selecionar — é executada quando um usuário clica nas marcas na exibição. Se desejar, para evitar executar a ação quando várias marcas são selecionadas, escolha Executar somente em seleção única.
    - Menu — é executada quando você clica com o botão direito do mouse (Windows) ou clica com a tecla Control pressionada (macOS) em uma marca na exibição e, depois, clica em uma opção no menu de dica de ferramenta.
6. Selecione uma planilha de destino. Ao selecionar um painel, você poderá selecionar uma ou mais planilhas dentro dele.
    
    ![Seção Planilhas de destino da caixa de diálogo Adicionar ação de filtro.](/tableau/current/pt-br/pro/desktop/pt-br/Img/filteraction5.png)
7. Especifique o que acontecerá quando a seleção for desmarcada na exibição.
    
    - **Deixar o filtro** — continua a mostrar os resultados filtrados nas planilhas de destino. (No modo de criação na Web, isso é rotulado como Manter valores filtrados.)
    - **Mostrar todos os valores** — altera o filtro para incluir todos os valores.
    - **Excluir todos os valores** — altera o filtro para excluir todos os valores. Essa opção será útil quando você estiver criando painéis que mostrem apenas algumas planilhas se um valor em outra planilha for selecionado.
8. Especifique os dados que você deseja mostrar nas planilhas de destino. Você pode filtrar Todos os campos ou Campos selecionados.
9. Se você selecionou Campos selecionados, clique em um menu suspenso na coluna Campo de origem e selecione um campo. Em seguida, selecione uma fonte de dados e um campo de destino.
    
    ![Uma tabela com colunas para um campo de origem, uma fonte de dados de destino e um campo de destino. Uma célula vazia na tabela é destacada com o texto “Clique para adicionar”.](/tableau/current/pt-br/pro/desktop/pt-br/Img/filteraction_web.png)
    
    **Observação**: as ações de filtro que dependem de uma [função de usuário](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_user.htm), como USERNAME(), não funcionarão porque a [segurança em nível de linha](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters.htm) restringe o acesso aos dados.

## Como entender os campos de destino disponíveis

Na caixa de diálogo Adicionar filtro, os campos disponíveis na lista suspensa Campo de destino estão limitados ao tipo de dados do Campo de origem. Por exemplo, se você selecionar um campo de texto para a origem, somente campos de texto ficarão disponíveis como destinos.

Se estiver conectado a uma fonte de dados relacionais, poderá adicionar links de planilha a fontes de dados mesmo se os nomes de campo não forem correspondentes. Por exemplo, se uma fonte de dados tiver um campo Latitude e outra tiver um campo Lat, será possível associar os campos usando as listas suspensas da caixa de diálogo Adicionar filtro. Ao usar uma fonte de dados multidimensional, a planilha de destino deve usar a mesma fonte de dados que a planilha de origem, além de que os nomes de campo de destino devem corresponder. (No Tableau, as fontes de dados multidimensionais são compatíveis apenas com o Windows.)