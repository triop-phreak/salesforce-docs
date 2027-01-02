---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2596e7f9397a04fe4d165529b6c24d078ae8b978e294c6d1246d0eb757f0b99e
title: Tableau Server VizQL Data Service
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a98f4368a8ce6e6cbb93383ec8beff816c88095bb68c7a1f9ba2ed4b850074f8
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[跳转到主要内容](#main-content)

# Tableau Server VizQL Data Service

VizQL Data Service (VDS) 是一种 API，允许您通过编程查询而不是可视化项来访问 Tableau 中的已发布数据源。

若要使 VizQL Data Service 具备高可用性，请将一个或多个 VizQL Data Service 进程配置为在群集的多个节点上运行。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">除非服务已禁用，否则可在“状态”页面上查看 VizQL Data Service 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">VizQL Data Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

如果 VizQL Data Service 进程失败，将会发生什么情况？通过 VizQL Data Service 进程运行的查询将失败，导致所有编程查询都无法直接访问客户应用程序中的已发布数据源、自动化工作流程等。Tableau Server UI 和可视化项创建不依赖于 VizQL Data Service 来运行。

节点上运行的默认 VizQL Data Service 进程是一个。高可用性需要配置冗余的 VizQL Data Service 和 VizData Service 实例。如果多个 VizQL Data Service 进程正在运行，则单个进程失败将导致任何查询失败，并导致在失败时查询结果丢失。将来的任何请求将传送到 Tableau Server 群集上其他工作正常的 VizQL Data Service 进程。