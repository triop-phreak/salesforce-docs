---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56b86cd9e37f4d9a71e5f5aea5c15da5a69681d37985c0e1d84917140ec474f0
title: Tableau Server 文件存储
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a407f440ebc69576fd072aa958f0152c49de35868eeeb45620d77ff195915f2
description: Understand the Tableau Server File Store process for storing extracts.
---
[跳转到主要内容](#main-content)

# Tableau Server 文件存储

本主题介绍配置为在 Tableau Server 上本地运行时的文件存储进程。但是，文件存储可以在本地运行，也可以在 Tableau Server 的外部运行。有关 Tableau Server 外部文件存储的详细信息，请参见[Tableau Server 外部文件存储](https://help.tableau.com/current/server-linux/zh-cn/server_external_filestore_storage.htm)。

Tableau Server File Store 进程控制数据提取的存储。安装文件存储时，除非节点已经具有数据引擎的实例，否则也会安装Data Engine的实例。在高可用 (HA) 环境中，File Store可确保数据提取与其他存储文件节点同步，以便它们在一个文件存储节点停止运行时可用。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看 File Store进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">File Store 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## decommission 命令

如果您希望或需要移除文件存储，则需要首先使用 `tsm topology filestore decommission` 命令停用文件存储。如果在尝试移除文件存储之前未将其停用，则系统会提示您这样做。停用操作会将文件存储置于只读模式，并将实例中包含的任何唯一数据复制到群集中的其他文件存储。在停用文件存储的同时，这将显示在“状态”页面上，将所有唯一内容复制到其他文件存储节点后，停用的节点将显示为准备移除。

### 在文件存储与管理控制器位于同一位置时停用文件存储

当文件存储的实例与 TSM 管理控制器位于同一节点上时，Tableau 的备份速度最快。如果要移除与控制器位于同一位置的文件存储实例，您会收到警告，指出备份性能会受到影响。