---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a83d80ce73e36cc6837eb4e70db53b417ca83770896446d4017c4a9a973026d7
title: Tableau Server TSM 维护服务
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2e7bed6131461f0a9c1709f96638e4a5dfd365202d00db2e27c321de10b2d68
description: Understand the Tableau Server TSM Maintenance Services.
---
[跳转到主要内容](#main-content)

# Tableau Server TSM 维护服务

群集的每个节点上都安装了三种 TSM 维护服务：数据库维护、备份/还原和站点导入/导出。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance、Backup/Restore和Site Import/Export。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在“状态”页面上看不到 TSM 维护服务的状态。请使用 TSM CLI 来查看状态。有关详细信息，请参见<a href="https://help.tableau.com/v0.0/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Service Manager 进程生成的日志位于 <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code> 的 <code>databasemaintenance</code>、<code>backuprestore</code> 和 <code>siteimportexport </code>目录中。有关详细信息，请参见<a href="https://help.tableau.com/v0.0/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

除非管理员启动了需要这些服务的特定维护任务，否则这些服务将保持停止状态。这些服务不需要其他高可用性配置。这些服务仅用于维护任务（例如备份和还原），不应影响最终用户的 Tableau Server 功能。