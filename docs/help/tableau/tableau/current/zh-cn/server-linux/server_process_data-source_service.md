---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11060bb966a3b71dcc34addc56b7731e1eb99cf18e78b624ef48830730102568
title: Tableau Server 的“数据源属性”服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b646df4db2651ce5fc6447cd5542267606786ec030257c4fd414e4e0b54be2c3
description: Understand the Tableau Server Data Source Properties service.
---
[跳转到主要内容](#main-content)

# Tableau Server 的“数据源属性”服务

Tableau Server 的“数据源属性”服务在版本 2020.1.0 中引入，为从应用程序服务器 (VizPortal) 发布到“数据问答”（Ask Data）功能等客户端服务的已发布数据源提供元数据。

> [!WARNING]
> 
> **注意**：Tableau 的‘数据问答’（Ask Data）功能于 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已停用。

“数据源属性”服务的一个实例在 Tableau Server 的初始节点上配置。您可以在初始节点上或多节点安装中的其他节点上添加其他实例。您需要在具有应用程序服务器实例的任何节点上至少配置一个“数据源属性”服务的实例。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">“数据源属性”服务</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在“状态”页面上以及使用<code> tsm status -v</code> 命令通过命令行查看“数据源属性”服务的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">“数据源属性”服务生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## “数据源属性”服务的日志文件

“数据源属性”服务会创建两组日志文件：

- `control-tdsservice*.log`。这些日志将包含有关正在启动和正在启用的服务的信息。
- `tdsservice_*.log`。任何错误或问题会记录在此处。

有关详细信息，请参见[日志文件快照（将日志存档）](https://help.tableau.com/current/server-linux/zh-cn/logs_archive.htm)。

## 多节点群集中的“数据源属性”服务

如何在多节点群集中配置“数据源属性”服务取决于配置节点的方式。在 Tableau Server 的任何安装中，您至少必须有一个该服务的实例。此外，您需要在配置为具有应用程序服务器 (VizPortal) 的任何节点上至少配置“数据源属性”的一个实例。