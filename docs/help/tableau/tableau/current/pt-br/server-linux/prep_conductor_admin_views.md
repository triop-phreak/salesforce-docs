---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 790857e770a9b2d8998a8b415cf03cd12b9a2bc6e05a26460100f3246f144e84
title: Exibições administrativas para fluxos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_admin_views.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b338e383643cc25ba6a6626ccb3686759496f4ae028f4b2623eb303cbe849122
description: Use administrative views to monitor flow activity and performance.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Exibições administrativas para fluxos

As exibições administrativas podem ser usadas para monitorar as atividades relacionadas aos fluxos, histórico de desempenho e o espaço em disco usado. A página **Status** contém uma pasta de trabalho do Tableau incorporada com várias exibições administrativas que podem ser usadas para monitorar diferentes tipos de servidor ou atividade de site.

Para as instalações do **Tableau Server**, instale os drivers do PostgreSQL para poder ver as exibições Administrativas. Para obter mais informações, consulte [Drivers do banco de dados](https://help.tableau.com/current/server-linux/pt-br/dbdriver.htm) (Linux), [Drivers do banco de dados](https://help.tableau.com/current/server/pt-br/dbdriver.htm) (Windows). Os administradores de servidor podem usar essas exibições para ver a atividade no nível do servidor (agregada para todos os sites) ou para um site específico. Somente administradores de servidor podem filtrar por site.

## Quem pode fazer isso?

Os administradores do Tableau Server e administradores do Tableau Site podem exibir e trabalhar com exibições administrativas. Somente administradores de servidor podem filtrar por site.

## Ações por todos os usuários

Use esta exibição para obter uma visão de como os fluxos estão sendo usados. Isso inclui ações como publicar, baixar e executar fluxos. É possível filtrar a exibição por ações, sites e intervalo de tempo. A contagem de Usuários totais mostra o número de usuários que realizaram uma ação. Este valor não é afetado por filtros. A contagem de usuários ativos mostra o número de usuários que estiveram ativos durante o período selecionado e realizaram uma das ações selecionadas.

![Uma visão administrativa mostrando um gráfico de linhas sobre fluxos e como eles estão sendo usados.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_action_allusers.png)

## Ações por usuário específico

Use esta exibição para reunir insights sobre como um usuário individual está trabalhando com fluxos. Você pode filtrar a exibição por nome de usuário, tipo de ação, intervalo de tempo e por site.

![Uma exibição administrativa que mostra como um usuário individual está trabalhando com fluxos.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_action_specificuser.png)

## Ações por usuários recentes

Esta exibição mostra quais usuários estiveram ativos no Tableau Server nas últimas 24 horas.

Isso pode ser útil se você necessita fazer alguma atividade de manutenção no servidor e quer saber quantos e quais usuários isso irá afetar, bem como o que eles estão fazendo.

A exibição **Ativo**, **Recentemente ativo** e **Ocioso** em que os usuários estão atualmente conectados para o Tableau Server.

Para essa exibição, um usuário ativo é aquele que faz uma ação nos últimos 5 minutos, um usuário ativo recente é aquele que fez uma ação por último em 30 minutos e um usuário ocioso é aquele que fez uma ação por último há mais de 30 minutos.

Selecione um usuário para ver somente as ações que o usuário realizou recentemente. Focalize uma ação para ver os detalhes dela.

![Uma exibição administrativa mostra quais usuários de fluxos estiveram ativos no Tableau Server Tableau Cloud nas últimas 24 horas.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_action_recentusers.png)

## Atraso de tarefas no processador em segundo plano

Essa exibição mostra o atraso das tarefas de atualização da extração, assinatura e tarefas de fluxo, ou seja, o período entre quando elas estão agendadas para execução e quando elas realmente serão executadas. Você pode usar a exibição para ajudar a identificar os locais em que o desempenho do servidor pode ser aprimorado ao distribuir as agendas da tarefa e ao otimizar as tarefas.

![Uma exibição administrativa mostrando os tempos de espera de Extração, Assinatura e Fluxo.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_backgrounder_delays.png)

Os possíveis motivos para os atrasos e as formas de reduzi-los incluem o seguinte:

- Muitas tarefas são agendadas para a mesma hora.
    
    Na exibição de exemplo, as tarefas que mostram atrasos longos estão agrupadas na mesma hora do dia, criando picos no tempo de espera. É possível definir o filtro Linha do tempo para um único dia, com o objetivo de visualizar as tarefas por hora e identificar as horas do dia quando muitas tarefas são agendadas ao mesmo tempo. Uma solução seria distribuir as tarefas para horários fora do pico, reduzindo a carga do servidor.
- Outros processos do servidor sendo executados ao mesmo tempo estão consumindo os recursos do servidor ou diminuindo o desempenho.
    
    Monitore a utilização da CPU e da memória pelos processos do servidor para identificar quais estão consumindo mais recursos e, em seguida, ajuste a configuração dos processos no seu servidor.
    
    Para obter mais informações sobre o monitoramento dos processos, consulte [Coletar dados com o Monitor de Desempenho do Windows](https://help.tableau.com/current/server/pt-br/perf_collect_perfmon.htm).

## Tarefas em segundo plano para não extrações

Tarefas em segundo plano são criadas para executar fluxos (agendados e ad hoc). Você pode usar esta exibição para ver quantas tarefas de fluxo foram bem-sucedidas ou falharam neste site. Para obter detalhes sobre uma tarefa, focalize seu ícone.

![Uma exibição administrativa mostra quantas tarefas de fluxo foram bem-sucedidas ou falharam neste site.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_backgrounder_tasks.png)

## Desempenho das execuções de fluxo

Use esta exibição para ver o histórico de desempenho de todos os fluxos de um site. Você pode filtrar por Nome do fluxo, Nome da etapa de saída, Proprietário do fluxo, Tipo de execução (agendada ou Ad Hoc), além da hora em que a execução de fluxo foi iniciada.

![Uma exibição administrativa mostrando o desempenho do fluxo ao longo do tempo. Cada ponto no gráfico corresponde a uma execução de fluxo específica, exibindo o nome do fluxo, a etapa de saída, o proprietário do fluxo, o tipo de execução e os horários de início e término.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_flow_performance.png)

As perguntas que você pode responder usando esta exibição incluem:

- **Quais tarefas de fluxo estão agendadas no momento?** – Para fazer isso, use o filtro Hora de início e selecione o período desejado. Por exemplo, para ver tarefas de fluxo agendadas nas próximas três horas, selecione **Horas** -> **Próximo** -> e digite **3**.
- **Qual é a duração das tarefas de fluxo?** - Para responder isso, clique em uma marca na exibição para ver detalhes, incluindo a duração da tarefa.
- **Quantos fluxos foram executados com ad hoc e quantos foram agendados?** - Para responder isso, use o filtro **Tipo de execução** e selecione **Ad hoc** ou **Agendado**.

Essa exibição também pode mostrar as seguintes informações:

- Os fluxos com a frequência de execução mais alta têm mais marcas.
- Para ver os fluxos que estão atualmente em execução ao mesmo tempo, passe o mouse sobre uma marca que exiba “**Em andamento**” ou “**Pendente"** e selecione “**Manter apenas**” para filtrar todas as execuções de fluxo que estão em execução no momento.
- Para ver os fluxos que estão em execução ao mesmo tempo durante um intervalo de tempo específico, selecione um intervalo para o filtro **Hora de início**. Por exemplo, selecione “**Próximas três horas**” para ver quais fluxos estarão em execução nas próximas três horas.

## Estatísticas para utilização do espaço

Use esta exibição para identificar quais saídas de fluxo estão ocupando mais espaço em disco no servidor. A utilização do espaço em disco é exibida por usuário, projeto e tamanho da saída de fluxo e é arredondada para o número inferior mais próximo:

![Uma exibição administrativa mostra quais saídas de fluxo estão ocupando mais espaço em disco no servidor.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_admin_views_spaceusage.png)

Use o filtro Tamanho mínimo para controlar quais saídas de fluxo são exibidas, baseadas na quantidade de espaço que ocupam. Use o filtro de tipo de objeto para fluxos.

- **Quais usuários usam mais espaço** – Essa seção mostra os usuários proprietários de fluxos (quando filtrados para fluxo) que ocupam mais espaço. Clique em um nome de usuário para filtrar os próximos dois gráficos para tal usuário.
- **Quais projetos usam mais espaço** – Essa seção mostra os projetos com fluxos (quando filtrados para fluxo) que ocupam mais espaço.
- **Quais pastas de trabalho, fonte de dados e fluxos usam mais espaço** - Esta seção mostra os fluxos (quando filtrados para fluxos) que ocupam mais espaço.

## Quem pode fazer isso

- **Administradores do Tableau Server**:
    - Configurar notificações por e-mail no nível do servidor
    - Configurar notificações por e-mail para um site
    - Ver erros
    - Retomar tarefas suspensas
    - Ver alertas
    - Ver status de processos
- **Administradores do site do Tableau**:
    - Configurar notificações por e-mail no nível do site
    - Ver erros
    - Retomar tarefas suspensas
    - Ver alertas
- **Proprietários de fluxo, líderes de projeto e qualquer usuário que tenha permissões para visualizar o fluxo**:
    - Ver erros
    - Retomar tarefas suspensas
    - Ver alertas (proprietários de fluxo)