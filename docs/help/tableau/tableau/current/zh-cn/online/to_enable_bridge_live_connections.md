---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa5f2ed5eff6a3fb2096d5ce9984377c9262f949d925fd96e36e6976a706033a
title: 配置池
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ace00454ccebd2844c4baa73442fb7ac8ef973295f1eb6ae68644d694c622c25
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 配置池

本主题介绍站点管理员如何配置和管理 Bridge 客户端的池化。池化允许站点中的客户端对连接到私有网络数据的数据源或虚拟连接的数据新鲜度任务进行负载平衡。

池的目的是在池中的可用客户端之间分摊（或平衡）数据新鲜度任务的负载，该池的访问范围限于您私有网络中的域。池映射到域，使您能够通过限制对私有网络中受保护域的访问，将池专用于使特定数据保持最新和维护安全。池通过路由规则映射到域，使您能够通过限制对私有网络中受保护域的访问，将池专用于使特定数据保持最新和维护安全。

Tableau Cloud 会在池中的可用客户端之间随机分配任务。如果客户端连接在操作过程中断开，正在进行的任务将失败。但是，实时查询会立即在池中的另一个客户端上重试，而无需手动干预。

尽管池中用于执行数据新鲜度任务的客户端是随机选择的，但如果出于任何原因客户端无法再执行任务，则系统会自动该任务重新路由到池中的另一个可用客户端来处理该任务。客户端池的支持或和管理无需您或用户进行额外干预。

池优化用于使连接到一个或多个私有网络上的数据的数据源或虚拟连接保持最新。池化支持不会扩展到使用 Bridge（旧版）计划的数据源。

通常会针对以下情况对池化进行优化。

- **Bridge 被用作关键服务。**您的组织要求实时查询和计划刷新支持必须可用（即使在客户端变得不可用的情况下也是如此）。
- **客户端满负荷运行。**您的现有站点流量超出客户端的当前容量。
- **Tableau Cloud 管理的基于文件的数据源的计划。**从 Bridge 客户端版本 2021.4.3开始，Bridge 池为基于文件的数据源启用 Bridge 刷新计划。
- **在多个私有网络上使数据保持最新。**
- **虚拟连接。**（需要 Data Management）需要 Bridge 来刷新连接到私有网络数据的虚拟连接中的数据。有关虚拟连接的详细信息，请参见[关于虚拟连接和数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_overview.htm)。

### 在配置池化之前

在为站点配置客户端池之前，请查看以下内容：

