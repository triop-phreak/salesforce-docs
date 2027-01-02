---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bccc554ef99951ef1a14eb4eb2a3d643a523eea85eb7ce0e0d8ff4f13bc4ac0
title: Tableau Server 集合服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f89d2d9515df8bbebaf0c5489722d6fb197b84fe4bd0686030e6574309b84ac
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[跳转到主要内容](#main-content)

# Tableau Server 集合服务

Tableau Server 集合服务是 Tableau Server 版本 2021.2 中新增的。集合服务为“集合”功能提供支持。它提供有关集合的信息，并与内容探索服务连接以获取有关集合和集合内各项的元数据。集合服务还支持“收藏夹”功能。

## 服务器配置

集合服务自动安装在安装应用程序服务器 (vizportal) 的第一个节点上。

### 多节点配置

为了获得高可用性和更好的性能，建议您在运行应用程序服务器 (vizportal) 的每个节点上安装一个集合服务实例。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以在“状态”页面上以及使用<code> tsm status -v</code> 命令通过命令行查看 Collections Service的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Collections Service 进程生成的日志位于 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## 集合服务运行不正常所产生的影响

如果集合服务停止，只要计算机本身在其他方面是正常的，它应会自动重新启动。

### 集合服务的一个实例

如果您配置了集合服务的单个实例并且该实例失败，则集合和收藏夹将不可用。

### 集合服务的多个实例

如果您有 Tableau Server 的多节点安装并在多个节点上配置了集合服务的实例，则当一个实例失败时，某些用户可能无法使用集合和收藏夹。

## 日志文件

集合服务会创建两组日志文件：

- `control_collections*.log`：这些日志将包含有关正在启动和正在启用的服务的信息。
- `collections_*.log`：任何错误或问题会记录在此处。

有关详细信息，请参见[Tableau Server 日志和日志文件位置](https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm)。