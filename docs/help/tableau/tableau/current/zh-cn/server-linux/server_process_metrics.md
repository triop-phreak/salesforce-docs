---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e5682d71b15b4bc2465f15bd0b3104da8b887fd9680c0a076751b9be7b8ef22
title: Tableau Server 指标服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81fa5b27f2e1cf60dd1579abbf84f560aa9ad4c0ac555d97aa8104c951b15fc7
description: Understand the retired Tableau Server Metrics Service.
---
[跳转到主要内容](#main-content)

# Tableau Server 指标服务

**旧版指标功能的停用**

Tableau 的旧版指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。2023 年 10 月，Tableau 停用了将旧版指标嵌入到 Tableau Cloud 和 Tableau Server 版本 2023.3 的功能。借助 Tableau Pulse，我们开发了一种改进的体验来跟踪指标和询问数据问题。有关详细信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)以了解新体验，并参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)了解已停用的功能 。

指标服务负责在 Tableau Server 中读取和写入指标数据。需要该服务才能使指标正常工作。若要使指标服务具备高可用性，请在群集的多个节点上配置一个或多个该服务的实例。我们建议您在运行应用程序服务器 (VizPortal) 的每个节点上至少配置一个实例。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在 TSM“状态”页面上以及使用<code>tsm status -v</code> 命令通过命令行查看Metrics Service的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Metrics Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## 指标服务失败时的影响

指标服务是指标在 Tableau Server 上正常运行所必需的。为了尽量减少问题，请在服务器安装中安装多个该服务的实例。如果您有 Tableau Server 的单节点实例，请在节点上至少配置该服务的两个实例。如果指标服务停止工作，则正在处理中的任何指标请求都将失败。后续请求将路由到该服务正常运行的服务。

## 多节点群集中的指标服务

指标服务是指标在 Tableau Server 上正常运行所必需的。为了尽量减少问题，请在服务器安装中安装多个该服务的实例。在多节点安装中，我们建议您在运行应用程序服务器 (VizPortal) 的每个节点上至少配置一个指标服务实例。这提供了冗余和最高的性能。

## 指标服务的日志文件

指标服务会创建两组日志文件：

- `control-metrics*.log`。这些日志将包含有关正在启动和正在启用的服务的信息。
- `metrics_*.log`。任何错误或问题会记录在此处。

有关详细信息，请参见[日志文件快照（将日志存档）](https://help.tableau.com/current/server-linux/zh-cn/logs_archive.htm)。