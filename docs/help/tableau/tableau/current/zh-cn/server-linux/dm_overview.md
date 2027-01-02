---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2902b26bd6f3130bd0667596810d61b52db102a92489de11572a77d0db0d3e23
title: 关于 Data Management
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f20a3d07c1f647943958a972e0f82cd381d1cbc98018874066e8955af97c18a
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 关于 Data Management

**重要信息：**自 2024 年 9 月 16 日起，Data Management 不再作为独立的附加选项提供。仅当您先前购买了 Data Management，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Data Management 功能才可用。

Data Management 是一组特性和功能，可帮助客户在其 Tableau Server 或 Tableau Cloud 环境中管理 Tableau 内容和数据资产。

从 Tableau Server 2019.1 和 Tableau Cloud 2019.3 开始，Tableau Prep Conductor 可用于计划和监视流程。

从 Tableau 2019.3 开始，Data Management 包括了 Tableau Catalog，为您在数据管理空间中提供各种各样的其他功能。您可以使用 Tableau Catalog 来发现数据、呈现数据资产、传达数据质量、执行影响分析，以及跟踪 Tableau 内容中使用的数据的世系。

从 Tableau 2021.4 开始，Data Management 中添加了更多治理和安全功能：虚拟连接和数据策略。使用虚拟连接编辑器，您可以创建：

- 提供可共享的数据中央访问点的虚拟连接。
- 在连接级别应用行级安全性的数据策略。

## Data Management 功能

下表列出了 Data Management 的功能，包括 Tableau Catalog、Tableau Prep Conductor、虚拟连接和数据策略。

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>功能</strong></th><th colspan="2">描述</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/dm_perms_assets.htm#perms" class="xref">元数据权限</a></td><td colspan="2">通过 <span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span>，您可以通过设置权限来控制谁可以查看和管理外部资产，以及通过世系显示哪些元数据。</td></tr><tr><td>扩展的连接体验 - 数据发现</td><td colspan="2">不管是在 Web 上还是在 <a href="https://help.tableau.com/current/pro/desktop/zh-cn/examples_tableauserver.htm" target="_blank">Tableau Desktop</a> 中进行制作 ，您现在都可以搜索并连接到 <a href="https://help.tableau.com/current/server/zh-cn/creator_connect.htm" target="_blank">Tableau Server</a> 或 <a href="https://help.tableau.com/current/online/zh-cn/creator_connect.htm" target="_blank">Tableau Cloud</a> 站点上已发布数据源和工作簿使用的特定数据库和表。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-cn/search.htm">扩展的搜索</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> 扩展搜索以包括基于列、数据库和表的结果。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-cn/tags.htm" target="_blank">标记外部资产</a></td><td colspan="2">您可以使用标记对 Tableau Server 和 Tableau Cloud 上的项进行分类，从而帮助用户筛选外部资产（数据库、文件、表和列）。</td></tr><tr><td><a href="https://help.tableau.com/current/server/zh-cn/datasource_certified.htm" target="_blank">认证数据库和表</a></td><td colspan="2">通过认证数据库和表，帮助用户查找符合您设置的标准的可信数据。</td></tr><tr><td><a href="https://help.tableau.com/current/server/zh-cn/dm_dqw.htm">设置数据质量警告</a></td><td colspan="2">您可以设置警告，将数据质量问题（例如过时或已弃用的数据）告知用户。</td></tr><tr><td><a href="https://help.tableau.com/current/server/zh-cn/dm_lineage.htm" target="_blank">世系和影响分析</a></td><td colspan="2">“世系”工具跟踪数据的来源。您可以使用它分析更改对数据影响，确定哪些用户可能受到影响，并以及<a href="https://help.tableau.com/current/server/zh-cn/dm_lineage.htm#email" target="_blank">通过电子邮件</a>有将关数据相关更新的信息告知工作簿、数据源或流程的所有者，或者数据库或表的联系人。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-cn/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">数据详细信息</a></td><td colspan="2">通过查看有关所用数据的信息，使用户能够更好地了解已发布的可视化项。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm#add-or-edit-descriptions">为资产添加说明</a></td><td colspan="2">向数据库、表和列添加说明，帮助用户查找要查找的数据。</td></tr><tr><td rowspan="3">开发人员资源</td><td><a href="https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_metadata.htm" target="_blank">Tableau REST API 元数据方法</a></td><td>以编程方式添加、更新和移除外部资产；并将其他元数据添加到 Tableau 内容和外部资产（如描述）。</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/zh-cn/index.html" target="_blank">Tableau 元数据 API</a></td><td><p>以编程方式查询发布到 Tableau Server 或 Tableau Cloud 的内容中的元数据。使用 Tableau Server REST API 中的<a href="https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_metadata.htm" target="_blank">元数据方法</a>以编程方式更新某些元数据。</p><p>（注意：<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 需要 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 才能访问元数据 API，但 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 不需要。此要求从 Tableau Cloud 2026 年 10 月版开始。如果您当时在没有 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 的情况下使用元数据 API，您可以继续这样做，直到 2027 年 6 月。）</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/zh-cn/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>使用名为 GraphiQL 的交互式浏览器中工具探索和测试针对元数据 API 架构的查询。</p><p>（注意：<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 需要 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 才能访问 GraphiQL，但 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 不需要。此要求从 Tableau Cloud 2026 年 10 月版开始。如果您当时在没有 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 的情况下使用元数据 API，您可以继续这样做，直到 2027 年 6 月。）</p></td></tr></tbody></table>

### Tableau Prep Conductor

| 功能 | 描述 |
| --- | --- |
| [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/prep_conductor_online_schedule_flow_task.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-cn/prep_conductor_schedule_flow_task.htm) 帮助中的“计划流程任务”。 | 您可以创建计划流程任务，以在特定时间或定期运行流程。 |
| [监视流程运行状况和性能](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_monitor_flow.htm) | 在流失败时在站点或服务器级别设置电子邮件通知，查看和恢复挂起的流程任务，以及查看错误和通知。 |
| [流程的管理视图](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_admin_views.htm) | 使用管理视图，在服务器或站点级别监视与流程、性能历史记录和已用磁盘空间相关的活动。 |
| Tableau REST API - [流程方法](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_flow.htm) | 以编程方式计划流程。 |

### 虚拟连接和数据策略

| 功能 | 描述 |
| --- | --- |
| [创建虚拟连接](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_create_conn.htm) | 一种 Tableau 内容类型，可让您创建到精选数据的可共享、可重用的连接。 |
| [为行级安全性创建数据策略](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_create_rlspolicy.htm) | 使用虚拟连接编辑器创建具有策略条件的数据策略，这些策略条件将行级安全性应用于连接级别的数据。 |
| [使用“以用户身份预览”测试行级安全性](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_test_preview.htm) | 使用“以用户身份预览”测试数据策略，以确保用户只能看到他们的数据。 |
| [为虚拟连接计划数据提取刷新](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_extract.htm) | 为连接中的表创建数据提取刷新计划，确保使用该虚拟连接的任何内容的数据保持最新。 |

## 此部分中的其他文章