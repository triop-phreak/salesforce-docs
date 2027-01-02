---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5219eda47eb2681fb8dfab32b6e2083caf56948d23f20b0e18f8ea9f2334db8
title: Painel do processador em segundo plano
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b76598fe83c8cd994b0f1ad17c109c49e3ff6d9c295b6199730afd60156be94
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[Pular para o conteúdo principal](#main-content)

# Painel do processador em segundo plano

A exibição **Painel do processador em segundo plano** é uma visão geral dos trabalhos em segundo plano. Usando essa exibição, você pode encontrar mais informações sobre:

- O tempo de execução dos trabalhos.
- Quando o processador em segundo plano está ocupado ou sobrecarregado.
- Trabalhos que foram concluídos com sucesso, que apresentaram falha ou que foram cancelados.

Observação: esta exibição não inclui trabalhos de execução de fluxo.

> [!IMPORTANT]
> 
> Nas versões anteriores do Tableau Server, as exibições administrativas eram exibidas na mesma pasta de trabalho, em guias separadas. No entanto, as duas novas exibições administrativas são exibidas como pastas de trabalho separadas e não fazem parte da pasta de trabalho da exibição administrativa existente. Navegue até as novas exibições administrativas da página Servidor ou Status do site:  
> ![Página de status do site no Tableau Cloud com uma lista de opções de status do site, incluindo painel de informações básicas, estatísticas de conteúdo não utilizado e uso de licença baseado em login.](/tableau/current/pt-br/server-linux/pt-br/Img/new-admin-views-nav.png)

## Resumo e filtros

![Um painel inclui um gráfico de linhas de série temporal da duração de cada tarefa do processador de segundo plano nos últimos 31 dias, complementado por um segundo gráfico exibindo um histograma dos tempos totais de execução da tarefa.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard.png)

**A** - Na parte superior, há um gráfico de resumo que informa o número de trabalhos que foram realizados com sucesso, que apresentaram falha ou que foram cancelados. Você pode clicar nas seções do gráfico de barras para filtrar as informações por status de trabalho. Este filtro é aplicado a toda a exibição e as informações mostradas incluem apenas os trabalhos com o status de trabalho selecionado.

**B** - Você pode encontrar outras opções de filtro clicando no ícone de filtro. O painel Filtro será exibido e permitirá filtrar por **Tipo de tarefa**, **Trabalho executado em**, **Site**, **Projeto**, **Proprietário do conteúdo**, **Agenda** e **ID do processador em segundo plano**. A ID de processador em segundo plano é exclusiva para um processo do Processador em segundo plano. Você pode usá-la para ver as informações sobre o trabalho realizado por cada processo do Processador em segundo plano. Ao selecionar um ou mais desses filtros, eles são aplicados a toda a exibição.

![Uma caixa de diálogo Filtros do painel.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard-filters.png)

## Detalhes

O Painel do processador em segundo plano tem quatro seções e cada uma mostra informações diferentes sobre os trabalhos. Cada uma dessas seções tem mais filtros no menu suspenso que podem ser aplicados a essa seção específica.

1. **A seção na parte superior esquerda** fornece as informações sobre os trabalhos com o status de trabalho selecionado ou os filtros selecionados usando o painel Filtro. Se nenhuma opção for selecionada, todos os trabalhos serão incluídos.
    
    As informações exibidas também variam de acordo com a seleção por meio do menu suspenso:
    
    1. **Tempo total de execução**: mostra o tempo total de execução de todos os trabalhos com o status de trabalho selecionado e os outros filtros selecionados.
        
        Por exemplo, se você selecionou Status de trabalho: falha e Tipo de tarefa: assinaturas, o gráfico mostrará todos os trabalhos de assinatura que apresentaram falha.
    2. **Número de trabalhos**: mostra o número de trabalhos executados para o status de trabalho selecionado e outros filtros selecionados.
    3. **Atraso máximo**: mostra quanto tempo os trabalhos ficaram em fila antes da execução.
    
    ![Um gráfico de linhas que exibe o atraso máximo de trabalhos ao longo do tempo.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **A seção na parte superior direita** informa se o Processador em segundo plano está ocupado ou sobrecarregado em determinado dia e hora. No entanto, as informações exibidas dependem das seleções de filtro para o status de trabalho e outras opções no painel Filtro.
    
    ![Um mapa de variação que representa visualmente o tempo que cada tarefa leva para ser executada ao longo da semana.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    Se você clicar no ícone de informações na parte superior direita dessa seção, uma legenda da cor será exibida.
    
    - As variações na cor azul estão correlacionadas ao número de trabalhos em execução nesse período. Quanto mais escuro o azul, mais trabalhos estão sendo executados.
    - As variações na cor laranja estão correlacionadas ao tempo em fila. Quanto mais escuro o laranja, maior o tempo em fila.
    - Usando ambas as métricas, é possível identificar quando o processador em segundo plano está ocupado (azul escuro) ou sobrecarregado (laranja escuro).
    
    ![Um mapa de cores de duas variáveis que ilustra a correlação entre tempos de fila e trabalhos em segundo plano em execução.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **A seção na parte inferior esquerda** fornece as informações do tempo de execução sobre os trabalhos com o status de trabalho selecionado ou os filtros selecionados usando o painel Filtro. Se nenhuma opção for selecionada, todos os trabalhos serão incluídos. Selecione as marcas nas seções superiores para preencher esta seção com detalhes do conteúdo selecionado.
    
    ![Gráfico de barras com tempo total de execução para cada trabalho por título.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    As seleções do menu suspenso fornecem mais opções e as informações exibidas mudam de acordo:
    
    - Quando **Título** é selecionado, são exibidas as informações do tempo de execução para cada trabalho.
    - Quando **Projeto** é selecionado, é exibido o tempo total de execução para cada projeto.
    - Quando **Criador do trabalho** é selecionado, é exibido o tempo total de execução para trabalhos criados por um usuário específico.
    - Quando **Site** é selecionado, é exibido o tempo total de execução para trabalhos nesse site específico.
    - Quando **Agenda** é selecionada, é exibido o tempo total de execução para trabalhos que usam essa agenda específica.
4. **A seção na parte inferior direita** informa o tempo de execução para cada trabalho.
    
    ![Um gráfico de caixa mostrando a distribuição da duração do trabalho por trabalho.](/tableau/current/pt-br/server-linux/pt-br/Img/admin-view-backgrounder-dashboard-botton-right-section.png)