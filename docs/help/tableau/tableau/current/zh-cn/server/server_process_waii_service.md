---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 307f5a62b8cd98b280861ef77f4259c0ca34e4788e0a737b0e04f3a5acdc0af2
title: Tableau Server WAII 服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06c1e822a860b9de6fe273e49b18f25bbf42456b19991b2052ea681534ef0302
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[跳转到主要内容](#main-content)

# Tableau Server WAII 服务

WAII 服务从 Tableau Server 2026.3.0 开始安装，并支持“面向业务用户的对话式分析”功能。

如果您拥有 Server+ 许可证，则可以使用 WAII 服务。

**重要信息：**此服务需要 PostgreSQL（存储库）的特定配置，如果缺少该配置，则无法安装或启用。有关详细信息，请参见[关于 Tableau Server 和 PostgreSQL 中的 pgvector 扩展程序](https://help.tableau.com/current/server/zh-cn/server_repository_pgvector.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在状态页面上以及使用  Tableau Server WAII Service 命令通过 TSM 命令行查看 <code>tsm status -v</code> 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 进程生成的日志位于 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>waiiservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## WAII 服务失败时的影响

如果 WAII 服务停止工作，仪表板中的 Tableau Agent 将显示错误且不可用。

## 拓扑和配置

默认情况下，WAII 服务与 [Hyper HBI 服务](https://help.tableau.com/current/server/zh-cn/server_process_hyper-hbi.htm) 一起安装在初始节点上。我们建议您将这些服务转移到其他节点（未托管 Tableau 管理服务的节点），并将两者并置在同一节点上。

您只能安装 WAII 服务的单个实例。有关配置 Tableau Server 节点拓扑的详细信息，请参见[配置节点](https://help.tableau.com/current/server/zh-cn/config_nodes.htm)。

## 性能和规模建议

WAII 服务可能会占用大量 CPU 和 RAM。我们建议您通过将 WAII 和 HyperHBI 服务隔离到单独的节点或添加服务器资源来监视 Tableau Server 并根据需要调整部署。对于大型群集，建议使用具有 64GB RAM 的节点。