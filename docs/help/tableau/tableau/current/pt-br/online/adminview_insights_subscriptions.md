---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5ac1640286b6e5d1c80c9c86b77cc445b567b0ad40b2e923ffc7ff3925ddbc0
title: Fonte de dados de assinaturas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5050bab6df155115b3733fd158b325baebbde459c831834793c493f0a72d132d
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Pular para o conteúdo principal](#main-content)

# Fonte de dados de assinaturas

A fonte de dados de Assinaturas fornece detalhes sobre assinaturas no site, incluindo o nome do criador e destinatário, item de conteúdo, status do trabalho e agendas. Os Administradores de site podem usar esses dados para melhorar a experiência de visualização dos usuários que acessam o conteúdo por meio de assinaturas.

A partir de fevereiro de 2024, a fonte de dados Assinaturas inclui informações do Tableau Pulse para seu site. Os campos “Nome do grupo de assinantes” e “LUID do grupo de assinantes” foram incluídos na pasta Usuário. Esses campos exibem o nome do grupo e o LUID quando um usuário segue uma métrica como parte de um grupo.

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: com que frequência os usuários recebem assinaturas?

Use as etapas a seguir para criar uma exibição que exiba com que frequência os usuários recebem assinaturas.

1. Conecte-se às fontes de dados de Assinaturas e Eventos TS.
2. Selecione Dados > Editar Combinar relacionamentos
3. Na caixa de diálogo Combinar relacionamentos, defina a fonte de dados primária como Assinaturase selecione o botão de opções Personalizado.
4. Clique em Adicionar.
5. Na caixa de diálogo Adicionar/Editar mapeamento de campo, mapeie E-mail do assinante para Nome de usuário do ator e clique em OK.
6. Clique em OK para sair da de diálogo Combinar relacionamentos.
7. No painel Dados, arraste E-mail do assinante, Assunto e Último envio em (local) para a divisória Linhas.
8. No painel Dados, arraste Número de assinaturas até a divisória Colunas.
9. Verifique se LUID do item, Tipo de item, e Nome de usuário do agente são os campos de ligação no painel Dados. Se houver links quebrados, clique no ícone próximo ao nome do campo para vincular as duas fontes de dados.
10. No painel Dados, arraste Status de assinatura até Cor no cartão Marcas.

### Exemplo: quais são as métricas Pulse mais populares?

Use as etapas a seguir para criar uma exibição que exiba as métricas mais populares do Tableau Pulse.

1. Conecte-se às fontes de dados de assinaturas.
2. No painel Dados, arraste Tipo de item até a divisória Filtro, e selecione a caixa de seleção Métrica na caixa de diálogo.
3. Arraste LUID do item e Nome do item na divisória Linhas.
4. Arrastar CNT (LUID do usuário assinante) para a divisória Colunas.
5. Na barra de ferramentas, selecione o botão Classificar em ordem decrescente para classificar o eixo X.
    
    **Observação:** a visualização exibe os usuários inscritos individualmente. Para visualizar os usuários inscritos por grupo, utilize os campos “Nome do Grupo de Assinantes” e “LUID do Grupo de Assinantes”.
6. No menu, clique em Análise > Criar campo calculado.
    
    1. Nome:
        
        Is Group Follow
    2. Cálculo:
        
        NOT ISNULL(Subscriber Group LUID)
7. No painel Dados, arraste Grupo de linha (ID de caminho) até Is Group Follow no cartão Marcas.
8. Arraste Nome do grupo de assinantes até Detalhe no cartão Marcas.
    
    > [!TIP]
    > 
    > **Dica:** compreender quais usuários optaram por seguir uma métrica, em vez de serem adicionados por outros, pode ajudar a identificar quais métricas são naturalmente populares.
9. No menu, clique em Análise > Criar campo calculado.
    
    1. Nome:
        
        User Self-Followed
    2. Cálculo:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. No painel Dados, arraste User Self-Followed até Cor no cartão Marcas.

## Faça mais com seus dados

Usando o Tableau Prep, você pode unir Assinaturas com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Participe de assinaturas de eventos TS em "E-mail do assinante = nome de usuário do agente"

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados Assinaturas. Cada linha de dados corresponde a uma combinação de assinatura e destinatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Cadeia de caracteres</td><td>O LUID do item incluído na assinatura</td></tr><tr><td>Item Type</td><td>Cadeia de caracteres</td><td>O tipo de item incluído na assinatura, seja uma pasta de trabalho ou uma exibição.</td></tr><tr><td>Item Name</td><td>Cadeia de caracteres</td><td>Nome de exibição do item incluído na assinatura</td></tr><tr><td>Item Owner Email</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do proprietário do item</td></tr><tr><td>Item Hyperlink</td><td>Cadeia de caracteres</td><td>URL completa do item no site</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Cadeia de caracteres</td><td>A condição para quando as assinaturas são enviadas, Sempre ou Quando os dados estão disponíveis</td></tr><tr><td>Has Image Attached</td><td>Booleano</td><td>Indica se uma imagem está anexada ao e-mail de assinatura</td></tr><tr><td>Has PDF Attached</td><td>Booleano</td><td>Indica se um PDF está anexado ao e-mail de assinatura</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booleano</td><td>Indica se a extração de dados associada à assinatura foi atualizada</td></tr><tr><td>Schedule LUID</td><td>Cadeia de caracteres</td><td>A LUID da agenda</td></tr><tr><td>Schedule Name</td><td>Cadeia de caracteres</td><td>Nome da agenda</td></tr><tr><td>Subject</td><td>Cadeia de caracteres</td><td>O assunto da assinatura</td></tr><tr><td>Subscription LUID</td><td>Cadeia de caracteres</td><td>A LUID da assinatura</td></tr><tr><td>Subscription Status</td><td>Cadeia de caracteres</td><td>Status da assinatura, Ativo ou Suspenso.</td></tr><tr><td>Subscription ID</td><td>Número</td><td>A ID da assinatura</td></tr><tr><td>Created At</td><td>Data-hora</td><td>Data e hora em que a assinatura foi criada em UTC</td></tr><tr><td>Created At (Local)</td><td>Data-hora</td><td>Data e hora em que a assinatura foi criada, ajustadas pelo parâmetro Fuso horário.</td></tr><tr><td>Last Sent</td><td>Data-hora</td><td>Data e hora em que a assinatura foi enviada pela última vez em UTC</td></tr><tr><td>Last Sent (Local)</td><td>Data-hora</td><td>Data e hora em que a assinatura foi enviada pela última vez, ajustadas pelo parâmetro Fuso horário.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do usuário que criou a assinatura</td></tr><tr><td>Created By User LUID</td><td>Cadeia de caracteres</td><td>O LUID do usuário que criou assinatura</td></tr><tr><td>Subscriber Email</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do usuário que recebe a assinatura</td></tr><tr><td>Subscriber User LUID</td><td>Cadeia de caracteres</td><td>O LUID do usuário que recebe a assinatura</td></tr><tr><td>Subscriber Group Name</td><td>Cadeia de caracteres</td><td>Se o usuário estiver seguindo uma métrica como parte de um grupo, o nome do grupo.</td></tr><tr><td>Subscriber Group LUID</td><td>Cadeia de caracteres</td><td>Se o usuário estiver seguindo uma métrica como parte de um grupo, o LUID do grupo.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Cadeia de caracteres</td><td>Dia do mês em que esta agenda será executada</td></tr><tr><td>Day of Week</td><td>Cadeia de caracteres</td><td>Dia da semana em que esta agenda será executada</td></tr><tr><td>Schedule Type</td><td>Cadeia de caracteres</td><td>Indica se a agenda é executada por hora, dia, semana ou mês.</td></tr><tr><td>Minute Interval</td><td>Cadeia de caracteres</td><td>Com que frequência a agenda é executada, em minutos.</td></tr><tr><td>Start At Minute</td><td>Cadeia de caracteres</td><td>Hora do dia em que a agenda será iniciada</td></tr><tr><td>End At Minute</td><td>Cadeia de caracteres</td><td>Hora do dia em que a agenda terminará</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Cadeia de caracteres</td><td>O LUID da tarefa</td></tr><tr><td>Task ID</td><td>Número</td><td>A ID da tarefa</td></tr><tr><td>Task Type</td><td>Cadeia de caracteres</td><td>O tipo de trabalho em segundo plano associado a essa tarefa, como extração, assinatura ou atualização do Bridge.</td></tr><tr><td>Consecutive Failure Count</td><td>Número</td><td>O número de vezes que a tarefa falhou</td></tr><tr><td>Historical Queue Time</td><td>Número</td><td>Tempo que a tarefa passou na fila, em segundos.</td></tr><tr><td>Historical Run Time</td><td>Número</td><td>Tempo necessário para a conclusão da tarefa, em segundos. Não inclui tempo de fila.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez, em UTC</td></tr><tr><td>Number of Recipients</td><td>Número</td><td>Contagem distinta de destinatários</td></tr><tr><td>Number of Subscriptions</td><td>Número</td><td>Contagem distinta de assinaturas</td></tr><tr><td>Timezone</td><td>Cadeia de caracteres</td><td>Especifica o fuso horário para exibição de datas. Este campo representa um valor inteiro usado para determinar o número de horas a serem compensadas do UTC. Não leva em conta os ajustes do Horário de Verão.</td></tr></tbody></table>