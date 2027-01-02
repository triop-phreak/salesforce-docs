---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd904bcc0af640e4324bd6ebc3db5e7690ec58a44f05a4062043d5a2fd73ebd5
title: 许可 Data Management
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45a4029d0f1ab863b33ca8e9b021ff19c5a99859627f7530907d53911abdc0af
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 许可 Data Management

**重要信息：**自 2024 年 9 月 16 日起，Data Management 不再作为独立的附加选项提供。仅当您先前购买了 Data Management，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Data Management 功能才可用。

Data Management 包括 Tableau Catalog、Tableau Prep Conductor、虚拟连接和数据策略。它包含在以下版本中。

- **Tableau Server：**Enterprise、Server+
- **Tableau Cloud：**Enterprise、Cloud+、Tableau+ Bundle

请与客户经理联系（或转到 Tableau [定价](https://www.tableau.com/zh-cn/pricing/teams-orgs)页面）了解详细信息。

只能在已许可的 Tableau Server 部署上激活 Data Management。部署包括许可的生产 Tableau Server 安装和许可的非生产 Tableau Server 安装（支持生产安装）。有关部署的详细信息，请参见 [EULA 文档](http://www.tableau.com/legal/Documentation)。

## Tableau Prep Conductor

当您购买 Enterprise 或 Server+ 许可证时，必须在 Tableau Server 上启用 Prep Conductor。有关详细信息，请参见[在 Tableau Server 上启用和配置 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_config_server_overview.htm)。

- 当 Data Management 处于活动状态并已启用时，您可以在 Tableau Server 或 Tableau Cloud 中计划流程，以及监视流程。
- 如果 Data Management 已移除或停用，或者 Data Management 已过期，则用于计划流程的功能将被禁用。
- 如果 Tableau Server 或 Tableau Cloud 许可证仍然处于活动状态且有效，则可以使用 Tableau Server REST API 下载流程。有关详细信息，请参见[流程方法](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_flow.htm)。

## Tableau Catalog

购买 Enterprise 或 Server+ 许可证后，必须在 Tableau Server 上启用 Catalog。有关详细信息，请参见[启用 Tableau Catalog](https://help.tableau.com/current/server-linux/zh-cn/dm_catalog_enable.htm)。

当 Data Management 处于活动状态并已启用时，您可以使用 Tableau Catalog 来发现数据、呈现数据资产、执行影响分析，以及跟踪 Tableau 内容中使用的数据的世系。

如果 Data Management 已移除、停用或过期，信息将保留在服务器上。特定于 Tableau Catalog 的信息随后可使用 Tableau 元数据 API 访问；它不再出现在产品中。所有新的 Tableau Catalog 信息（例如，表描述、数据质量警告、列描述）的写入 API 将被禁用。您仍可以使用元数据 API 读取信息，但无法在产品中对表和数据库的权限进行显式管理。有关详细信息，请参见[元数据 API](https://help.tableau.com/current/api/metadata_api/zh-cn/index.html)。

## 虚拟连接和数据策略

当您购买 Enterprise 或 Server+ 许可证时，会在 Tableau Server 上自动启用虚拟连接和数据策略。

- 当 Data Management 处于活动状态并启用后，您可以使用虚拟连接创建可共享资源，提供数据的中央访问点。您还可以创建数据策略，使您能够使用集中的行级安全性为用户筛选数据。
- 如果 Data Management 已移除、停用或许可证过期，信息将保留在服务器上，但无法访问。
- 重新激活 Data Management 后，信息将在服务器上恢复并变得可访问。

## Data Management 许可的工作方式

Tableau Server 部署可以基于用户或基于内核，具体情况取决于您购买的许可证。

### 基于用户

基于用户的许可证指标允许您在群集中的一台计算机上或多台计算机上部署 Tableau Server。访问 Tableau Server 的每个用户都必须获得许可。管理员添加用户并为其授予许可。您添加到 Tableau Server 的第一个 Creator 或 Explorer 产品密钥将激活 Tableau Server，并且将被服务器管理员使用。

Data Management 产品密钥在部署级别启用附带的功能，并且将为已获得 Tableau Server 许可的所有用户授予这些功能的许可。

### 基于内核

基于内核的许可证指标不会限制 Tableau Server 中的用户帐户数。作为替代，许可证会指定您可在其上运行 Tableau Server 的计算机内核的最大数量。

**注意**：如果您购买并使用基于内核的许可，则必须将 Data Management 产品密钥和资源内核产品密钥应用于 Tableau 部署。第一个密钥允许通过 Tableau Prep Conductor 在 Tableau Server 上运行流程，第二个密钥为 Tableau Prep Conductor 节点添加其他内核。所有产品密钥均通过[客户门户](http://customer.tableau.com/)提供。

通常，所有计算机中的内核总数不应超过 Tableau Server 许可证允许的总数。在 Tableau Server 部署上激活 Data Management 产品密钥时，它包含特定数量的 Tableau Prep Conductor 内核。在这种情况下，所有计算机中的内核总数不应超过 Tableau Server 许可证和 Data Management 许可证一起允许的总数。

在本主题中，我们将通过 Tableau Server 许可证许可的内核数称为 Tableau Server 内核数，并将通过 Data Management 许可的内核数称为 Tableau Prep Conductor 内核数。

下面是适用于基于内核的指标中的许可应用方式的一些概念：

- 一个节点按其中一种类型授予许可— Tableau Server 内核数或 Tableau Prep Conductor 内核数。
- Tableau Prep Conductor 内核数适用于专用于运行 Tableau Prep Conductor 的任何节点，以及该节点上的后台程序设置为仅运行流程后台作业的情况。在这种情况下，此节点上的内核总数不能超过 Data Management 许可证允许的内核数。如果此节点上启用了除 Tableau Prep Conductor、后台程序和数据引擎外的任何其他许可进程，则此节点将需要并使用 Tableau Server 内核许可证。
- 如上所述，后台程序节点角色也会影响节点使用的许可证。举例来说，如果后台程序节点角色设置为运行所有类型的作业（这是默认值），则此节点将通过 Tableau Server 内核获得许可。有关节点角色的详细信息，请参见 [Tableau Server 上的节点角色](https://help.tableau.com/current/server/zh-cn/server_node_roles.htm)。
    
    请参见下表和决策流程，了解节点的许可方式。
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>如果节点...</b></td><td><b>节点上的内核计入...</b></td><td><b>节点使用以下方式获得许可...</b></td></tr><tr><td><p>启用了以下进程之一：</p><ul><li>应用程序服务器</li><li>后台程序（节点角色设置为运行所有作业）</li><li>文件存储</li><li>Data Server</li><li>VizQL Server</li></ul></td><td>Tableau Server 内核的总数。</td><td>Tableau Server 内核。</td></tr><tr><td><p>仅启用以下进程：</p><ul><li>Tableau Prep Conductor</li><li>后台程序（节点角色设置为仅运行流程）</li><li>数据引擎</li></ul></td><td><p>通过 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 购买的 Tableau Prep 内核总数。</p><p class="note"><b>注意：</b>如果没有 Tableau Prep Conductor 内核，但有 Tableau Server 内核，则使用 Tableau Server 内核。</p></td><td><p><span class="mc-variable Variables.DM_sku variable">Data Management</span> 中包括 Tableau Prep 内核。</p><p class="note"><b>注意：</b>如果没有 Tableau Prep Conductor 内核，但有 Tableau Server 内核，则使用 Tableau Server 内核。</p></td></tr></tbody></table>

![许可决策流程](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_licensing_flow_chart.png)

有关许可进程的详细信息，请参见 [Tableau Server 进程](https://help.tableau.com/current/server/zh-cn/processes.htm)。

若要了解有关 Tableau Server 许可的详细信息，请参见 [Tableau Server 许可概述](https://help.tableau.com/current/server/zh-cn/license_server_overview.htm)。