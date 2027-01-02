---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40ed8888bb95ef345df5c68d13246b25fd03cc7f43dfb76fc86a3cdae5c021a0
title: Tableau Server Data Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcf612338a51df701b00efdcb244a00293ca85d49667f4e5ba8cc65f61c0e72a
description: Understand the Tableau Server Data Server process for published data sources.
---
[跳转到主要内容](#main-content)

# Tableau Server Data Server

Data Server 管理与 Tableau Server 上已发布数据源的连接。若要使 Data Server 具备高可用性，请将一个或多个 Data Server 进程配置为在群集的多个节点上运行。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看 Data Server 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Data Server 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

如果 Data Server 进程失败，将会发生什么情况？通过 Data Server 进程运行的查询将失败，从而导致视图呈现、数据提取刷新或通知失败。只要有一个正常工作的 Data Server 可接受重新路由的请求，后续的请求（包括重试的失败操作）就会成功。

Tableau Server 不依赖于 Data Server 来运行；但是，如果没有正在运行的 Data Server，服务器上的工作簿将无法查询或连接到发布的数据源。不为其任何数据源使用 Data Server 的任何视图仍将正常工作。