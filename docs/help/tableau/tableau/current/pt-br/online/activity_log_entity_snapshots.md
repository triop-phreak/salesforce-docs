---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0364192367b5c11214e7627af297be536eed8d9374c8d5a1c7dd13b39eb17163
title: Usar instantâneos de entidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/pt-br/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90262c4c57e02f7bc8a38ec412ba909d8a95d23fbe547c24eef7f50c4efa3e16
description: Os instantâneos de entidade fornecem aos administradores de nuvem um registro tabular do conteúdo, dos usuários e dos relacionamentos que compõem seu site
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Usar instantâneos de entidade

Os instantâneos de entidade fornecem aos administradores de nuvem um registro tabular do conteúdo, dos usuários e dos relacionamentos que compõem seu site. Enquanto os registros de eventos padrão mostram o que ocorreu em um momento específico, os instantâneos de entidade capturam o estado completo de tudo que existia naquele momento. Os instantâneos de entidades estão disponíveis apenas por meio da API REST do Tableau Cloud Manager (TCM), não por meio da integração do Registro de atividade com o S3.

Com os instantâneos de entidade, você pode monitorar e otimizar sua implantação, automatizar o gerenciamento de conteúdo e garantir que seu site atenda aos requisitos de segurança e conformidade.

## Antes de começar

- Você deve ter uma licença do Tableau Enterprise ou Tableau+.
- Você deve ter a função de administrador de nuvem no TCM.
- É necessário configurar um token de acesso pessoal (PAT) ou token de acesso unificado (UAT) para autenticar suas sessões de API REST do TCM.

## Comparação entre instantâneos de entidade e registros de eventos

Instantâneos de entidade e registros de eventos são ferramentas administrativas valiosas, mas têm propósitos diferentes. Para determinar qual tipo de dados se adapta ao seu caso de uso, considere o seguinte:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Instantâneos da entidade</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Registros de eventos</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Finalidade</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Captura o estado completo de conteúdo do site, usuários e relações em um momento específico.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Captura ações e atividades em locatários e sites conforme elas ocorrem.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Frequência de atualização</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A cada 60 minutos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (padrão): 1 dia</p><p>Advanced Management, Tableau Enterprise e Tableau+: menos de 15 minutos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Retenção de dados</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 dias</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (padrão): 14 dias</p><p>Advanced Management, Tableau Enterprise, e Tableau+: até 365 dias</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Formato</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Conjuntos de dados tabulares entregues como arquivos Parquet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Registros de eventos semiestruturados entregues como arquivos de texto JSON</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Access</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">API REST do Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">API REST do Tableau Cloud Manager ou Amazon S3</td></tr></tbody></table>

## Recuperar instantâneos da entidade

Para recuperar instantâneos da entidade, use os métodos de dados da plataforma `List entity snapshots for site` e `Get entity snapshots for site` na API REST do Tableau Cloud Manager. Para obter mais informações, consulte [Dados da plataforma](https://help.tableau.com/current/api/cloud-manager/pt-br/docs/platform_data.html).

O processo de recuperação envolve estas etapas:

1. Autenticar a sessão usando um PAT ou UAT.
2. Identificar o LUID do seu site (identificador exclusivo local).
3. Gerar URLs de download para os arquivos de instantâneos.

## Entender o esquema de instantâneos

Cada download de instantâneo contém um conjunto de tabelas, onde cada tabela representa um tipo específico de entidade no seu site, como pastas de trabalho, usuários ou projetos. Para entender os atributos disponíveis em cada tabela, revise as definições do esquema antes de criar integrações ou painéis. Para obter uma lista completa de tabelas de instantâneos da entidade, consulte [Referência de instantâneos da entidade](https://help.tableau.com/current/online/pt-br/activity_log_entity_snapshots_reference.htm).

## Integrar dados de instantâneos

Depois de baixar os arquivos de instantâneos, conclua estas etapas para armazenar e integrar os dados aos seus fluxos de trabalho. Também é possível automatizar esse processo usando o [Carregador de dados do Tableau Cloud Platform](https://github.com/tableau/tabcloud_platform_data_loader), uma ferramenta de código aberto disponível no GitHub.

1. **Copiar para armazenamento centralizado**: faça upload de seus arquivos para um repositório em nuvem, como Amazon S3, Azure ou Google Cloud Storage. Se preferir, você também poderá usar o armazenamento de arquivos local.
2. **Importar para data warehouses**: importe os dados para data warehouses, como Snowflake, Amazon Redshift ou Google BigQuery.
3. **Criar painéis de monitoramento**: combine os dados de instantâneos históricos com eventos do Registro de atividade no Tableau ou outras ferramentas analíticas para criar painéis de conformidade e desempenho do site. Esses painéis também podem ser compartilhados com não administradores por meio da segurança em nível de linha.

Os instantâneos da entidade são atualizados a cada 60 minutos e são retidos por 14 dias. Para frequência de atualização e retenção de dados para eventos do Registro de atividade, consulte [Frequência de atualização de eventos e retenção de dados](https://help.tableau.com/current/online/pt-br/activity_log_overview.htm#update-frequency-and-data-retention).