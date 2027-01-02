---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3129e0e0ea6871f871bca4d7ce54550c755cf2527cc346291324c3373bd34fd
title: 规划您的 Data Connect 部署
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/zh-cn/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8654bcca65b82c5e47e479083277ec1e3e378eeeb9c6c1fa86551589aa9f9f3
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 规划您的 Data Connect 部署

自 2025 年 9 月起，Tableau Data Connect 不再可用于新部署。我们建议现有客户将其 Data Connect 部署迁移到[私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/data_fresh_sync_section.htm)。Data Connect 将来将停用。

Data Connect 是面向 Tableau Cloud Enterprise 和 Tableau+ 客户的付费订阅服务。购买 Data Connect 后，站点管理员将能够在 Tableau Cloud 的设置页面中配置该服务。

### 基础设施规格

- **计算**：托管 Data Connect 的位置。这可以是裸机或虚拟机，可以位于私有网络或云中。
- **操作系统 (OS)** ：受支持的 Linux 发行版的最新版本和修补版本。
- **存储**：分配存储空间以托管操作系统、Data Connect 及其在执行刷新时创建的数据提取。
- **网络**：计算必须能够连接到您的数据源和公共互联网上的两个位置。

### 节点规格

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>节点数</td><td><p>生产工作负载最小值：每个网络三个节点</p><p>开发/测试工作负载最小值：每个网络一个节点</p></td></tr><tr><td>vCPU</td><td>最低：8 个 vCPU<br>建议：16 个 vCPU 或更多</td></tr><tr><td>内存</td><td>最低：16 GB<br>建议：64 GB 或更多</td></tr><tr><td>根卷</td><td><p>最低：100 GB</p><p>建议：200 GB</p></td></tr><tr><td>可变卷</td><td><p>最低：100 GB</p><p>建议：200 GB</p></td></tr><tr><td><p>存储（两个磁盘）</p><p><b>重要信息</b>：辅助磁盘必须是原始的且未格式化。</p></td><td><p>根磁盘 <br>最低：200 GB 磁盘空间 <br>建议：大于 300 GB</p><p>辅助磁盘<br>最低：200 GB<br>建议：大于 500 GB</p></td></tr><tr><td>权限</td><td>主机的 root 访问权限</td></tr></tbody></table>

### Linux 操作系统

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>支持的发行版</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### 网络规格

