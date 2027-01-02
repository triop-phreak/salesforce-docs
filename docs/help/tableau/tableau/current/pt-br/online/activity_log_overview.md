---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 060b3f4bbeeddb72a83bfc938dfc3a51fbc648b09c4215f07705f3a356344431
title: Registro de atividade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/pt-br/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 545d4163961b664f8371015416eaddd5ff52c3eb2a8ed3dfe970bb2b921d9885
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Registro de atividade

> [!TIP]
> 
> **Importante:** entre 16 e 31 de março de 2026, o recurso Registro de atividade no Tableau Cloud migrou para o Hyperforce.Para obter detalhes sobre as atualizações de política necessárias e novas estruturas de pastas, consulte [Sobre a migração do Hyperforce](https://help.tableau.com/current/online/pt-br/activity_log_setup.htm#hyperforce-migration).

O Tableau Cloud mostra registros de eventos para atividade do locatário e do site como arquivos de texto JSON.A edição da licença determina como você pode acessar os registros, com que frequência eles são atualizados e por quanto tempo os dados são mantidos.Para obter mais informações, consulte [Frequência de atualização de eventos e retenção de dados](#update-frequency-and-data-retention).

Use esses registros para:

- **Visualizar e analisar dados de eventos:** acesse dados detalhados do evento para Tableau Cloud, capturando informações de conformidade e rastreando atividades em seus locatários e sites.Todos os eventos incluem um carimbo de data/hora e o ID da pessoa e, se relevante, do conteúdo afetado.
- **Alterações nas permissões de auditoria:** rastreie e audite alterações de permissões, como adicionar ou remover usuários de um grupo, mover conteúdo entre projetos e alterar explicitamente as permissões de conteúdo.Isso é essencial para implementar controles robustos para fins de conformidade.
- **Complementar Informações administrativas:** aprimore as informações fornecidas por Informações administrativas e Admin Views para rastrear a atividade do site e as métricas de uso.Você pode integrar dados do Registro de Atividades com ferramentas de monitoramento, como Splunk ou Amazon EventBridge, para consultar campos de registro e responder perguntas como as últimas 10 ações realizadas por um usuário, quem realizou um evento no conteúdo pela última vez e qual foi a última ação no conteúdo.Os dados do Registro de Atividades também podem ser importados para data warehouses na nuvem para análise, como Snowflake, Data Bridge e Google BigQuery.

Se você tiver uma licença do Tableau Enterprise ou Tableau+, também poderá acessar instantâneos de entidades por meio da API REST do Tableau Cloud Manager.Eles são um tipo de dados separado que captura o estado completo de conteúdo, usuários e relacionamentos do seu site em um determinado momento.Os instantâneos de entidades não estão disponíveis por meio da integração do Registro de atividades com o S3.Para obter mais informações, consulte [Usar instantâneos de entidade](https://help.tableau.com/current/online/pt-br/activity_log_entity_snapshots.htm).

## Acesso a eventos do Registro de Atividades

Antes de pular para o Registro de atividades, é importante entender os diferentes tipos de eventos no Tableau Cloud e como acessá-los.

### Eventos para locatários

Os eventos para locatários registram alterações que ocorrem no Tableau Cloud Manager (TCM).Esses eventos incluem atividades, como atribuir funções de site de usuário, alterar limites de capacidade de funções de site e monitorar o consumo de licenças em sites.Usuários com a função de Administrador da nuvem podem obter eventos do locatário usando os métodos de dados da plataforma na API REST do TCM.Para obter mais informações, consulte [Dados da plataforma](https://help.tableau.com/current/api/cloud-manager/pt-br/docs/platform_data.html) na referência da API REST do TCM.

Para obter uma lista completa de eventos do locatário, consulte [Referência do tipo de evento de locatário do registro de atividades](https://help.tableau.com/current/online/pt-br/activity_log_tenant_schema.htm).

### Eventos do site

Os eventos do site registram alterações que ocorrem nos sites do Tableau.Esses eventos incluem atividades, como logons bem-sucedidos e malsucedidos, alterações de permissão e interações do usuário com o conteúdo.

Você pode obter eventos de site de duas maneiras:

- **TCM API REST:** use os métodos de dados da plataforma.Você deve ser um Administrador de nuvem para usar essa API.Para obter mais informações, consulte [Dados da plataforma](https://help.tableau.com/current/api/cloud-manager/pt-br/docs/platform_data.html) na referência da API REST do TCM.
- **Amazon S3:** configure o Registro de atividade para enviar dados de registro ao bucket do Amazon Simple Storage Service (S3) para análise.Para obter mais informações, consulte [Configurar registro de atividades](https://help.tableau.com/current/online/pt-br/activity_log_setup.htm).

Para obter uma lista completa de eventos do site, consulte [Referência do tipo de evento de site do registro de atividades](https://help.tableau.com/current/online/pt-br/activity_log_schema.htm).

## Frequência de atualização de eventos e retenção de dados

Dependendo da edição da sua licença, há valores diferentes para frequência de atualização do registro e retenção de dados.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (padrão)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise e Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Método de acesso</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API REST do Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>API REST do Tableau Cloud Manager</p><p>Bucket do Amazon S3 gerenciado pelo cliente</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Frequência de atualização</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 dia*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Menos de 15 minutos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Retenção de dados</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 dias</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 dias</p><ul><li><p>A retenção de dados para métodos de dados da plataforma da API REST do TCM começou em 2 de dezembro de 2025.Se você atualizar de uma edição de licença do Tableau para uma licença Enterprise ou Tableau+, terá acesso a até 365 dias de dados históricos.</p></li><li><p>A retenção de dados para Amazon S3 é determinada com base na configuração do ciclo de vida do S3 do seu bucket.Para obter mais informações, consulte <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Definição de uma configuração do ciclo de vida S3 em um bucket</a> na Ajuda da AWS.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Observação:** os registros são agrupados todos os dias e, normalmente, chegam algumas horas após a meia-noite com as atividades do dia anterior.O tempo de disponibilidade é baseado no fuso horário local do pod do seu site.Por exemplo, um site hospedado em prod-useast-a veria registros disponíveis com base no horário da Costa Leste dos EUA.

## Outros artigos nesta seção