- 客户端必须已安装并正在运行。有关软件和硬件的详细信息，请参见[计划 Bridge 部署](https://help.tableau.com/current/online/zh-cn/to_bridge_scale.htm#system)。
- 客户端配置为以服务方式运行。有关详细信息，请参见[应用程序模式与服务模式](https://help.tableau.com/current/online/zh-cn/to_bridge_client.htm#mode)。
- 在客户端中经过身份验证的用户是 Tableau Cloud 站点管理员。有关部署 Bridge 的详细信息，请参见[计划 Bridge 部署](https://help.tableau.com/current/online/zh-cn/to_bridge_scale.htm)。
- 为了使虚拟连接保持最新，请确保池中的所有客户端都运行 Bridge 2021.4（或更高版本）。
- 若要对基于文件的数据源进行负载平衡，请确保以下各项：
    - 池中的所有客户端都运行 Bridge 2021.4.3（或更高版本）。
    - 对文件数据的引用必须使用包含服务器名称或主机名的完整 UNC 路径。有关详细信息，请参见[关于 Bridge 客户端](https://help.tableau.com/current/online/zh-cn/to_bridge_client.htm)。
    - 基于文件的数据源仅限数据提取。

#### 有关用户角色的注释

只有站点管理员或者具有“站点管理员”或“站点管理员 Creator”角色的用户才能配置和维护池化客户端。无论在客户端中进行身份验证的用户类型如何，只有站点管理员才能添加新池、将客户端添加到池、从池中移除客户端，并监视池中的客户端。

#### 关于刷新作业的注意事项

“作业”页面可以显示使用 Bridge 刷新计划的已完成、正在进行、待定、已取消和挂起的所有 Bridge 刷新作业。这包括基于文件和非基于文件的数据源的刷新。有关详细信息，请参见[关于 Bridge 刷新作业](https://help.tableau.com/current/online/zh-cn/server_backgrounder_job_management.htm#bridge)。有关监控 Bridge 活动的各种方法的详细信息，请参见[监视数据新鲜度任务](https://help.tableau.com/current/online/zh-cn/to_bridge_manage.htm#monitor)。

### 步骤 1：确保客户端可以连接到站点

为了使 Bridge 能够处理您的站点，您必须允许客户端向站点进行身份验证。

1. 使用站点管理员凭据登录到 Tableau Cloud，并转到“设置”页面。
2. 单击**“身份验证”**选项卡，并验证“连接的客户端”标题下的**“允许客户端自动连接到此 Tableau Cloud 站点”**复选框是否处于选中状态。有关此复选框的详细信息，请参见[从连接的客户端中访问站点](https://help.tableau.com/current/online/zh-cn/to_connected_clients.htm)。
    
    **注意：**如果启用，则必须启用连接的客户端选项以支持包含 Tableau 身份验证的多重身份验证。如果为站点禁用了已连接客户端，则 Bridge 只能支持 Tableau 用户名和密码身份验证。

### 步骤 2：配置池

需要 Bridge 2021.4（或更高版本）客户端的池有助于将实时查询和数据提取刷新作业路由到适当的私有网络。使用池访问分布在多个私有网络中的数据，为基于文件的数据源启用数据提取刷新，并支持虚拟连接的数据新鲜度任务。

1. 在“Bridge”选项卡上的“池化”下，单击“添加新池”按钮。
2. 在对话框的“池”文本框中输入新池名称，然后单击“保存”。

在您至少配置了一个池后，Tableau Cloud 会在发布过程中自动将某些数据源或虚拟连接与 Bridge 和客户端池相关联。

### 步骤 3：为您的池配置路由规则

路由规则指示 Tableau Cloud 哪个池应为私有网络域（或 IP 地址）以及（可选）一个或多个项目处理实时查询和数据提取刷新。在 Tableau Cloud 的站点**“设置”>“路由规则”**中管理这些规则。有关详细配置步骤，请参见[管理路由规则](https://help.tableau.com/current/online/zh-cn/routing_rules.htm)。

您的组织中的池和路由规则总数不得超过 100 个。

#### 路由基础

路由决策严格基于主机名或 IP 地址做出，并且在使用路由规则时，还会基于包含数据源或虚拟连接的项目。不会评估或使用连接字符串和单独的连接参数进行路由。

#### 规则类型

- **允许**：将匹配的私有网络流量映射到指定的命名池。
- **阻止**：在整个站点中阻止 Bridge 与指定域连接。“阻止”规则未分配池，且适用于整个站点（您不能仅针对特定项目阻止域）。

#### 跨池共享域

如果未确定项目范围，一个域仅映射到一个池。使用路由规则，多个池可以共享同一个域，只要每个规则将该域与唯一的项目集配对。

示例：将同一域路由到不同的池

当多个项目需要使用专用客户端资源访问同一底层主机时：

- 规则 1：主机 `database.myco.lan` + 项目 A → 路由到池 A
- 规则 2：主机 `database.myco.lan` + 项目 B → 路由到池 B

每条规则将主机域与不同的项目配对。因此，两个池可以共享域而不会发生冲突。

#### 管理域和 IP 规范

配置路由规则时，指定数据源连接或虚拟连接中使用的服务器名称或 IP 地址：

- **确切域名**：可以是 FQDN 或 PQDN（例如，mssql.myco.lan、fitness-challenge）。不允许使用端口号。
- **通配符**：使用前导通配符并紧跟句点以涵盖子域（例如，\*.myco.lan）。
- **确切 IPv4 地址**：字面 IPv4 地址（例如 192.168.0.50）。不支持 IPv6 地址。
- **子网范围**：使用 CIDR 表示法定义 IP 范围（例如 10.0.0.0/16）。

注意：请勿在路由规则中使用 `*.tableau.com`。域 `*.online.tableau.com` 用于出站连接的代理筛选。

#### 路由规则语法和指南

指定域和项目以路由或限制 Bridge 流量时，请使用以下规则：

- 池和路由规则的总数不得超过 100。
- 每个域和项目组合都必须是唯一的；无法保存重复的组合。
- 所分配的池中的所有 Bridge 客户端都必须能够访问指定的域或 IP。
- 基于项目的路由会评估包含已发布数据源或虚拟连接的项目，而不是使用它的工作簿或流程。Web 制作的内容仅按域匹配。
- 在创建“允许”规则之前，确保至少存在一个命名池。“默认池”出于向后兼容性仍然可用，但建议使用命名池。
- 可选的前导通配符 (\*) 包含所有子域，并且必须直接后跟句点 (`*.myco.com`)。
- 请勿包括端口号。确切域名可以是 FQDN 或 PQDN。
- 域条目支持字母数字字符 (`A–Z, a–z, 0–9`) 和常用符号 (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`)。

**注意：**请勿在路由规则中使用 `*.tableau.com`。域 `*.online.tableau.com` 用于出站连接的代理筛选。

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">方案</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">描述</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">示例</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取域名</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">可以是 FQDN 或 PQDN。不允许使用端口号。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">域名范围</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用可选的前导通配符 (*) 以包含所有子域。* 后面必须直接跟一个句点。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">确切的 IPv4 地址</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用 IPv4 文字（不允许使用缩写）。不允许使用 IPv6 地址。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">IPv4 地址范围</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用 CIDR 子网掩码表示法包括 IPv4 地址范围。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">阻止规则</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">站点范围拒绝。无论属于哪个池，阻止 Bridge 与整个站点中的匹配主机连接。不接受池分配。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code>（已阻止）</td></tr></tbody></table>

#### 路由规则示例

**示例 1：数据库数据**

假设您希望 Bridge：

- 对位于 `data.lan` 和 `sqlserver.myco.lan.` 中的数据执行数据新鲜度任务。
- 阻止位于 `oracle.myco.lan` 中的数据的数据新鲜度任务。

若要使 Bridge 能够支持此方案，请在站点**“设置”>“路由规则”**中设置以下规则：

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">域</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">规则类型</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">池</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">项目</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">结果</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">允许</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">池 A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">全部</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">刷新 <code>data.lan</code> 中的数据。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">允许</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">池 B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">全部</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">刷新<code> sqlserver.myco.lan</code> 中的数据</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">阻止</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">（无 - 站点范围）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">全部</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">在站点范围内阻止 <code>*.myco.lan</code>（包括<code> oracle.myco.lan</code>）的数据新鲜度任务，而 <code>sqlserver.myco.lan</code> 则通过其显式“允许”规则保持解除阻止。</td></tr></tbody></table>

**示例 2：文件数据**

假设您有文件数据 (`\\fileserv.myco.lan\Shared\employees.csv`)。若要启用 Bridge 对此文件共享的访问，请使用以下域模式之一创建分配给您的目标池的“允许”规则：

- 选项 1： `*.lan`
- 选项 2：`*.myco.lan`
- 选项 3：`fileserv.myco.lan`

注意：主机必须允许对共享文件夹进行网络访问，引用必须使用完整 UNC 路径，并且基于文件的数据源仅支持数据提取刷新。

### 步骤 4：将客户端添加到池

按照以下步骤分配尚未分配到池的客户端。

**注意：**若要支持所有数据的数据新鲜度任务，请确保池中的客户端运行 Bridge 2021.4（或更高版本）。

1. 在 **“取消分配客户端”**表的“Bridge”选项卡上，导航到要分配给池的客户端，然后单击“分配”。
2. 在“池”下拉菜单中，选择要与客户端关联的池。
3. 为要分配给池的每个未分配客户端重复步骤 2。

## 池化疑难解答

**Bridge 刷新作业失败，并出现下列错误之一。**

可能会在“作业”页面和“非数据提取后台任务”管理视图上看到以下错误。

- “errorID=NO\_POOLED\_AGENTS\_ASSIGNED”
    
    此问题是默认池特有的，可能由于以下两种原因之一而发生： 
    
    - 当数据源的服务器地址或 IP 地址与活动路由规则不匹配时。这会导致刷新作业路由到默认池，其中可能没有分配客户端。确保数据源的域和项目存在“允许”路由规则，并且该规则指向活动池。
    - 当默认池中没有客户端时。若要解决此问题，请至少向默认池中添加一个 Bridge 2020.2 （或更高版本）客户端。有关详细信息，请参见[步骤 4：将客户端添加到池](#step4)。
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    如果指定池中没有客户端，则可能会出现此问题。若要解决此问题，请至少向指定池中添加一个 Bridge 2021.4 （或更高版本）客户端。有关详细信息，请参见[步骤 4：将客户端添加到池](#step4)。
- “errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH”
    
    当刷新作业尝试在池中没有至少一个 Bridge 2020.2（或更高版本）客户端的情况下运行时，可能会出现此问题。若要解决此问题，请至少向池中添加一个 Bridge 2020.2 （或更高版本）客户端。有关详细信息，请参见[步骤 3：为您的池配置路由规则](#step3)。
- “errorID=NO\_POOLED\_AGENTS\_CONNECTED”
    
    当池中的任何客户端都无法运行数据新鲜度任务时，可能会出现此问题。有关详细信息，请参见上面的[配置池](#status)部分。
- 客户端中的“errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY”或“errorMessage: Maximum concurrency reached”
    
    如果在给定时间运行的刷新作业数超过客户端池的容量，则可能会出现这些问题。为了帮助解决此问题，您可以执行以下操作： 
    
    - 将其他客户端添加到池中。有关详细信息，请参见[步骤 4：将客户端添加到池](#step4)。
    - 增加每个客户端上的 **connectionPool** 设置的大小。有关详细信息，请参见[更改 Bridge 客户端设置](https://help.tableau.com/current/online/zh-cn/to_sync_change_computer_site.htm#poolcapacity)。
- **“errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE”**
    
    从 Tableau 2021.4 开始，当池中的客户端需要升级到 Bridge 2021.4（或更高版本）以运行数据新鲜度任务时，可能会出现此问题。有关升级客户端的详细信息，请参见[安装 Bridge](https://help.tableau.com/current/online/zh-cn/to_bridge_install.htm#upgrade-bridge)。
- **重复的路由规则或项目不匹配错误**
    
    如果查询无法路由或出错：
    
    - **重复规则**：验证不存在组合了完全相同的域和项目的重复规则。
    - **项目匹配**：验证数据源或虚拟连接是否位于规则指定的项目中。如果将内容移动到另一个项目，请相应地更新规则。
    
    有关更多故障排除指南，请参见[管理路由规则](https://help.tableau.com/current/online/zh-cn/routing_rules.htm)

**Bridge 客户端被注销**

如果在同一 Windows 服务帐户下部署大量客户端，则可能发生此问题。当一个 Windows 服务帐户下运行的客户端超过 10 个时，帐户安全措施可能会导致客户端注销。有关详细信息，请参见[Windows 服务帐户](https://help.tableau.com/current/online/zh-cn/to_bridge_scale.htm#windows)。

**其他潜在的池化问题**

尝试诊断与池化相关的问题时，请考虑查看 Bridge 客户端计算机上客户端的以下日志文件：_tabbridgeclijob\_<进程 id>_、_jprotocolserver\_<进程 id_\>、_stdout\_jprotocolserver\_<进程 id>_。有关详细信息，请参见[更改 Bridge 客户端设置](https://help.tableau.com/current/online/zh-cn/to_sync_change_computer_site.htm#log-config)。

**添加新池导致错误，发生内部系统错误**

如果池和路由规则的组合总数超过 100 的限制，则会发生。