---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12f42f0790e74f7045e2f7e1e094058da8a7465303d283a3afa894b34725ccee
title: Tableau Server VizData Native Service
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e633615705b960d276409575a3e668d1d88a896359bdb911135bb4d8e0390e71
description: Understand the Tableau Server VizData Native Service.
---
[跳转到主要内容](#main-content)

# Tableau Server VizData Native Service

VizData Native Service 是与 VizData Service 通信并管理 Tableau Server 上发布的数据源连接和会话的核心服务。该服务由 Tableau Server 内部管理，管理员无法配置。VizData Native Service 的实例会自动配置在任何具有 VizData Service 实例的节点上，并进 行一对一映射。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看 VizData Native Service 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> VizData Native Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

如果 VizData Native Service 出现故障，Tableau Server 会在几秒钟内自动重新启动该进程。任何错误或问题会记录在 `nativeapi_vizdatanativeservice_*.txt` 中。

`control_vizdatanativeservice_node*.log` 包含有关正在启动和正在启用的服务的信息。

VizData Native Service 的实例会在每个节点上自动扩大或缩小，以匹配 VizData Service 的实例数量，并由 Tableau 内部管理。管理员无法配置与该服务相关的任何内容。

为了确保发布数据源连接正常，VizData Service 和 VizData Native Service 都应在正常状态下运行以满足请求。默认情况下，更新或全新安装后，两种服务都会添加到安装了 Data Server 的节点。