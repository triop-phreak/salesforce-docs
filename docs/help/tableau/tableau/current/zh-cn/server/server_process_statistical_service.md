---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6a1bbdacf070215a42306fa8de4ee003926566df6b42dfd402a4795774caac5
title: Tableau Statistical Service
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 114b0ccf08c053917a16d3cbe07ccd7fd62262fd1707f247ebec3bcef5f1a810
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[跳转到主要内容](#main-content)

# Tableau Statistical Service

Tableau Statistical Service 管理“数据解释”功能背后的统计引擎和 Tableau Server 上的预测建模功能。Tableau Server 2022.1 至 2023.1.x 中提供了此服务。

**注意：**统计服务已在版本 2023.3.0 中停用，并且不再显示在状态页面或 tsm status 命令的输出中。

## 服务器配置

Tableau Statistical Service 会自动安装在安装了 VizQL 的任何节点上。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Tableau Statistical Service 过程的状态在状态页面上可见，并且可以使用 TSM CLI 进行查看。有关详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 进程生成的日志位于 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>statsservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## Tableau Statistical Service 失败时的影响

如果 Tableau Statistical Service 停止工作，“数据解释”功能将不可用，并且包含使用预测函数 MODEL\_PERCENTILE 和 MODEL\_QUANTILE 的计算的视图将不会呈现。

## 性能

如果 Tableau Server 上“数据解释”功能或预测建模功能的使用增加，您可能会从在运行 VizQL 的节点上安装额外的 Tableau Statistical Service 实例中受益。有关配置 Tableau Server 节点拓扑的详细信息，请参见[配置节点](https://help.tableau.com/current/server/zh-cn/config_nodes.htm)。

## 日志文件

Statistical Service 会创建两组日志文件：

- `control_statsservice*.log`：这些日志将包含有关正在启动和正在启用的服务的信息。
- `stdout_statsservice_*.log`：这些日志将包含有关状态和错误的信息。

有关详细信息，请参见[Tableau Server 日志和日志文件位置](https://help.tableau.com/current/server/zh-cn/logs_loc.htm)。