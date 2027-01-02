---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96c10314bf8b592fdbd5b228e15bafa00046498d90dccb2aef08ac2bea752240
title: Tableau Server 消息服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00c8b24ab8276725e86125f636c381b45520f060fbe308176847fba09589429a
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[跳转到主要内容](#main-content)

# Tableau Server 消息服务

从版本 2019.4 开始，Tableau Server 消息服务使用 Apache ActiveMQ。这是一个发布/订阅平台，为微服务支持安全、可扩展、高性能和高度可用的面向消息的通信。消息服务用于为 Tableau Server 中微服务之间的通信提供支持。

默认情况下，服务器运行消息服务的单个实例。在 2020.1 及更高版本中，如果您有 Tableau Server 的多节点实例，则可以配置消息服务的第二个实例。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">消息服务</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在“状态”页面上以及使用<code> tsm status -v</code> 命令通过命令行查看消息服务的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">存储库生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## 消息服务运行不正常所产生的影响

如果消息服务停止或无法启动，后果取决于您配置了一个还是两个消息服务实例。

### 消息服务的多个实例（多节点，版本 2020.1 及更高版本）

如果您有版本 2020.1 或更高版本，_并且_您有 Tableau Server 的多节点安装，则可以配置两个消息服务实例。在这种情况下，如果一个实例发生故障，另一个实例将处理所有流量，并且您可以移除并重新安装出现故障的实例。

### 消息服务的一个实例

如果有 Tableau Server 的单节点安装，则只能安装消息服务的单个实例。在这种情况下，如果配置的实例发生故障，Tableau Server 将继续运行，但状态将显示为“已降级”，并且在消息服务关闭期间发送到消息服务的任何事件消息都可能会丢失，即使服务重新启动。事件消息包括项目的权限变更。

如果消息服务停止，只要计算机本身在其他方面是正常的，该服务就会自动重新启动。

## 多节点群集中的消息服务

在多节点群集中配置消息服务的方式取决于您运行的 Tableau Server 版本。在所有情况下，都必须运行消息服务的一个实例。

从版本 2020.1 开始，您可以在多节点环境中运行服务的两个实例。我们建议您运行两个实例，因为这将提供冗余。您可以将第二个实例添加到尚未配置消息服务的任何节点。在多节点群集中，添加的节点总数不能超过两个。