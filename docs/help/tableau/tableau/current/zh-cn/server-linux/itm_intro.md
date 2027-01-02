---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf6df8642d41f18205befc1966c0e67843b71b3938b6345a6600b192c0f18649
title: 关于 Advanced Management
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9002102a7d7846bbeab63b19e7a3dc8a2c32550461fa30c599e30504b8d6754
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 关于 Tableau Server 上的 Tableau Advanced Management

**重要信息：**自 2024 年 9 月 16 日起，Advanced Management 不再作为独立的附加选项提供。仅当您先前购买了 Advanced Management，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Advanced Management 功能才可用。

Tableau Advanced Management 是 Tableau Server 功能的集合，它可提供增强的安全性、可管理性和可扩展性功能。如果您拥有 Tableau Enterprise，则可以使用 Advanced Management 功能。

**注意：**Tableau Advanced Management 包含若干 Tableau Server 功能和两个单独安装的工具：Tableau Content Migration Tool 和 Tableau Resource Monitoring Tool。有关详细信息，请参见本主题后面的[功能表](#feature_table)。

## Advanced Management 许可要求

Advanced Management 在 Tableau Server 上按部署进行许可，采用基于用户或基于内核的形式。部署包括许可的生产 Tableau Server 安装和两个许可的非生产 Tableau Server 安装（支持生产安装）。有关部署的详细信息，请参见 [EULA 文档](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172)。

- 只能在已许可的 Tableau Server 部署上激活 Advanced Management。这意味着，在应用 Advanced Management 产品密钥之前，必须首先使用基于用户或基于内核的有效密钥激活 Tableau Server。有关如何获取 Advanced Management 功能和产品密钥的详细信息，请与您的客户经理联系。
- 当产品密钥处于活动状态并启用时，可以使用 Advanced Management 中包含的所有功能。
- 如果 Advanced Management 产品密钥已移除或停用，您将不再能够使用需要有效 Advanced Management 许可证的功能。将不会删除任何关联的数据。每个功能在许可证过期时的行为可能会有细微差异。若要详细了解单独的功能，请使用下表中的链接。

下表列出了已包括并需要有效 Advanced Management 许可证的功能：

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>功能</th><th>描述</th><th>使用该功能的要求</th><th>版本</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-intro.htm" class="xref">关于 Tableau Resource Monitoring Tool</a></td><td>提供 <span class="mc-variable Variables.ProductName variable">Tableau Server</span> 运行状况的全面描述。利用 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>，您可以确定导致加载时间缓慢、数据提取失败的问题以及其他关键问题，并可帮助您主动解决影响最终用户体验的问题。</td><td>您所监视的 <span class="mc-variable Variables.ProductName variable">Tableau Server</span> 安装必须具有 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td><p>2019.3 及更高版本中提供。</p><p>Linux 支持在版本 2020.4 中引入。</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/cmt-intro.htm" class="xref">关于 Tableau Content Migration Tool</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 提供了一种在 Tableau Server 项目、站点和部署之间复制或迁移内容的简便方式。可以在单独的 Tableau Server 安装上的项目之间（例如，Tableau Server 的开发实例和 Tableau Server 的生产实例之间）或在单个 Tableau Server 安装上的项目之间执行此操作。</td><td><ul><li>源 Tableau Server（您从中转移内容的服务器）和目标 Tableau Server（您将内容转移到其中的服务器）必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</li><li>Content Migration Tool 必须安装在支持 .NET 4.6.1 的 Microsoft Windows 版本（Windows 7 或更高版本、Windows Server 2008R2 或更高版本）上。</li></ul></td><td>版本 2019.3 及更高版本中提供。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/activity_log_overview.htm" class="xref">活动日志</a></td><td>活动日志将日志事件写入本地硬盘驱动器上的 vizportal 日志文件夹，以供进一步分析和审核。</td><td><p>Tableau Server 必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</p></td><td>版本 2022.3 及更高版本中提供。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/server_external_repo.htm" class="xref">Tableau Server 外部存储库</a></td><td>允许您在 Tableau Server 外部部署 Tableau Server 存储库。Tableau Server 存储库是用于存储有关所有用户交互、数据提取刷新等数据的 PostgreSQL 数据库。</td><td>使用外部存储库的 Tableau Server 必须具有 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td><p>版本 2019.3 及更高版本中提供。</p><p>- Tableau Server 版本 2019.3 及更高版本上支持的 AWS。</p><p>- Tableau Server 版本 2020.4 及更高版本上支持的 Azure。</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/server_node_roles.htm" class="xref">通过节点角色管理工作负载</a></td><td>使用节点角色，您可以配置在 Tableau Server 安装上的何处对某些类型的工作负载进行处理。节点角色功能允许您将资源专用于特定工作负载（例如，数据提取刷新、订阅）并进行扩展。</td><td>Tableau Server 必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td>版本 2019.3 及更高版本中提供。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/security_kms.htm" class="xref">Tableau Server 密钥管理系统</a></td><td>为您提供额外的功能，用于将 Tableau Server 配置为使用 AWS 作为 KMS 进行数据提取加密。</td><td>Tableau Server 必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td><p>版本 2019.3 及更高版本中提供。</p><p>- Tableau Server 版本 2019.3 及更高版本上支持的 AWS。</p><p>- Tableau Server 版本 2021.1 及更高版本上支持的 Azure。</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/server_external_filestore_storage.htm" class="xref">Tableau Server 外部文件存储</a></td><td>允许您使用网络连接存储 (NAS) 作为文件存储。这样就无需在 Tableau Server 上以本地方式运行文件存储</td><td>Tableau Server 必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td>版本 2021.1 及更高版本中提供。</td></tr><tr><td>Tableau 后台程序资源限制</td><td>Tableau Server 资源限制管理器跟踪与设置的资源限制相关的后台程序资源使用情况，以确保正确应用资源限制。</td><td>Tableau Server 必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td>版本 2022.1 及更高版本中提供。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-cn/server_tsig_overview.htm" class="xref">Tableau Server 独立网关</a></td><td>Tableau Server 独立网关允许您在单独的计算机上安装 Tableau Server 管理的反向代理。在您的 DMZ 中安装独立网关，为您的服务器安装和所有数据提供安全性。独立网关可用于多种配置，并可扩展以满足您的客户端连接需求。</td><td>Tableau Server 必须具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 许可证。</td><td>版本 2022.1 及更高版本中提供。</td></tr></tbody></table>

## 激活 Advanced Management 产品密钥

Advanced Management 许可证应用于 Tableau Server 安装，并可用于基于用户和基于内核的安装。

下面概述了您如何能够在 Tableau Server 安装上激活 Advanced Management。

使用 TSM Web 界面

1. 在浏览器中打开 TSM：
    
    https://<tsm-computer-name>:8850
2. 在**“配置”**选项卡上单击**“许可”**。单击**“激活许可证”**。
3. 输入或粘贴 Advanced Management 产品密钥，并单击**“激活”**。
4. 在“**注册**”页面上输入您的信息，并单击“**注册**”。
5. 注册完成后，按照提示进行操作并重新启动 Tableau Server。
    
    **注意：**如果这是新 Tableau Server 安装，并且您在应用 Tableau Server 产品密钥之前应用了 Advanced Management 密钥，则会看到错误。不过，您可以继续进行安装，并使用上述相同步骤应用 Tableau Server 产品密钥。

使用 TSM CLI

1. 在 Tableau Server 群集中的某个节点上以管理员身份打开命令提示符。
2. 使用您的 Advanced Management 产品密钥运行以下命令来激活许可证：
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **注意：**如果这是新 Tableau Server 安装，请运行该命令两次，第一次使用 Tableau Server 产品密钥，然后使用 Advanced Management 产品密钥。
3. 应用更改并重新启动服务器：
    
    `tsm pending-changes apply`

### 谁可以执行此操作

只有服务器管理员才能激活 Advanced Management 许可证密钥。

## 此部分中的其他文章