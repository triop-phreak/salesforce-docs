---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3dfed1c1677b0f9b7211cf0263d59417347517c098bc2c5f5d07274c199b3ae
title: 了解许可证模式和产品密钥
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/license_product_keys.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42654b6c49e70a19c24266968a0fb7f137d8898e1b60cd9cea3e08b4801b77b1
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[跳转到主要内容](#main-content)

# 了解许可证模式和产品密钥

本主题介绍不同的许可模式和可能与之关联的产品密钥和订阅。可在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 中找到密钥在 Tableau Server 中的表示方式的有用可视化图示。[Tableau 客户门户](http://customer.tableausoftware.com/)还将显示产品密钥信息，包括类型和席位计数。

使用 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList)(Tableau Server) 或在 Tableau 客户门户中 ( Tableau Desktop 和 Tableau Prep Builder) 中查看产品密钥时，请注意特定于产品的前缀。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>产品密钥前缀</td><td>描述</td></tr><tr><td>TC</td><td>Tableau Creator 产品密钥，可用于激活或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 和 <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>。</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 产品密钥，仅可用于激活或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>。这是一个不再出售或提供的旧版产品密钥。</td></tr><tr><td>TS</td><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 产品密钥，可用于激活或停用 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>。Tableau Server 产品密钥可以基于角色、基于内核或基于功能。</td></tr></tbody></table>

## 短期许可证模式

Tableau 的短期许可证模式由允许使用 Tableau Server 的指标来定义。短期许可证也称为订阅许可证。Tableau 目前通过订阅许可证销售 Tableau Server 的访问权限。在订阅许可证模式中，客户每年支付订阅费用。如果订阅过期，软件将停止工作。

Tableau Server订阅许可证是基于角色或基于内核的订阅。可以购买包含所有角色和功能的单个许可证密钥，此许可证称为可更新订阅许可证 (USL)。只需在 Tableau Server 上激活一个密钥即可代表整个购买。

以前的订阅许可证（非 USL）为每个密钥提供一个角色类型，许可证被“堆叠”并一起激活，以在 Tableau Server 上获得购买的配置。

- _基于角色的许可证_允许您在群集中的一台计算机上或多台计算机上部署 Tableau Server。访问 Tableau Server 的每个用户都必须获得许可并分配有角色。管理员可以基于每种类型的可用许可证添加用户。
- _基于内核的许可证_不会限制 Tableau Server 中的用户帐户数。作为替代，许可证会指定您可在其上运行 Tableau Server 的计算机内核的最大数量。只要所有计算机中的内核总数不超过许可证允许的总数，您应可以在单一计算机上或跨多节点群集形式的多台计算机安装 Tableau Server。
    
    并非所有随 Tableau Server 一起安装的进程都会影响所用内核总数的计算。一部分进程被视为“已许可进程”。只会在运行已许可进程的计算机上计算内核许可。如果计算机上安装了一个或多个已许可进程，则该计算机上的内核数将计算所使用的总内核数。有关已许可进程的详细信息，请参见[许可的进程](https://help.tableau.com/current/server-linux/zh-cn/processes.htm#LicensedProcess)。
- _可更新的订阅许可证_，使您能够合并许可证并使用单个产品密钥更新 Tableau Server。您可以添加新功能、调整容量，以及对单个现有 Tableau Server 许可证进行许可证续订。您不再需要添加新的许可证或替换现有的许可证。USL：
    
    - 通过减少为便于维护而必须管理的产品密钥数量，简化了密钥管理。
    - 最大限度地减少服务中断，因为在续订许可证、调整容量或添加新功能后，您不必重新启动 Tableau Server。

对于可更新的订阅许可证 (USL)，即使更新了新功能或更改了角色计数，您在 Tableau 客户门户中的产品密钥也不会更改。使用非 USL 订阅许可证模式，每次许可证续订后，您都会在客户门户中获得一个新密钥。查看非 USL 订阅产品密钥时，在以前的产品密钥过期后，新的产品密钥将出现在 TSM Web UI 中。对于可更新的订阅许可证 (USL)，您的产品密钥不会在 UI 或 Tableau 客户门户中更改。在 Tableau 客户门户中，USL 许可证在“许可证详细信息”页面上显示选中的“是 USL 密钥”复选框，或者在“许可证”选项卡上的“是 USL 密钥”列中显示为 **true** 。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，“类型”字段描述用户许可证指标。在 Tableau 服务管理器 Web UI 中，将鼠标悬停在“类型”字段（或列）上，以验证该密钥是否为可更新的订阅许可证 (USL) 产品密钥。

### 基于角色的许可证模式

Tableau 提供基于角色的短期许可证，这些许可证可以各种价位授予一系列能力。共有四种类型基于角色的短期许可证：显示、Viewer（查看者）、Explorer 和 Creator。

- _显示许可证_允许用户与大量内部用户共享和显示 Tableau 内容，这些用户通过共享显示来使用仪表板，无需交互。显示许可证没有单独的站点角色；使用显示许可证时，管理员为每个许可的显示位置创建一个专用的登录帐户，该帐户与单个用户的登录帐户不同，并分配 Viewer（查看者）最大站点角色。
- _Viewer_（查看者）许可证让用户能够查看 Tableau Server 中的工作簿并与之交互。Viewer（查看者）许可证还让用户能够访问 Tableau Mobile、为工作簿添加注释、以各种方式导出可视化项、下载工作簿汇总数据、下载工作簿汇总数据、为自己创建订阅，以及接收数据驱动型通知。
- _Explorer_ 许可证类似于以前的 Tableau Server 版本中的基于用户的许可证，并包括随 Viewer（查看者）许可证一起提供的能力，以及其他能力。Explorer 许可证允许使用 Web 浏览器访问工作簿制作能力以及一整套协作功能。
- 使用 Tableau Server 时，_Creator 许可证_可允许各种各样的能力，同时还授予使用 Tableau Desktop 和 Tableau Prep Builder 的能力。Creator 许可证允许 Explorer 许可证下可用的所有能力，以及使用 Tableau Server 时的以下能力：
    - 依据新数据源创建和发布新工作簿。
    - 在“数据”窗格中编辑嵌入的数据源。
    - 创建和发布新数据连接。
    - 在 Tableau Desktop 和 Tableau Prep Builder 上使用 基于登录名的许可证管理 激活。

**注意**：Tableau Server 管理员将始终使用可用的最高角色。如果您激活包含 Creator 角色的产品密钥，Tableau Server 管理员将担任此角色。如果 Tableau Server 上可用的最高角色是 Explorer，则服务器管理员将担任 Explorer 角色。如果将 Creator 角色添加到当前未激活 Creator 的服务器，则使用 Explorer 许可证的任何现有服务器管理员帐户将自动转换为使用 Creator 许可证。  
  
TSM 管理员帐户不需要许可证。

对于非 USL 许可证，产品密钥用于激活许可证并将其添加到 Tableau Server。当使用非 USL 产品密钥购买容量或功能的更新时，Tableau Server 管理员可以激活这些附加的产品密钥。对于 USL 产品密钥，将激活一个包含所有角色和功能的产品密钥。如果 USL 许可证已更新，以更改功能、特性或角色数量，则不会发布或需要激活其他产品密钥。

对于可更新的订阅许可证 (USL) 产品密钥，当使用新的订阅条款、功能或角色计数更改更新密钥时，服务器 ATR 服务会自动获取这些更新，无需激活其他密钥。USL 许可证和服务器 ATR 激活不需要刷新即可获得这些更改。一切都将由服务器 ATR 服务来处理。对于使用非服务器 ATR 激活方法的 USL 产品密钥，需要进行刷新以获得 USL 产品密钥的更新。对于非 USL 产品密钥，当购买容量或功能的更新时，Tableau 客户门户中会提供额外的产品密钥，您需要在 Tableau Server 上激活。

如果您使用的是非 USL 产品密钥，请从 Tableau 客户门户中选择 Tableau Server Creator 产品密钥，以确保您可以创建 Tableau Server 管理员。然后可以激活 Explorer 和 Viewer（查看者）产品密钥以添加其他许可证。激活产品密钥后，管理员可以添加用户并为其分配站点角色，这些角色会自动使用可用的许可证。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，CREATOR、EXPLORER、VIEWER 字段显示每个角色许可证类型的许可证数。对于非 USL 产品密钥，每个角色由其自己的产品密钥管理。因此，如果您的组织为全部三种角色购买了许可证，则必须激活三个产品密钥。对于 USL 产品密钥，一个密钥拥有 TSM 中反映的所有角色和功能。

### 基于内核的许可证模式

在内核许可模式中，许可证定义服务器可以在其上运行的计算机内核总数，而不是可以添加的用户数。这意味着服务器可以支持几乎无限的用户（Explorer 或 Viewer（查看者）形式，这些类型的角色以前称为"交互者"）。基于内核的许可证还允许[来宾用户](https://help.tableau.com/current/server-linux/zh-cn/users_guest.htm)帐户，该帐户使用基于角色的许可是无法实现的。

但是，内核许可本身不包括服务器上的 Creator 席位（添加用户时，这些站点角色将灰显）。

新数据源只能通过从 Tableau Desktop 发布添加到服务器，或由服务器上具有 Creator 站点角色的用户通过浏览器进行。因此，必须有 (a) 在服务器上具有 Creator 站点角色的用户，或者 (b) 获得许可的 Tableau Desktop 和具有 Explorer（可发布）站点角色的用户。对于路线 (b)，有两种方式在基于核心的服务器组织中对 Tableau Desktop 进行许可：

- 至少一个基于角色的 Creator 许可证（包括 Tableau Desktop 和 Tableau Prep Builder），或者
- 至少一个许可的 Tableau Desktop，它使用旧版 Tableau Desktop 产品密钥。

请注意，如果 Creator 许可证堆叠在具有基于核心许可的服务器上，则该基于角色的 Creator 许可证将由管理员使用。将 Creator 站点角色授予非管理员用户的唯一方法是首先确保所有管理员都拥有 Creator 许可证。只有这样，才能使用额外的 Creator 许可证将 Creator 站点角色分配给非管理员用户。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，TYPE 字段将显示许可的内核数。此外，GUEST ACCESS 字段将显示 `true`。

## 基于嵌入式分析使用情况的模式

Tableau 的嵌入式分析产品是 Tableau Server 基于使用情况的许可证，可供希望将 Tableau Server 功能嵌入到面向外部的解决方案中的底图，以便向组织外部的客户提供 Tableau 内容和见解。

**注意：**嵌入式分析许可证不能在与全功能许可证相同的环境中使用。若要更改为嵌入式分析许可证，请首先停用现有的完全使用许可证，然后激活嵌入式分析许可证。

例如，假设有一个运行服务的组织，客户在其中分析消费者数据并生成有关不同消费者人口统计的行为模式的报告。在此方案中，Tableau Server 支持名为“Demographics Analyzer”（人口统计分析器）的特定专有应用程序，并与导出的 TXT 文件和 SQL 数据库连接。组织在安全门户中向其客户端提供可视化内容，客户端可登录到该门户以管理其帐户并查看结果。最终用户通过他们用于访问门户的帐户进行唯一标识；这决定了基于用户的嵌入式分析服务器许可证的数量。

嵌入式分析许可证不显示在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中。若要验证许可证，请联系[客户成功](https://www.tableau.com/zh-cn/support/customer-success)。

## 永久许可证模式（旧版）

过去，Tableau 使用永久许可证销售对 Tableau Server 的访问权限。尽管这些许可证不再可用，但某些客户仍在使用这种许可安排。

在永久许可证模式中，客户每年支付每年续订的维护订阅。如果维护过期，软件将继续工作，但客户无法获得技术支持和软件升级。不再可能购买永久许可证的年度维护。

永久许可证要么针对特定数量的用户（称为交互者）销售，要么针对特定数量的内核销售：

- 交互者许可是一种命名用户模式，客户按席位购买许可证，类似于当前基于角色的许可。但是，与不同访问角色分别相应定价的基于角色的许可不同，在交互者许可中，许可证不受角色约束。许可用户可以是服务器管理员、站点管理员、Publishers、交互者或 Viewer（查看者）。管理员设置用户角色只是为了管理对内容和服务器配置的访问。
    
    如果在版本 2020.4 或更高版本上激活有效的 Server Interactor 密钥，Interactor 计数将映射到 Explorer 角色。
    
    Interactor 永久内核许可证不能使用基于登录名的许可证管理。您必须购买 Creator 短期许可证（也称为 Creator 订阅许可证）才能将 基于登录名的许可证管理 与 Tableau Desktop 或 Tableau Prep Builder 一起使用。
- 永久内核许可与订阅内核许可具有相同的模式，它指定软件可在其上运行的计算机内核数，并支持无限用户和来宾帐户。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，TYPE 字段显示 `Perpetual`。另请注意，还会显示 MAINT EXP 日期。

## 许可版本

许可版本包括用户有权使用的一套特性和功能。许可版本不能在部署中混合使用，这意味着部署中的所有用户都必须使用相同的许可版本。选择许可版本时，请考虑整个部署的需求。

### Tableau Cloud 许可版本

- #### Tableau 标准版许可证
    
    Tableau 标准版是基础 Tableau Cloud 版本。它为每个许可用户提供 Tableau Cloud 访问权限、治理、协作、数据准备和可视化分析功能。
- #### Tableau 企业版许可证
    
    企业版专为 Tableau Cloud 上复杂的业务环境而设计。它非常适合需要高级管理、安全和数据管理功能以便在更复杂的数据环境中扩展到更多用户并满足企业标准的组织。
    
    有关更多信息和 Tableau Enterprise 所含功能的列表，请参见[关于 Tableau Enterprise](https://help.tableau.com/current/server-linux/zh-cn/to_tab_enterprise_features.htm)。
- #### Tableau Cloud+ 版本许可证
    
    Tableau Cloud+ 版本仅适用于 Tableau Cloud。它专门为全面采用 AI 驱动的自助分析而量身定制。它包含针对更大或更复杂的部署定制的高级功能，例如带有 Tableau Agent 的高级 AI 功能、50 个站点限制、发布预览和 Tableau Cloud 的 Premier Success。
    
    有关详细信息和 Tableau Cloud+ 版本附带的功能列表，请参见 Tableau Cloud 帮助中的[关于 Tableau Cloud+](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm "涵盖 Tableau+ 功能的主题的链接")。
- #### Tableau+ Bundle 许可证
    
    Tableau+ Bundle 适用于 Tableau Cloud。它包括使用 Tableau Next 进行的代理分析，以及 Tableau Cloud+ 版本许可证。
    
    有关详细信息和 Tableau+ Bundle 附带的功能列表，请参见 Tableau Cloud 帮助中的[关于 Tableau+ Bundle](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm "涵盖 Tableau+ 功能的主题的链接")。

### Tableau Server 许可版本

- #### Tableau 标准版许可证
    
    Tableau 标准版是基础 Tableau Server 版本。它为每个许可用户提供 Tableau Server 访问权限、治理、协作、数据准备和可视化分析功能。
- #### Tableau 企业版许可证
    
    企业版专为 Tableau Server 上复杂的业务环境而设计。它非常适合需要高级管理、安全和数据管理功能以便在更复杂的数据环境中扩展到更多用户并满足企业标准的组织。
    
    有关更多信息和 Tableau Enterprise 所含功能的列表，请参见[关于 Tableau Enterprise](https://help.tableau.com/current/server-linux/zh-cn/to_tab_enterprise_features.htm)。
- #### Tableau Server+ 版本许可证
    
    Server+ 版本专为希望充分利用 Tableau Server 的强大功能以及灵活性和智能性来进一步扩展的组织而设计。它非常适合需要扩展部署环境（1 个生产环境和最多 6 个用于测试的额外非生产环境）、使用预构建容器的加速设置、 和高级成功支持以推动采用并在整个组织中实现价值最大化的企业。
    
    有关详细信息和 Tableau Server+ 版本附带的功能列表，请参见[关于 Tableau Server+](https://help.tableau.com/current/server-linux/zh-cn/tab_server_plus_features.htm)。。

## 私人连接许可

如果您有带有 Tableau Enterprise 或 Tableau Cloud+ 版本或者 Tableau+ Bundle 的 Tableau Cloud，私人连接可作为附加许可证购买。每个专用连接都需要一个附加许可证。

您还需要购买数据使用块以通过专用连接发送和接收数据。专用连接数据使用按 TB 计费。

每月使用情况摘要按照 [每月帐户摘要常见问题解答](https://help.salesforce.com/s/articleView?id=000390885&type=1)中所述发送。想要更频繁、更精细的统计数据的云管理员可以使用[活动日志](https://help.tableau.com/current/server-linux/zh-cn/activity_log_overview.htm)来获取使用情况。出现在 Tableau Cloud Manager 中的专用连接列表中的专用连接端点 ID 映射到活动日志事件中的 `endpointID`。

## 功能许可证

**重要信息：**自 2024 年 9 月 16 日起，Advanced Management 和 Data Management 不再作为独立的附加选项提供。仅当您先前购买了这些产品，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Advanced Management 和 Data Management 功能才可用。

功能许可证的销售方式与其他许可证不同。具有独立许可证的功能必须针对部署中的每个用户（或所有内核）授予许可。部署包括许可的生产 Tableau Server 安装和许可的非生产 Tableau Server 安装（支持生产安装）。

这些功能是按年许可的，并且在许可上下文中，这些功能对于用户群的可用性为“全部或无”：

- Data Management
- Advanced Management
- 基于登录名的许可证管理

**注意：**可更新的订阅许可证在一个许可证中同时包含功能和角色。您不再需要为不同的功能及其相关角色激活多个许可证和产品密钥。

### Data Management

Data Management 许可证包括适用于单一 Tableau Server 部署的 Tableau Catalog 和 Tableau Prep Conductor，它可能基于用户或基于内核。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm)。

Data Management 可能需要资源内核，它指定用于为 Prep Conductor 运行流程的计算能力。具有基于内核的许可的服务器至少需要购买四个资源内核（包含在 Enterprise Edition 中）。请参见[许可 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_license.htm)。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，用于 Data Management 的单一产品密钥由“DATA MANAGEMENT”字段指示，该字段在相应的许可证下显示 `true`。

### Advanced Management

将基于每个部署来为 Tableau Server Advanced Management 授予许可，它可能基于用户或基于内核。有关 Advanced Management 及其包括的功能的详细信息，请参见[关于 Tableau Server 上的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm)。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，用于 Advanced Management 的单一产品密钥由“SERVER MANAGEMENT ADD-ON”字段指示，该字段在相应的许可证下显示 `true`。

### 基于登录名的许可证管理

基于登录名的许可证管理 (LBLM) 简化了Tableau Desktop 和 Tableau Prep Builder 的许可。无需使用产品密钥，当拥有 Creator 许可证的用户向 Tableau Server 进行身份验证时，这些产品将激活。如果客户在没有 Tableau Server 的情况下使用 Tableau Desktop 或 Tableau Prep Builder，则无法使用 LBLM。

**注意**：自 Tableau Server 版本 2023.1 起，脱机部署支持 LBLM。若要在启用 LBLM 的情况下部署 Tableau Server，您必须将 Tableau Server 配置为使用授权运行 (ATR) 服务。有关详细信息，请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate_off.htm)。

有关详细信息，请参见[基于登录名的许可证管理](https://help.tableau.com/current/server-linux/zh-cn/license_lblm.htm)。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 返回的输出中，用于基于登录名的许可证管理的单一产品密钥由 LBLM 字段指示，该字段在相应的许可证下显示 `true`。