---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df030c912a48dca2461d2c474eb58deab651cd487dc065ba55215469bcabadd9
title: 管理 Data Connect
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/data_connect_admin.md
canonical_url: https://help.tableau.com/current/online/zh-cn/data_connect_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d437abf41754073ee4edadd9ce57dd3f961919db81efe074701e795d1219995
description: Manage Data Connect nodes, licenses, health, and capacity in a shared responsibility model.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 管理 Data Connect

自 2025 年 9 月起，Tableau Data Connect 不再可用于新部署。我们建议现有客户将其 Data Connect 部署迁移到[私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/data_fresh_sync_section.htm)。Data Connect 将来将停用。

Data Connect 采用责任共担模式运行。在这种模型中，客户提供物理或虚拟计算资源，Tableau 在这些资源上托管和管理 Data Connect Kubernetes 群集。Tableau 通过远程管理、监控和维护 Kubernetes 群集来减少管理开销。在这种模型中，Tableau 负责安全地操作数据连接服务，客户负责管理基础设施和网络层。

![](/tableau/current/zh-cn/online/zh-cn/Img/data_connect-security_616x420.png)

## 管理 Data Connect 节点

作为责任共担模型的一部分，Tableau 负责对部署在 Data Connect 节点上的 Bridge 客户端的运行状况进行故障排除。您负责节点本身的运行状况，保持计算机最新且运行正常并管理网络连接。为了支持管理 Data Connect 节点，当需要节点操作时，Tableau 将在 Tableau Cloud 中提供通知。

### 节点许可证

