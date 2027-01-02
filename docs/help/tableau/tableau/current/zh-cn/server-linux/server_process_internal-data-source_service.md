---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48f25cb1ede7a1f647327aab10fcd7e600ee2f831d3ff833a9ae02a6a6b313b0
title: Tableau Server 的“内部数据源属性”服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 700ef04b036b6d4e8152fae5539ef8fff36f8a69e9b39b3cf043a64cc9a851fe
description: Understand the Tableau Server Internal Data Source Properties service.
---
[跳转到主要内容](#main-content)

# Tableau Server 的“内部数据源属性”服务

Tableau Server 的“内部数据源属性”服务在版本 2020.1.0 中引入，并与“数据源属性”服务通信。它由 Tableau Server 内部管理，管理员无法配置。

系统会在具有“数据源属性”服务实例的任何节点上自动配置“内部数据源属性”服务的实例。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">“内部数据源属性”服务</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在“状态”页面上以及使用<code> tsm status -v</code> 命令通过命令行查看“内部数据源属性”服务的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">“内部数据源属性”服务生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## “内部数据源属性”服务的日志文件

“内部数据源属性”服务会创建两组日志文件：

- `control-tdsnativeservice_*.log`。这些日志将包含有关正在启动和正在启用的服务的信息。
- `nativeapi_tdsnativeservice_*.log`。任何错误或问题会记录在此处。

有关详细信息，请参见[日志文件快照（将日志存档）](https://help.tableau.com/current/server-linux/zh-cn/logs_archive.htm)。

## 多节点群集中的“内部数据源属性”服务

系统会向配置了“数据源属性”实例的任何节点中添加“内部数据源属性”服务的一个实例。由于“内部数据源属性”服务由 Tableau 内部管理，因此管理员无法配置与该服务相关的任何内容。