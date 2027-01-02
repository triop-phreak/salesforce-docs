---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85f6177df32dc7c56fdaff917acd9adce857d0400e1785d90e49e625f8e20960
title: Tableau Server 存储库
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed92fa09bd1167519a7c8e9b8b8aa4429c9f10f6b362248accd03cc6eb4ccd25
description: Understand the Tableau Server Repository PostgreSQL database.
---
[跳转到主要内容](#main-content)

# Tableau Server 存储库

Tableau Server 存储库是用于存储服务器数据的数据库。此数据包括有关 Tableau Server 用户、组和组分配、权限、项目、数据源、工作簿和数据提取元数据的信息以及刷新信息。

存储库也称为 _PostgreSQL_ 存储库或数据库。

**重要信息：**不要直接修改存储库。这样做可能会损坏 Tableau Server。客户对存储库的任何修改都将使 Tableau 不支持您的安装。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">存储库</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看存储库的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">存储库生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## 首选主动存储库

配置 Tableau Server 时，您可以选择将节点指定为首选主动存储库。为存储库故障转移配置 Tableau Server 时，首选主动存储库节点是用于主动存储库的节点。这是可选步骤，如果您不指定首选主动存储库节点，Tableau Server 将在启动时选择主动存储库节点。

若要配置首选主动存储库，请使用 `tsm configuration set` 命令来配置 `pgsql.preferred_host` 选项：

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**注意：**`host_name` 区分大小写，并且必须与 `tsm status -v` 的输出中显示的节点名称匹配。

如果希望 Tableau Server 在启动时选择特定节点，请配置首选主动存储库节点。如果您有要用于主动存储库的特定服务器（例如，具有更多磁盘空间或内存的计算机），或者您在使用自定义管理视图，则可能需要这样做。自定义管理视图具有嵌入式连接信息，该信息引用您为其创建了视图的存储库。有关连接到 Tableau Server 存储库的详细信息，请参见[使用 Tableau Server 存储库收集数据](https://help.tableau.com/current/server-linux/zh-cn/perf_collect_server_repo.htm)。

## failoverrepository 命令

如果发生故障转移，并且您的被动存储库成为主动存储库，它将一直是主动存储库，直至 Tableau Server 重新启动或者您使用 `tsm topology failover-repository` 命令切换回来为止。指定要作为主动存储库的存储库，或者指定应再次成为主动存储库的首选主动存储库（如果已配置）。有关详细信息，请参见[tsm topology failover-repository](https://help.tableau.com/current/server-linux/zh-cn/cli_topology_tsm.htm#TSMFailoverRepository)。

## 此部分中的其他文章