Data Connect 按节点许可，可供使用 Tableau Cloud Enterprise 或 Tableau+ 版本的客户购买。节点一次只能会添加到一个群集。在[关于 Data Connect](https://help.tableau.com/current/online/zh-cn/data_connect_about_overview.htm)中了解详细信息。

节点许可证在 Tableau Cloud Manager 租户上的所有站点之间共享。这使您可以跨不同站点共享群集，而无需支付单独的节点许可证费用。如果您发现在设置群集之前 Data Connect 节点许可证已被消耗，则意味着租户上的另一个站点已经设置了 Data Connect 节点。考虑与租户上的其他站点共享 Data Connect 节点以降低总体成本。

### 监视节点运行状况

如果某个节点变得不正常或与 Tableau Cloud 失去连接，则会向 Tableau Cloud 站点管理员提供详细信息。

提供节点利用率百分比，以便近乎实时地监控您的部署。提供的值每 15 秒刷新一次，当您刷新浏览器时将显示更新的值。当节点计算机的 CPU 利用率超过 90% 或内存负载超过 80% 时，Tableau Cloud 用户体验中将显示通知。

有关解决节点问题的详细信息，请参见[服务初始化和运行状况故障排除](#Troubles)。

### 在群集中添和移除节点

可以在群集中添加和移除节点以适应不同的使用模式。但是，它们每次只能服务于一个群集，并不适用于在群集之间进行动态更改。若要添加或移除节点，您必须是群集所有者站点上的站点管理员。请参见[从现有群集添加节点](https://help.tableau.com/current/online/zh-cn/data_connect_setup.htm#add-node)和[从现有群集中移除节点](https://help.tableau.com/current/online/zh-cn/data_connect_setup.htm#remove-node)。

### 管理节点容量

随着 Data Connect 工作负载的增长，您可能会开始遇到最初提供的现有基础设施的限制。扩展 Data Connect 服务容量有两种方法。第一种方法是增加用于 Data Connect 节点的计算机的大小。第二种方法是增加群集中的节点数量。

增加计算机的 CPU 将特别有利于节点上的实时查询和嵌入式数据源数据提取的吞吐量。增加内存将特别有利于节点上已发布数据源数据提取的性能。

增加群集内的节点数量将增加整个系统的吞吐量。

有关容量规划的详细信息，请下载白皮书[使用 Tableau Cloud 访问您的私有网络数据](https://www.tableau.com/zh-cn/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)。

### 更改现有节点

在 Data Connect 积极部署期间，您可能需要对节点基础设施进行操作更改。这可以包括向您的基础设施添加内存或 CPU、轮换节点新计算机或在节点上执行维护。

更改节点身份（主机名或 IP 地址）或以其他方式影响网络可用性将导致 Data Connect 节点停机。

如果要更改节点身份（主机名或 IP 地址），则需要在进行更改之前采取额外步骤删除 Tableau Cloud 中的节点，然后在更改完成后将该节点作为新节点加入。

**示例场景 #1：无需重启即可向现有计算机添加资源**

一些云提供商允许您向现有计算机添加资源（CPU/内存），而无需重新启动计算机。在这种情况下，不需要进行任何 Data Connect 更改，并且服务将利用额外的资源而不需要 Data Connect 操作。

**示例场景 #2：进行需要重新启动计算机但不影响网络或计算机身份的更改**

通常，计算机维护或为现有计算机添加资源（CPU/内存）需要重新启动计算机本身，但不会影响计算机身份或网络。在这些情况下，需要重新启动的节点将在重新启动期间与 Tableau Cloud 断开连接。重新启动后，还需要在计算机上启动 Data Connect 服务。此过程完成后（通常少于 1 小时），节点将在 Tableau Cloud 中显示为“可用”。启用 Data Connect不需要其他操作。

如果您意外更改了计算机身份，请参见“示例场景 #3”。

如果在维护期间意外影响计算机的网络，请参见[服务初始化和运行状况故障排除](#Troubles)。

**示例场景 #3：进行需要更改节点身份（主机名或 IP 地址）的更改**

在此场景中，您必须先删除节点以断开节点与 Tableau Cloud 的连接，然后再进行任何更改。节点断开连接后，进行必要的维护，并将节点添加回群集。

**示例场景 #4：进行影响网络的更改**

如果您组织中的另一个团队或第三方为您托管计算机，这种场景最为常见。如果他们对计算机进行维护并且影响计算机的网络，则该节点将在 Tableau Cloud 中变得不可用。为了解决此问题，您需要解决网络问题，在某些情况下，还需要重新启动计算机。有关适当网络配置的更多详细信息，请参见[服务初始化和运行状况故障排除](#Troubles)。

## 共享 Data Connect 群集

Tableau Cloud 租户 (Tableau Cloud Manager) 上的所有站点都可以使用 Data Connect 群集及其对应的节点。共享基础设施可降低在 Tableau Cloud 部署中运行 Data Connect 的成本。共享群集允许租户内不同站点上的查询使用相同的节点基础设施。

群集共享后，共享站点上的站点管理员将负责在其站点中设置池。建立池之后，站点上的查询将开始使用 Data Connect 来处理发送到池中指定的域的查询。

请参见[（可选）步骤 4：跨站点共享群集](https://help.tableau.com/current/online/zh-cn/data_connect_setup.htm#\(Optiona)。

### 共享群集的角色和职责

群集所有者和群集接收者共同管理共享群集。

#### 群集所有者

最初配置 Data Connect 群集的站点的站点管理员称为_群集所有者_。群集所有者负责代表使用该群集的所有站点确保 Data Connect 节点的运行状况。群集所有者还负责配置拥有群集的站点上的池，以及监视该站点的各个查询的运行状况。但是，配置池和监控所有其他站点上各个查询的运行状况将由配置这些池的站点负责。

#### 群集接收者

最初未配置 Data Connect 群集的站点的站点管理员称为_群集接收者_。群集接收者无法了解节点的运行状况，也无法从其站点对节点运行状况采取措施。群集接收者站点管理员仅负责建立池和监控各个查询的运行状况。

任何有关跨站点节点运行状况的通信都必须在 Tableau Cloud 之外进行。

#### 共享群集职责摘要

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>职责</th><th>群集所有者</th><th>群集接收者</th></tr><tr><td><p>设置</p></td><td><p>群集设置</p><p>网络配置</p><p>为所有站点安装驱动程序</p><p>为所有接收者站点添加基本映像</p></td><td>向群集所有者提供池 ID 和驱动程序要求</td></tr><tr><td>启用</td><td>共享群集</td><td>&nbsp;</td></tr><tr><td>池配置</td><td>由所属站点的站点管理员管理</td><td>由接收站点的站点管理员管理</td></tr><tr><td>监视</td><td>群集所有者在群集级别监控 Data Connect 运行状况</td><td>&nbsp;</td></tr><tr><td>刷新令牌（90 天）</td><td>在自己的站点上进行刷新</td><td>在自己的站点上进行刷新</td></tr><tr><td><p>刷新基本映像</p><p>注意：</p><ul><li><p>流量将暂停，直到 pod 恢复运行状态。</p></li><li><p>如果您使用较旧的 Bridge 客户端版本运行 Data Connect，并且我们的团队已在云中升级了基础映像版本，则下次刷新基础映像时，将选择升级的 Bridge 客户端版本。</p></li></ul></td><td>在自己的站点上进行刷新</td><td>在自己的站点上进行刷新</td></tr><tr><td>查询运行情况</td><td>在自己的站点上进行监控</td><td>在自己的站点上进行监控</td></tr></tbody></table>

## 服务初始化和运行状况故障排除

Data Connect 使用责任共担模型在您的环境中部署 Tableau Bridge 并使私有网络数据保持最新。本故障排除部分涵盖设置 Data Connect 时可能出现的问题以及导致现有群集和节点不可用的问题。

![](/tableau/current/zh-cn/online/zh-cn/Img/data_connect_setup_526x514.png)

如果您遇到启动问题，请验证以下连接和访问：

- Data Connect 基础设施、群集和容器需要通过网络访问业务流程提供程序服务（上图中的 #2）和 Tableau Cloud（仅出站，#5）。
- Data Connect 基础设施、群集、容器和代理需要通过网络访问您的数据库 (#6)。

请参见[网络规格](https://help.tableau.com/current/online/zh-cn/data_connect_get_started.htm#Networki)。

## 监控 Data Connect 查询运行状况

Data Connect 部署并管理 Bridge 客户端。各个 Bridge 客户端负责处理发送到您的私有网络数据的查询。若要了解详细信息，请参见[架构](https://help.tableau.com/current/online/zh-cn/data_connect_about_overview.htm#Architec)。

Tableau Cloud 中提供了多种监视解决方案，可帮助您管理 Data Connect 处理的各个查询的不同监控场景。所有这些解决方案均可供所有管理员使用。管理员可以向非管理员用户提供“在线管理见解”和活动日志。

**实时监控**

- “作业”页面：监控过去 24 小时内执行的作业的实时数据数据提取作业状态。请参见[在 Tableau Cloud 中管理后台作业](https://help.tableau.com/current/online/zh-cn/server_backgrounder_job_management.htm)。
- 管理视图：监控实时数据提取作业的状态和性能。包括近期工作历史记录以供长期分析。请参见 [查找管理视图](https://help.tableau.com/current/online/zh-cn/adminview.htm)。

**历史分析**

- 在线管理见解：使用在您的环境中发布的 Tableau Cloud 数据源监控作业状态和性能。此数据每天更新，并显示历史数据以供长期分析。如果需要，可以与非管理员用户共享。请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。
- 活动日志：使用日志数据来监控作业状态和性能，日志数据可以根据您的分析需要保存。如果需要，可以与非管理员用户共享此数据。仅适用于 Tableau Cloud Enterprise 和 Tableau+ 客户。请参见[活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_overview.htm)。

请注意，对于共享 Data Connect 群集，Data Connect 查询的监控是在站点级别进行管理的。站点管理员只能监控使用其站点中的池的查询。

有关通过各种用户场景监控各个作业的完整描述，请下载白皮书[使用 Tableau Cloud 访问您的私有网络数据](https://www.tableau.com/zh-cn/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)。

有关对各个错误进行故障排除的信息，请参见“解决单个查询的错误”。