---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49d404140fe6fe8d758e827121acb99e0bd247806571f5860ebb6d8825d54885
title: Registro de atividade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/pt-br/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08c671d64bdaa4a11318e7e69ef7f20c0747b2fb0024c2c28381004136a4f1c7
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Registro de atividade

Se você tem Tableau Server com o Advanced Management, os arquivos de registro de atividades são registrados automaticamente para análise e auditoria detalhadas.

Use esses registros para:

- **Visualizar e analisar dados de eventos:** acesse dados detalhados do evento para Tableau Server, capturando informações de conformidade e rastreando atividades em seus sites.Todos os eventos incluem um carimbo de data/hora e o ID da pessoa e, se relevante, do conteúdo afetado.
- **Alterações nas permissões de auditoria:** rastreie e audite alterações de permissões, como adicionar ou remover usuários de um grupo, mover conteúdo entre projetos e alterar explicitamente as permissões de conteúdo.Isso é essencial para implementar controles robustos para fins de conformidade.
- **Complementar Admin Views:** aprimore as informações fornecidas pelo Admin Views para rastrear a atividade do site e as métricas de uso.Você pode integrar dados do Registro de Atividades com ferramentas de monitoramento, como Splunk ou Amazon EventBridge, para consultar campos de registro e responder perguntas como as últimas 10 ações realizadas por um usuário, quem realizou um evento no conteúdo pela última vez e qual foi a última ação no conteúdo.

## Acesso a eventos do Registro de Atividades

Os eventos do Registro de atividade são armazenados nas pastas `vizportal` e `vizqlserver` no disco rígido local.Por padrão, as pastas estão localizadas em `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`.Dentro de cada diretório, você encontrará arquivos chamados `<process name>-cepp-canonical-events_*.log` que registram eventos e operações.

Para obter uma lista completa de eventos do Registro de atividades, consulte [Referência do tipo de evento de site do registro de atividades](https://help.tableau.com/current/server/pt-br/activity_log_schema.htm).

## Outros artigos nesta seção