---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 678accefa487087d8f78c493c106de0e5f076575f2bfd724625e025f48792005
title: 了解许可证模式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/zh-cn/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e92c154c08cd7d56869f4887f192ff210c5b0f0b166ebca5feee4f4d4d9f91d
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[跳转到主要内容](#main-content)

# 了解许可证模式

本主题介绍不同的许可模式和可能与之关联的产品密钥和订阅。在 [Tableau 客户门户](http://customer.tableausoftware.com/)中可以找到产品密钥和订阅在 Tableau Cloud 中的表示形式的有用视图。

使用 Tableau 客户门户 ( Tableau Desktop 和 Tableau Prep Builder) 查看产品密钥时，请注意特定于产品的前缀。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>产品密钥前缀</td><td>描述</td></tr><tr><td>TC</td><td>Tableau Creator 产品密钥，可用于激活或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 和 <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>。</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 产品密钥，仅可用于激活或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>。这是一个不再出售或提供的旧版产品密钥。</td></tr></tbody></table>

## 短期许可证模式

Tableau 的短期许可证模式由允许使用 Tableau Cloud 的指标来定义。短期许可证也称为订阅许可证。Tableau 目前通过订阅许可证销售 Tableau Cloud 的访问权限。在订阅许可证模式中，客户每年支付订阅费用。如果订阅过期，软件将停止工作。

Tableau Cloud订阅许可证基于角色、基于内核或基于容量。可以购买包含所有角色和功能的单个许可证密钥，此许可证称为可更新订阅许可证 (USL)。只需在 Tableau Cloud 上激活一个密钥即可代表整个购买。

- _基于角色的许可证_允许您根据每种角色类型的可用许可证添加用户。
- _基于使用情况的许可证_不会限制 Tableau Cloud 中的 Viewer（查看者）用户帐户数。相反，许可证是按使用情况计算的，更具体地说，是按分析展示量计算的。_嵌入式分析基于使用情况的许可证_是一种基于使用情况的许可证。
- _基于容量的许可证_为 Tableau Cloud 提供无限制的“Viewer（查看者）”用户，取代了按用户按月提供的“Viewer（查看者）”许可。您可以购买定义您的部署可以支持多少并发使用量的容量单位，而不是按 Viewer（查看者）付费。至少需要部署一个 Creator 许可证。Creator 和 Explorer 继续按每用户每月获得许可。

### 基于角色的许可证模式

Tableau 提供基于角色的短期许可证，这些许可证可以各种价位授予一系列能力。共有四种类型基于角色的短期许可证：显示、Viewer（查看者）、Explorer 和 Creator。

- _显示许可证_允许用户与大量内部用户共享和显示 Tableau 内容，这些用户通过共享显示来使用仪表板，无需交互。显示许可证没有单独的站点角色；使用显示许可证时，管理员为每个许可的显示位置创建一个专用的登录帐户，该帐户与单个用户的登录帐户不同，并分配 Viewer（查看者）最大站点角色。
- _Viewer_（查看者）许可证让用户能够查看 Tableau Cloud 中的工作簿并与之交互。Viewer（查看者）许可证还让用户能够访问 Tableau Mobile、为工作簿添加注释、以各种方式导出可视化项、下载工作簿汇总数据、下载工作簿汇总数据、为自己创建订阅，以及接收数据驱动型通知。
- _Explorer_ 许可证类似于以前的 Tableau Cloud 版本中的基于用户的许可证，并包括随 Viewer（查看者）许可证一起提供的能力，以及其他能力。Explorer 许可证允许使用 Web 浏览器访问工作簿制作能力以及一整套协作功能。
- 使用 Tableau Cloud 时，_Creator 许可证_可允许各种各样的能力，同时还授予使用 Tableau Desktop 和 Tableau Prep Builder 的能力。Creator 许可证允许 Explorer 许可证下可用的所有能力，以及使用 Tableau Cloud 时的以下能力：
    - 依据新数据源创建和发布新工作簿。
    - 在“数据”窗格中编辑嵌入的数据源。
    - 创建和发布新数据连接。
    - 在 Tableau Desktop 和 Tableau Prep Builder 上使用 基于登录名的许可证管理 激活。

### 基于使用情况的许可证模式

在基于使用使用的许可 (UBL) 模式中，使用情况查看者按分析展示中测量的使用情况授予许可，而 Creator 和 Explorer 则按用户定义。

分析展示是在使用情况查看者（必须是您组织外部的查看者）访问您的外部应用程序或 Pulse 指标中（或与之相关）的一个或多个嵌入式分析时生成的。例如，当 Viewer（查看者）执行以下操作时：

- 加载仪表板。
- 加载工作表。
- 通过 API 或 UI 下载或导出可视化项（仪表板或工作表），例如图像、PDF、PowerPoint 或 Tableau 工作簿。
- 接收订阅。
- 成功请求详细的 Pulse 见解。成功的详细信息请求可能发生在用户与 Tableau 内的 Pulse 界面交互时，也可能发生在外部应用程序向 Pulse Insights API 发出请求的嵌入式场景中。
- 获取 VizQL Data Service 请求的响应。

**注意：**Tableau Pulse 在发布时将可用于基于使用情况的站点，并将于 2024 年 6 月开始测量分析展示。

站点管理员将收到[每月概览电子邮件](https://help.salesforce.com/s/articleView?id=000390885&type=1)，更新他们的分析展示消费，以便他们可以跟踪其使用情况和管理其预算。您还可以随时向您的客户经理请求使用情况指标来监控使用情况。

### 基于容量的许可证模式

从 2026 年 7 月开始，基于容量的许可模式为需要更广泛地扩展和规模化其分析访问权限的客户提供了购买基于容量的单位的选项。

在基于容量的许可模式中，Viewer（查看者）用户不会按用户帐户获得许可。相反，您可以购买基于容量的 Viewer（查看者）块，用于定义您的部署需要支持多少并发使用量。使用此模式，您可以添加到 Tableau Cloud 的 Viewer（查看者）用户帐户数量没有限制。

Creator 和 Explorer 继续按用户按月获得许可。每次部署至少需要一个 Creator 许可证才能购买基于容量的 Viewer（查看者）块。部署可以使用基于容量或基于角色的 Viewer（查看者）许可，但不能同时使用两者。

每个基于容量的 Viewer（查看者）块都为以下类型的操作定义了限制。这些类型可能会随着我们的基础设施的发展而变化。

**可视化项操作：**

- 打开和刷新仪表板及视图
- VizQL Data Service (VDS) API 调用
- 探索 Pulse 指标
- Pulse 见解 API 调用

**后台操作：** 

- 并发数据提取刷新
- 数据提取 API 调用
- 发布 API 调用
- 并发订阅
- 计划 Pulse 摘要

基于容量的许可适用于 Standard、Enterprise、Cloud+ 和 Tableau+ Bundle 版本。容量在租户级别预置，并且可由 Tableau cloud 管理员在 Tableau Cloud Manager (TCM) 中分配给各个站点。有关特定容量类型和限制的详细信息，请参见[Tableau Cloud 容量](https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm)。

## 基于嵌入式分析

Tableau 的嵌入式分析产品是 Tableau Cloud 的有限用途许可证，可供希望将 Tableau Cloud 分析嵌入到面向外部的解决方案中的客户使用，以便向组织外部的客户提供 Tableau 内容和见解。

**注意：**嵌入式分析许可证不能在与全功能许可证相同的环境中使用。若要更改为嵌入式分析许可证，请首先停用现有的完全使用许可证，然后激活嵌入式分析许可证。

例如，假设有一个运行服务的组织，客户在其中分析消费者数据并生成有关不同消费者人口统计的行为模式的报告。在此方案中，Tableau Cloud 支持名为“Demographics Analyzer”（人口统计分析器）的特定专有应用程序，并与导出的 TXT 文件和 SQL 数据库连接。组织在安全门户中向其客户端提供可视化内容，客户端可登录到该门户以管理其帐户并查看结果。最终用户通过他们用于访问门户的帐户进行唯一标识。

若要验证许可证，请联系[客户成功](https://www.tableau.com/zh-cn/support/customer-success)。

## 许可版本

许可版本包括用户有权使用的一套特性和功能。许可版本不能在部署中混合使用，这意味着部署中的所有用户都必须使用相同的许可版本。选择许可版本时，请考虑整个部署的需求。

### Tableau Cloud 许可版本

- #### Tableau 标准版许可证
    
    Tableau 标准版是基础 Tableau Cloud 版本。它为每个许可用户提供 Tableau Cloud 访问权限、治理、协作、数据准备和可视化分析功能。
- #### Tableau 企业版许可证
    
    企业版专为 Tableau Cloud 上复杂的业务环境而设计。它非常适合需要高级管理、安全和数据管理功能以便在更复杂的数据环境中扩展到更多用户并满足企业标准的组织。
    
    有关更多信息和 Tableau Enterprise 所含功能的列表，请参见[关于 Tableau Enterprise](https://help.tableau.com/current/online/zh-cn/to_tab_enterprise_features.htm)。
- #### Tableau Cloud+ 版本许可证
    
    Tableau Cloud+ 版本仅适用于 Tableau Cloud。它专门为全面采用 AI 驱动的自助分析而量身定制。它包含针对更大或更复杂的部署定制的高级功能，例如带有 Tableau Agent 的高级 AI 功能、50 个站点限制、发布预览和 Tableau Cloud 的 Premier Success。
    
    有关详细信息和 Tableau Cloud+ 版本附带的功能列表，请参见[关于 Tableau Cloud+ 版本](https://help.tableau.com/current/online/zh-cn/to_tab_cloud_plus_features.htm)。。
- #### Tableau+ Bundle 许可证
    
    Tableau+ Bundle 适用于 Tableau Cloud。它包括使用 Tableau Next 进行的代理分析，以及 Tableau Cloud+ 版本许可证。
    
    有关详细信息和 Tableau+ Bundle 附带的功能列表，请参见[关于 Tableau+ Bundle](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm)。

### Tableau Server 许可版本

- #### Tableau 标准版许可证
    
    Tableau 标准版是基础 Tableau Server 版本。它为每个许可用户提供 Tableau Server 访问权限、治理、协作、数据准备和可视化分析功能。
- #### Tableau 企业版许可证
    
    企业版专为 Tableau Server 上复杂的业务环境而设计。它非常适合需要高级管理、安全和数据管理功能以便在更复杂的数据环境中扩展到更多用户并满足企业标准的组织。
    
    有关更多信息和 Tableau Enterprise 所含功能的列表，请参见[关于 Tableau Enterprise](https://help.tableau.com/current/online/zh-cn/to_tab_enterprise_features.htm)。
- #### Tableau Server+ 版本许可证
    
    Server+ 版本专为希望充分利用 Tableau Server 的强大功能以及灵活性和智能性来进一步扩展的组织而设计。它非常适合需要扩展部署环境（1 个生产环境和最多 6 个用于测试的额外非生产环境）、使用预构建容器的加速设置、 和高级成功支持以推动采用并在整个组织中实现价值最大化的企业。
    
    有关详细信息和 Tableau Server+ 版本附带的功能列表，请参见 Tableau Server 帮助中的[关于 Tableau Server+ 版本](https://help.tableau.com/current/online/zh-cn/tab_server_plus_features.htm "涵盖 Tableau Server+ 功能的主题的链接")。

## 私人连接许可

如果您有带有 Tableau Enterprise 或 Tableau Cloud+ 版本或者 Tableau+ Bundle 的 Tableau Cloud，私人连接可作为附加许可证购买。每个专用连接都需要一个附加许可证。

您还需要购买数据使用块以通过专用连接发送和接收数据。专用连接数据使用按 TB 计费。

每月使用情况摘要按照 [每月帐户摘要常见问题解答](https://help.salesforce.com/s/articleView?id=000390885&type=1)中所述发送。想要更频繁、更精细的统计数据的云管理员可以使用[活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_overview.htm)来获取使用情况。出现在 Tableau Cloud Manager 中的专用连接列表中的专用连接端点 ID 映射到活动日志事件中的 `endpointID`。

## 功能许可证

**重要信息：**自 2024 年 9 月 16 日起，Advanced Management 和 Data Management 不再作为独立的附加选项提供。仅当您先前购买了这些产品，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Advanced Management 和 Data Management 功能才可用。

功能许可证的销售方式与其他许可证不同。具有独立许可证的功能必须针对部署中的每个用户授予许可。

这些功能是按年许可的，并且在许可上下文中，这些功能对于用户群的可用性为“全部或无”：

- Data Management
- Advanced Management
- 基于登录名的许可证管理

**注意：**可更新的订阅许可证在一个许可证中同时包含功能和角色。您不再需要为不同的功能及其相关角色激活多个许可证和产品密钥。

### Data Management

Data Management 许可证包括 Tableau Catalog 和 Tableau Prep Conductor。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/online/zh-cn/dm_overview.htm)。

### Advanced Management

Tableau Cloud Advanced Management 按部署许可。有关 Advanced Management 及其包括的功能的详细信息，请参见[关于 Tableau Cloud 上的 Tableau Advanced Management](https://help.tableau.com/current/online/zh-cn/itm_intro.htm)。

### 基于登录名的许可证管理

基于登录名的许可证管理 (LBLM) 简化了Tableau Desktop 和 Tableau Prep Builder 的许可。最终用户无需激活产品密钥，云 Creator 可以通过登录云站点 (LBLM) 来激活和使用 Tableau Desktop 和 Tableau Prep Builder。

有关详细信息，请参见[使用基于登录名的许可证管理激活 Tableau](https://help.tableau.com/current/online/zh-cn/license_lblm.htm)。