有关 Data Connect 组件关系的详细信息，请参见[架构](https://help.tableau.com/current/online/zh-cn/data_connect_about_overview.htm#Architec)。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>代理筛选</td><td>请参见<a href="https://help.tableau.com/current/online/zh-cn/to_bridge_security.htm">可选的转发代理筛选</a>。</td></tr><tr><td>在端口 443（应用程序层）上与 Tableau Cloud 双向通信</td><td rowspan="2">每个 Tableau Cloud pod 的 IP 地址范围都是唯一的。若要确定您的 IP 地址范围，请参见<a href="https://help.tableau.com/current/pro/desktop/zh-cn/publish_tableau_online_ip_authorization.htm" target="_blank">授权访问发布到 Tableau Cloud 的云数据</a>。</td></tr><tr><td>在端口 80（应用程序层）上的认证验证出站请求</td></tr><tr><td>在端口 443 上进行出站 TLS 客户端身份验证，并进行双向 TLS 身份验证 <br>（业务流程层）</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>完全限定域名 (FQDN) 的出站列表<br>（业务流程层）</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>内部网络</p></td><td><p>群集节点需要与 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 相同的数据源网络访问权限。</p></td></tr><tr><td><p>入站网络规则</p><p>若要在环境中的节点之间启用通信，请在节点上为这些端口配置网络规则。<br></p></td><td><p>端口范围：</p><ul><li>53，TCP</li><li>6443，TCP</li><li>2379-2380，TCP</li><li>10250，10255，TCP</li><li>10259，10251，TCP</li><li>10257，10252，TCP</li><li>30000-32767，TCP</li><li>8285，8472，UDP</li><li>8500，TCP</li><li>8600，UDP</li><li>8301，TCP/UDP</li><li>9099，TCP</li><li>5656，TCP</li><li>4789，UDP</li></ul></td></tr><tr><td>Tableau Cloud 权限</td><td>站点管理员角色和访问数据源的凭据。</td></tr><tr><td>数据源</td><td>Data Connect 当前支持且可通过群集进行网络访问的数据源的身份验证方法。</td></tr></tbody></table>

### 数据库访问

Data Connect 使用 Tableau 连接器连接到不同数据库来使数据保持最新。其中一些连接器需要驱动程序来与数据库通信。若要获取 Data Connect 支持的连接器的驱动程序，请转到 Tableau [驱动程序下载](http://www.tableau.com/zh-cn/support/drivers)并筛选到 Linux。Data Connect 仅支持 Linux 驱动程序。确保使用针对每个数据库列出的说明。

### 数据库身份验证

数据源、Prep Conductor 流程或虚拟连接所连接到的基础数据通常需要身份验证。如果需要身份验证，发布者或所有者可以配置如何获取数据库凭据。

#### 数据源

数据源的身份验证配置选项包括_“提示用户”_或_“嵌入式密码”_。

- 如果数据源设置为提示用户，则数据库凭据不会随连接一起存储。这意味着，打开数据源（或使用数据源的工作簿）的用户必须输入自己的数据库凭据才能访问数据。
- 如果数据源设置为包含嵌入的密码，则数据库凭据将随连接一起保存，并由访问数据源（或刷新数据源）的任何人使用。

有关详细信息，请参见[设置凭据以访问您发布的数据](https://help.tableau.com/current/pro/desktop/zh-cn/publishing_sharing_authentication.htm)。

#### Tableau Prep Conductor 和虚拟连接

数据库凭据存储在 Prep 流程或虚拟连接中。对于 Prep 流程，凭据在 Prep Conductor 流程运行时使用。对于虚拟连接，任何访问虚拟连接的人都可以使用这些凭据。

有关数据源凭证管理的详细信息，请参见[Data Connect 安全性](https://help.tableau.com/current/online/zh-cn/data_connect_security.htm)。

## 容量规划

管理员可以使用多种工具来管理 Data Connect 上的工作负载容量。

![Data Connect 服务的组件包括私有网络、池、群集和节点。](/tableau/current/zh-cn/online/zh-cn/Img/data_connect_object_relationship.png)

### 群集管理

Data Connect 群集是访问指定私有网络内的数据的节点群集。这些节点可以访问其网络内已配置为访问的任何数据库。该群集所有节点上的所有 Bridge 客户端都可以处理有权访问群集的任何站点的工作负载。为了增加群集的容量，您可以向群集添加节点以增加吞吐量或增加计算机的大小（CPU、内存等）。

### 使用池实现负载平衡

每个群集使用一个池来平衡群集中所有 Bridge 客户端的流量负载。每个群集内有多个节点可确保您有多个 Bridge 客户端可用于处理与池相关的流量。对于添加到池的每个域，到该域的所有流量都会在群集中实现负载平衡。无法将域添加到站点上的多个池中。这种设计可确保流量得到适当的路由。

### 站点限制

对 Data Connect 交付的作业强制实施站点限制，以确保 Tableau Cloud 上的所有客户都能获得良好的体验。强制实施的限制与针对 Tableau Bridge 强制实施的限制相同，因为 Data Connect 代表您部署 Tableau Bridge 来为数据库查询提供服务。有关这些限制的详细信息，请参见[Bridge 站点容量](https://help.tableau.com/current/online/zh-cn/to_bridge_site_capacity.htm)。

有关容量规划的详细信息，请下载白皮书[使用 Tableau Cloud 访问您的私有网络数据](https://www.tableau.com/zh-cn/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)。