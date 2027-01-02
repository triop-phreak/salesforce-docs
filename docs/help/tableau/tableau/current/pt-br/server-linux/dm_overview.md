---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb82e8e1b8323a059e1632b494f1c85b59f5e7409ec584f938129c3cf29fc881
title: Sobre Data Management
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6be120b08758807174375da96126a95fefdcf6ecfc0b55153971b4c88dc5177
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre Data Management

**Importante:** a partir de 16 de setembro de 2024, o Dados Management não estará mais disponível como uma opção complementar independente. Os recursos do Data Management só estarão disponíveis se você o adquiriu anteriormente ou se você comprar determinadas edições de licença: Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponível para Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponível para Tableau Server).

Data Management é uma coleção de recursos e funcionalidades que ajudam os clientes a gerenciar conteúdo do Tableau e ativos de dados em seu ambiente Tableau Server ou Tableau Cloud.

A partir do Tableau Server 2019.1 e do Tableau Cloud 2019.3, o Tableau Prep Conductor está disponível para agendar e monitorar fluxos.

A partir do Tableau 2019.3, o Tableau Catalog está incluído no Data Management, disponibilizando uma variedade de recursos adicionais no espaço de gerenciamento de dados.Você pode usar Tableau Catalog para descobrir dados, selecionar ativos de dados, comunicar a qualidade dos dados, executar análises de impacto e rastrear a linhagem dos dados usados no conteúdo do Tableau.

A partir do Tableau 2021.4, mais recursos de governança e segurança foram adicionados ao Data Management: conexões virtuais e políticas de dados.Usando o editor de conexão virtual, você pode criar:

- Conexões virtuais que fornecem um ponto de acesso central compartilhável para dados.
- Políticas de dados para aplicar segurança em nível de linha no nível de conexão.

## Recursos do Data Management

