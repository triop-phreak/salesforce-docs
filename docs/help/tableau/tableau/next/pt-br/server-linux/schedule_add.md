---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 271ffc7115e795decf7709dd031a3c21c06f48737f36c03b9d75419cf370d22f
title: Atualizar dados em uma agenda
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c831fd5d7e3c7edc71a08c5d577812e9969f932f76e8af64c45aeefad2b5619
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Atualizar dados em uma agenda

Você pode agendar tarefas de atualização para as fontes de dados de extração publicadas e para as pastas de trabalho publicadas que se conectam às extrações.Novas agendas podem ser criadas pelos Administradores do Tableau Server na página Agendas.Para obter mais informações, consulte [Criar ou modificar uma agenda](https://help.tableau.com/v0.0/server-linux/pt-br/schedule_manage_create.htm).

Para obter informações sobre como atualizar as saídas de fluxo, consulte [](https://help.tableau.com/current/server/pt-br/prep_conductor_schedule_flow_task.htm)[Agendar tarefas de fluxo](https://help.tableau.com/v0.0/server-linux/pt-br/prep_conductor_schedule_flow_task.htm).

Para evitar atualizações agendadas desnecessárias, considere oferecer aos usuários a capacidade de permissão para atualizar uma extração sob demanda.Para obter mais informações, consulte [Atualizar extrações](https://help.tableau.com/current/server/pt-br/permissions_capabilities.htm) para pastas de trabalho ou fontes de dados.

1. Quando estiver conectado ao Tableau Server, selecione Explorar no painel de navegação esquerdo e, dependendo do tipo de conteúdo que deseja atualizar, selecione Todas as pastas de trabalho ou Todas as fontes de dados no menu suspenso.
2. Marque a caixa de seleção da pasta de trabalho ou da fonte de dados que deseja atualizar e, em seguida, selecione Ações > Atualizar extrações.
3. Na caixa de diálogo Criar extração, selecione a guia Recomendado e conclua as seguintes etapas:
    
    1. Selecione o agendamento desejado.
    2. Se disponível, especifique se você deseja uma atualização completa ou incremental.
        
        Uma atualização completa é realizada por padrão.A atualização incremental estará disponível somente se tiver sido configurada no Tableau Desktop ou na criação da Web em Tableau Server antes da publicação da extração.Para obter mais informações, consulte [Atualizar extrações](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm) na Ajuda do Tableau.
    3. Clique no botão Agendar atualização.
        
        ![Uma caixa de diálogo para agendar atualizações de extração.](/tableau/next/pt-br/server-linux/pt-br/Img/schedule_add1.png)