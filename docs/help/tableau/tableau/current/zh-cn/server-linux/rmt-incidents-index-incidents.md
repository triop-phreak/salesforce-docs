---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8eea3be1c44ccdad2b818607f55819a3d3ccc001ab61ca67d72f6d48a2e541d9
title: Tableau Resource Monitoring Tool - 事件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 950c1da3c9697034225362595c9df210ccf2bb45fcba3de2c198c643c706b503
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool - 事件

针对不寻常且可能需要人工注意的事件报告事件。可以在全局级别为各种事件配置事件，也可以为每个环境自定义事件。

若要查看针对某个环境报告的当前事件，请在选择环境后，从“事件”菜单中选择“所有事件”，以查看记录和报告的所有事件的列表。

您也可能会通过电子邮件或 Slack 收到通知，具体取决于您的通知设置。若要详细了解通知的工作方式，请参见[通知](https://help.tableau.com/current/server-linux/zh-cn/rmt-config-configGui.htm#notifications)。

您通常可以将事件分为两种类型：

1. 默认设置且无法更改的事件。我们将这些事件称为**“系统定义的事件”**。
2. 您可以配置的事件。我们将这些事件称为**“可配置事件”**。

所有事件都有一个事件严重性级别。严重性级别是专门定义的。对于系统定义的事件，Resource Monitoring Tool 设置严重性级别，对于可配置的事件，您可以根据适合您的环境的内容设置严重性级别。

下面列出了严重性级别：

| 严重程度级别 | 键 | 描述 |
| --- | --- | --- |
| 信息 | `information` | 当您希望了解不会导致服务中断的事件时。 |
| 警告 | `warning` | 可能导致服务中断的事件。 |
| 严重 | `critical` | 导致重大服务中断或服务完全关闭的事件。 |

## 系统定义的事件

以下是默认设置且无法更改的系统事件列表。

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">事件</th><th style="text-align: left;">事件级别</th><th style="text-align: left;">描述</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">代理关闭</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">当一个或多个代理关闭，并且 RMT Server 无法与代理通信时，系统将记录并报告事件。</td></tr><tr class="odd"><td style="text-align: left;">代理未获许可</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>如果 Tableau Server 未获得使用 Tableau Resource Monitoring Tool 的适当许可，或者由于连接问题的原因，可能会发生这种情况。有关可能原因的详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-agents-unlicensed.htm" class="xref">代理事件</a>。</p></td></tr><tr class="even"><td style="text-align: left;">环境关闭</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">当 Tableau Server 处于脱机状态时，系统将记录并报告事件。</td></tr></tbody></table>

## 可配置事件

这些事件可以根据您的环境特征和组织优先级进行配置。以下是您可以配置严重性级别和/或阈值的事件：这些链接提供了有关您可以为每个事件配置的内容的更多详细信息。

- [数据提取失败事件](https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-extract-failure.htm)
- [硬件事件](https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-hardware.htm)：包括 CPU 使用率、内存使用率、内存可用性、磁盘空间和磁盘队列长度。
- [Hyper 假脱机事件](https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-hyper-spooling.htm)
- [查询缓慢事件](https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-slow-query.htm)
- [慢速视图事件](https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-slow-view.htm)

在全局级别配置事件：

1. 从“管理”菜单中，选择“全局配置”。
2. 在“事件”选项卡中，配置事件的阈值和严重性级别。

全局配置应用于现有环境或创建的任何新环境，除非环境使用自定义阈值。

## 此部分中的其他文章