A tabela a seguir lista os recursos do Data Management, incluindo Tableau Catalog, Tableau Prep Conductor, conexões virtuais e políticas de dados.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Recurso</strong></th><th colspan="2">Descrição</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/dm_perms_assets.htm#perms" class="xref">Permissões para metadados</a></td><td colspan="2">O <span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> permite controlar quem pode ver e gerenciar ativos externos e quais metadados são mostrados por meio da linhagem, definindo permissões.</td></tr><tr><td>Experiência de conexão expandida - descoberta de dados</td><td colspan="2">Se você cria na Web ou no <a href="https://help.tableau.com/current/pro/desktop/pt-br/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>, agora você pode procurar e conectar-se aos bancos de dados e tabelas específicos usados pelas fontes de dados publicadas e pastas de trabalho no site do <a href="https://help.tableau.com/current/server/pt-br/creator_connect.htm" target="_blank">Tableau Server</a> ou do <a href="https://help.tableau.com/current/online/pt-br/creator_connect.htm" target="_blank">Tableau Cloud</a>.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/pt-br/search.htm">Pesquisa expandida</a></td><td colspan="2">O <span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> expande a pesquisa para incluir resultados com base em colunas, bancos de dados e tabelas.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/pt-br/tags.htm" target="_blank">Marcar ativos externos</a></td><td colspan="2">Você pode categorizar itens no Tableau Server e no Tableau Cloud com marcas, ajudando os usuários a filtrar ativos externos (bancos de dados, arquivos, tabelas e colunas).</td></tr><tr><td><a href="https://help.tableau.com/current/server/pt-br/datasource_certified.htm" target="_blank">Certificar bancos de dados e tabelas</a></td><td colspan="2">Ajude os usuários a encontrar dados confiáveis que atendam aos padrões definidos, certificando bancos de dados e tabelas.</td></tr><tr><td><a href="https://help.tableau.com/current/server/pt-br/dm_dqw.htm">Definir avisos de qualidade de dados</a></td><td colspan="2">Você pode definir os avisos de qualidade de dados para alertar os usuários sobre problemas de qualidade de dados, como dados obsoletos ou preteridos.</td></tr><tr><td><a href="https://help.tableau.com/current/server/pt-br/dm_lineage.htm" target="_blank">Análise de linhagem e impacto</a></td><td colspan="2">A ferramenta Linhagem rastreia a fonte de dados.Você pode usá-la para analisar o impacto das alterações nos dados, identificar quais usuários podem ser impactados e <a href="https://help.tableau.com/current/server/pt-br/dm_lineage.htm#email" target="_blank">enviar e-mail para os proprietários</a> de uma pasta de trabalho, fonte de dados, fluxo ou contatos de um banco de dados ou tabela sobre as atualizações relacionadas aos dados.  </td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/pt-br/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Detalhes de dados</a></td><td colspan="2">Permita que os usuários entendam melhor uma visualização publicada ao consultar informações sobre os dados utilizados.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm#add-or-edit-descriptions">Adicionar descrições aos ativos</a></td><td colspan="2">Ajude os usuários a encontrar os dados que estão procurando ao adicionar descrições a bancos de dados, tabelas e colunas.</td></tr><tr><td rowspan="3">Recursos do desenvolvedor</td><td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm" target="_blank">Métodos de metadados da REST API do Tableau</a></td><td>Adicionar, atualizar e remover ativos externos programaticamente; e adicionar metadados ao conteúdo do Tableau e ativos externos como descrições.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/pt-br/index.html" target="_blank">API de metadados do Tableau</a></td><td><p>Consulte programaticamente os metadados do conteúdo publicado no Tableau Server ou no Tableau Cloud.Atualize programaticamente determinados metadados usando os <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm" target="_blank">métodos de metadados</a> na API REST do Tableau Server.</p><p>(Observação: o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> requer o <span class="mc-variable Variables.DM_sku variable">Data Management</span> para acessar a API de metadados, mas <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> não.Esse requisito começou com o Tableau Cloud em outubro de 2026.Se você estava usando a API de metadados sem <span class="mc-variable Variables.DM_sku variable">Data Management</span> naquele momento, pode continuar fazendo isso até junho de 2027.)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Explorar e testar consultas em relação ao esquema de API de Metadados usando uma ferramenta interativa no navegador chamada GraphiQL.</p><p>(Observação: o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> requer <span class="mc-variable Variables.DM_sku variable">Data Management</span> para acessar GraphiQL, mas o <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> não.Esse requisito começou com o Tableau Cloud em outubro de 2026.Se você estava usando a API de metadados sem <span class="mc-variable Variables.DM_sku variable">Data Management</span> naquele momento, pode continuar fazendo isso até junho de 2027.)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Recurso | Descrição |
| --- | --- |
| Agendar tarefas de fluxo na ajuda do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_conductor_online_schedule_flow_task.htm) ou [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_conductor_schedule_flow_task.htm). | É possível criar tarefas de fluxo agendadas para executar um fluxo em um momento específico ou regularmente. |
| [Monitorar integridade e desempenho do fluxo](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_monitor_flow.htm) | Configure as notificações por e-mail no site ou no servidor quando ocorrerem falhas de fluxo, visualize e retome as tarefas de fluxo suspensas e visualize os erros e alertas. |
| [Exibições administrativas para fluxos](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_admin_views.htm) | Use as Exibições administrativas para monitorar as atividades relacionadas aos fluxos, ao histórico de desempenho e ao espaço em disco usado no servidor ou no site. |
| REST API do Tableau - [métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) | Agenda fluxos de forma programática. |

### Conexões virtuais e políticas de dados

| Recurso | Descrição |
| --- | --- |
| [Criar uma conexão virtual](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_conn.htm) | Um tipo de conteúdo do Tableau que permite criar uma conexão reutilizável compartilhável com dados selecionados. |
| [Criar uma política de dados para segurança em nível de linha](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_rlspolicy.htm) | Use o editor de conexão virtual para criar políticas de dados com condições de política que aplicam segurança em nível de linha aos dados no nível da conexão. |
| [Testar a segurança em nível de linha com visualização como usuário](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_test_preview.htm) | Teste a política de dados com Visualização como usuário para garantir que os usuários possam ver apenas os próprios dados. |
| [Agendar atualizações de extração para uma conexão virtual](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_extract.htm) | Crie uma agenda de atualização de extração para as tabelas em sua conexão, garantindo que os dados sejam atualizados para qualquer conteúdo que use essa conexão virtual. |

## Outros artigos nesta seção