---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07596efbe16018bf7b2c589bb150898364c516e9e0e58a517bbfd58c920758e5
title: Configurar desempenho da pasta de trabalho após uma atualização agendada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/perf_workbook_scheduled_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/perf_workbook_scheduled_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9405b9b6d0956c7111b284f1291c8dfa31fb2fda617afceb9f9294ac9d2d1d31
description: Configure workbook caching to improve load times after a scheduled extract refresh.
---
[Pular para o conteúdo principal](#main-content)

# Configurar desempenho da pasta de trabalho após uma atualização agendada

Para melhorar os tempos de carregamento de pastas de trabalho, o Tableau Server armazena em cache os resultados de consultas incluídas nas pastas de trabalho. Na maioria das pastas de trabalho, os resultados de consulta são computados e armazenados em cache quando são visualizados pela primeira vez por um usuário no Tableau Server. Porém, nas pastas de trabalho que se conectam a extrações de dados, o Tableau Server pode computar novamente os resultados de consulta quando são realizadas as tarefas de atualização de extrações correspondentes. Isso reduz o tempo de carregamento dessas pastas de trabalho quando são visualizadas pela primeira vez. Dessa forma, essa opção é ativada por padrão em pastas de trabalho visualizadas recentemente.

> [!IMPORTANT]
> 
> **Importante!** O aquecimento do cache de consulta externa estará obsoleto na versão 2023.1. Para melhorar os tempos de carregamento de exibição de pastas de trabalho do Tableau Server, você deve permitir a aceleração de exibição em seu site. Para obter mais informações, consulte [Aceleração de exibição](https://help.tableau.com/current/server/pt-br/data_acceleration.htm).

## Determinar o impacto do desempenho

Embora esta opção reduza o tempo de carregamento inicial de pastas de trabalho, computar novamente os resultados de pesquisa também aumenta o carregamento no Tableau Server. Caso a instalação do Tableau Server já tenha restrições de desempenho, desative esta opção ou diminua o limite de cache da pasta de trabalho.

Estes são alguns motivos possíveis para desativar a opção ou diminuir o limite:

- A exibição administrativa [Tarefas em segundo plano para não extrações](https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd_nonextract.htm) mostra muitos trabalhos com longo tempo de execução na categoria Aquecer cache de consulta externa em alteração de dados.
- A exibição administrativa [Atraso de tarefas em segundo plano](https://help.tableau.com/current/server-linux/pt-br/adminview_background_task_delay.htm) mostra longos atrasos.
- O consumo de memória e CPU para processos de processador em segundo plano é sempre alto.

No entanto, observe que esta é apenas uma das opções que afeta o desempenho de tarefas em segundo plano. Para obter mais informações sobre o desempenho, consulte [Desempenho](https://help.tableau.com/current/server-linux/pt-br/perf_toc.htm).

## Desativar o cache da pasta de trabalho no servidor

Para diminuir a carga no Tableau Server, desative o cache da pasta de trabalho após uma atualização agendada no nível do servidor. Se você desativar essa opção, o Tableau Server armazenará em cache os resultados de consulta de pastas de trabalho na primeira visualização das pastas de trabalho.

Use a seguinte opção do tsm configuration set para desativar o cache de pasta de trabalho após uma atualização agendada:

backgrounder.externalquerycachewarmup.enabled

Para obter mais informações sobre como usar e aplicar as opções do tms set, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

## Desativar o cache de pasta de trabalho em um site

Também é possível desativar o cache de pasta de trabalho após uma atualização agendada de um site individual. Por exemplo, você poderá fazer isso se houver um determinado site com muitas pastas de trabalho lentas que aumentam o carregamento no servidor.

1. Selecione o site do qual deseja desativar o cache de pasta de trabalho na lista suspensa de sites.
2. Clique em Configurações.
3. Na seção Desempenho da pasta de trabalho após uma atualização agendada, desmarque a caixa de seleção.

**Observação**: embora esta opção esteja disponível nas configurações de um site individual, você deve ter permissões de administrador de servidor para visualizá-la.

## Configurar o limite de cache da pasta de trabalho

O Tableau Server computa novamente os resultados de consulta apenas para pastas de trabalho que têm tarefas de atualização agendada e que foram visualizadas recentemente.

É possível aumentar ou diminuir o número de pastas de trabalho que estão armazenadas em cache após uma atualização agendada com a opção do tsm configuration set a seguir:

backgrounder.externalquerycachewarmup.view\_threshold

Por padrão, o limite é definido como 2.0. O limite é igual ao número de visualizações que uma pasta de trabalho recebeu nos últimos sete dias, dividido pelo número de atualizações agendadas nos próximos sete dias. (Se uma pasta de trabalho não foi visualizada nos últimos sete dias, provavelmente não será visualizada em breve. Por isso, o Tableau Server não usa recursos que computam novamente as consultas da pasta de trabalho.)