---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c79894d0b317008843cd2b7303e969c2bfdd91453d773b34aa61b6cd95b27c2
title: Monitorar a atividade do site
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/to_adminview_section.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3ff984f4200b1b96108b8e1a58e459ddedcf9cfd14155e374cd3bad2ec969ae
description: Monitor site activity with administrative views and Admin Insights.
---
[Pular para o conteúdo principal](#main-content)

# Monitorar a atividade do site

Monitore o uso e a atividade do site com essas exibições administrativas e fontes de dados pré-criadas.

- **Exibições administrativas:** o conjunto de painéis inseridos que você pode acessar na página Status. Mostram informações quase em tempo real sobre o que está acontecendo no seu site. Você pode usá-las para ver atividades no site, mas não pode alterá-las ou assiná-las.

- **Informações administrativas:** as fontes de dados e a pasta de trabalho inicial publicadas no projeto Informações administrativas em seu site. Os dados são atualizados diariamente e podem ser usados para criar painéis de administração personalizados para sua organização.

Para auditar seus dados para segurança ou análise personalizada, obtenha registros de eventos do locatário e do site usando esses recursos adicionais.

- **API REST do Tableau Cloud Manager (TCM):** os métodos de dados da plataforma obtêm registros de eventos do locatário e do site. Os usuários com uma função de administrador de nuvem podem acessar esses eventos usando qualquer cliente capaz de fazer chamadas de API. Para obter mais informações, consulte [Dados da plataforma](https://help.tableau.com/current/api/cloud-manager/pt-br/docs/platform_data.html) na referência da API REST do TCM.
- **Registro de atividade:** o registro de atividade envia registros de eventos do site para um bucket do Amazon Simple Storage Service (S3) para análise. Para usar o registro de atividades, você deve ter uma conta do Amazon Web Services (AWS), um bucket do Amazon S3 para receber dados e uma chave do serviço de gerenciamento de chaves (KMS) do AWS. Para obter mais informações, consulte [Registro de atividade](https://help.tableau.com/v0.0/online/pt-br/activity_log_overview.htm).

## Outros artigos nesta seção