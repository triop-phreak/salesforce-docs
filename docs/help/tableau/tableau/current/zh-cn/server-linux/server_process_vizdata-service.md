---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbac8caa3bd4fa1c9ee4c9af539c6b9dc7ae181b0551a1242b03a5d3dfcc69b2
title: Tableau Server VizData Service
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 400c2d57dc536d582ac8e504cc36e27b3287d0decb7907daa72305648f64f38c
description: Understand the Tableau Server VizData Service for published data sources.
---
[跳转到主要内容](#main-content)

# Tableau Server VizData Service

VizData Service (vizdataservice) 是一项新服务，用于处理与 Tableau Server 上已发布数据源的连接。Tableau Server 上已发布数据源的工作簿查询均由 VizData Service 处理。Prep 流程和数据目录查询由数据服务器处理。

为了确保 VizData Service 的高可用性，请在 Tableau Server 群集中的多个节点上配置一个或多个 VizData Service 进程。

**注意：**自 2024.2.3 起，安装 Tableau Server 至少需要一个 VizData Service 实例。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看 VizData Service 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> VizData Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

VizData Service 失败时会发生什么情况？该实例处理的已发布数据源的请求将失败（无法呈现工作簿视图），但后续请求将被路由到其他正在运行的 VizData Service 实例。假定包含失败的 VizData Service 的节点仍在运行，则失败的进程应会由 Tableau Server 自动重新启动。

`control_vizdataservice_node*.log` 包含有关正在启动和正在启用的服务的信息。

`vizdataservice_node*.log` 包含遇到的错误或问题。

当客户端查询并连接到 Tableau Server 上的已发布数据源时，VizData Service 将取代从 Data Server 到 VizData Service 的一部分客户端流量。如果 VizData Service 进程失败，则通过 VizData Service 运行的查询也将失败。工作簿将失去查询或连接已发布数据源的能力。

### 推荐配置

我们建议您在与 Data Server 具有相同实例的节点上配置 VizData Service 实例，并在节点上启用这两项服务，以提供和管理连接，以便在 Tableau Server 上为各种客户端发布数据源。

我们建议在部署 Data Server 的每个节点上配置 VizData Service 的实例。这些服务将一起提供和管理到 Tableau Server 上已发布数据源的连接。向其他节点添加额外的 VizData Service 实例可提供流程复制，并降低 VizData Service 节点工作簿停机的可能性。

最终，VizData Service 将在与 Tableau Server 上已发布数据源的连接方面取代 Data Server。同时，它仍将与 Data Server 服务共存，以Data Server实现向后兼容。