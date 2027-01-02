---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8544fc88baa1794b0eb5dd249315a800963e0184970fc3c96ebbe93090cb01a4
title: Hyper HBI 服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1eba055a8049a0ae5d584c4a147ab67b0c8c928508a96a500fd11692b4c26c82
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[跳转到主要内容](#main-content)

# Hyper HBI 服务

Hyper HBI 服务支持 WAII 自然语言查询。它运行一个专用的 Hyper 进程，该进程执行由 Waii 服务生成的 AI 生成 SQL，并通过 Arrow Flight UDF 调用 HBI (VizQL Data Service)。它独立于提供数据提取查询服务的标准 Hyper 进程。

如果您拥有 Server+ 许可证并启用了 WAII 功能，则可以使用 Hyper HBI 服务。启用 FIPS 模式时不可用，因为 Waii 服务与 FIPS 不兼容。

**重要信息：**此服务需要 PostgreSQL（存储库）的特定配置，如果缺少该配置，则无法安装或启用。有关详细信息，请参见[关于 Tableau Server 和 PostgreSQL 中的 pgvector 扩展程序](https://help.tableau.com/current/server-linux/zh-cn/server_repository_pgvector.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在状态页面上以及使用  Hyper HBI Service 命令通过 TSM 命令行查看 <code>tsm status -v</code> 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code> 中。日志文件的前缀为 hyperhbi_0。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## Hyper HBI 服务失败时的影响

如果 Hyper HBI 服务出现故障，TSM 服务管理器会在 300 秒后自动重新启动它。当 Hyper HBI 停机时，无法执行 WAII 查询。标准 Hyper 和数据提取查询不受影响，因为它们使用单独的进程。

## 拓扑和配置

- 默认情况下，Hyper HBI 安装在初始节点上。
- Hyper HBI 在 Tableau Server 安装中仅限于单个实例，目前无法实现高可用性。
- 我们建议您在 Hyper HBI 所在的同一节点上运行 WAII 服务和 VizQL Data Service，以匹配默认的单节点拓扑。
- 拓扑约束不会阻止任何服务与 Hyper HBI 共享节点。
- Hyper HBI 与 WAII 服务一对一配对，TSM 最多允许一个实例。当 WAII 功能已启用（默认）且服务器具有 Server+ 许可证时，TSM 需要一个实例。许可证会自动将其添加到拓扑中。添加 Hyper HBI 实例时，您需要应用配置更改，这将重新启动服务器并启动 Hyper HBI 服务。获得许可后，您可以将 Hyper HBI 移动到其他节点，但无法将其从服务器安装中完全移除。

## 高可用性

默认的 Hyper HBI 是在初始节点上运行的单个实例。Hyper HBI 仅限于单个实例，因此目前无法实现高可用性。

在多节点群集中，我们建议您将 Hyper HBI、WAII 服务和 HBI 从初始节点移到专用节点上，以隔离 AI 负载。

仅运行一个 Hyper HBI 进程，因此该进程发生故障将导致 WAII 查询执行停止，直至其重新启动。请求不会重新路由到另一个实例。其他 Server 功能不受影响。

## 性能和规模建议

Hyper HBI 可能会占用大量 CPU 和 RAM。我们建议您通过将 Hyper HBI 隔离到单独的节点或添加服务器资源来监视 Tableau Server 并根据需要调整部署。

由于您只能使用单个 Hyper HBI 实例，因此您无法添加其他实例来跨节点扩展。