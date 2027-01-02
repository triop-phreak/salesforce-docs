---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 832d6c6090856bd9d8cf6b655f7fe229c9876eeb0b73d608c39917e556155612
title: Tableau Server 资源限制管理器
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfcc57499c8095a003403ab7c7cf9937223e41873452d5045fd7f20c5adfdd9e
description: Understand the Tableau Server Resource Limits Manager process.
---
[跳转到主要内容](#main-content)

# Tableau Server 资源限制管理器

此进程是 Tableau Server 2022.1 中引入的。

Tableau Server 资源限制管理器跟踪与设置的资源限制相关的后台程序资源使用情况，以确保正确应用资源限制。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Resource Limits Manager 的状态仅在 TSM CLI 中可见。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p> Content Exploration Service 生成的日志位于 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code> 中。</p><ul><li>配置日志包含在后台程序日志中</li><li>资源消耗日志包含在 vizportal 日志中。</li></ul><p>有关详细信息，请参见<a href="https://help.tableau.com/v0.0/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</p></td></tr></tbody></table>

资源限制管理器默认自动安装在 Tableau Server 的初始节点上。我们不建议在 Tableau Server 的其他节点上添加更多进程或进行配置。

最大内存使用量设置为 512 MB。

**当资源限制管理器失败时会发生什么？**

将不再应用资源限制，但作业将继续使用可用的后台程序资源运行。该行为将类似于没有设置资源限制的情况。

您可以使用 tsm 命令 - tsm status -v 查看状态