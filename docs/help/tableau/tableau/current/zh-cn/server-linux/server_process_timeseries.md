---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 702b9dc23f4327706838cd85b6e3123c9769f67b7dcc27ec556f445c453c6e58
title: 时间序列服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8d12bfbb2ef2654c0ff50aba68bb1326159f1c4458c9ec1cd72c4ba20939a65
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[跳转到主要内容](#main-content)

# 时间序列服务

**版本：**版本 2026.3.0 中新增。

时间序列服务在 Tableau Server 上支持 Tableau 见解 。它通过 VizQL Data Service (Headless BI) 查询数据来生成见解。在 Tableau Server 上，仪表板中的 Tableau Agent 的“见解”功能会使用它。它与见解服务协同工作，该服务必须在同一节点上运行。

如果您有 Server+ 许可证，则可以使用时间序列服务。还必须部署 VizQL Data Service。

## 服务器配置

时间序列服务自动安装在初始节点上。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Time Series Service 的状态在状态页面上可见，并且可以使用 TSM CLI 进行查看。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Time Series Service 生成的日志位于 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。日志文件名为 timeseriesservice_&lt;nodeid&gt;.log，达到 100 MB 大小轮转，保留 5 个备份</td></tr></tbody></table>

## 如果时间序列服务失败，将会发生什么情况？

如果服务意外停止，Tableau Server 会自动重新启动它。如果它在 60 秒内失败超过 3 次，则会被禁用，并且不会再次自动重新启动。仍在运行但已停止响应的进程不会自动重新启动。服务停止时，只有见解不可用；Tableau Server 的其余部分会继续运行，不过 `tsm status` 会显示时间序列服务未运行。失败时正在进行的请求将返回错误，并且不会重试。

## 拓扑和配置

时间序列服务具有以下拓扑要求：

- 必须位于同一节点上：运行见解服务的每个节点还必须运行见解服务 (insightsservice) 和 VizQL Data Service (vizqldataservice)。VizQL Data Service 反过来需要该节点上的VizData Service (vizdataservice)。当您更改拓扑时，TSM 会强制执行此操作并自动添加缺失的必需服务。

- 推荐的共置方案：除上述要求的服务之外不需要其他服务。
- 不应与以下项共享节点：无限制。
- 实例数：默认情况下，1 个实例在初始节点上运行（升级时，它会添加到运行 VizQL Data Service 的第一个节点）。该服务是可选的，支持多个实例；适用每个节点 8 个进程实例的标准限制。

## 高可用性

默认时间序列服务是在初始节点上运行的单个实例。若要使时间序列服务具备高可用性，请在至少两个节点上各配置 1 个实例。其中每个节点还必须运行见解服务、VizQL Data Service 和 VizData Service。

我们建议在其他节点上添加实例，而不是在一个节点上运行多个实例。

如果多个时间序列服务进程正在运行，则单个进程发生故障不会影响其他实例，并且新请求可以路由到其余运行正常的实例。发生故障的实例上正在进行的请求将返回错误，并且不会重试。

## 性能和规模建议

时间序列服务是轻量级的，没有管理员调整设置。 限制因素是 VizQL Server CPU，而不是时间序列服务。如果见解较慢，请在添加时间序列服务实例之前监视并扩展 VizQL Server 和 VizQL Data Service 容量。