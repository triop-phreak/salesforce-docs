---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91e17a59a0aa56de8421dc9362aecc9d1a9f1b36c50ebc4910e2cb4744b042d7
title: Tableau Server 管理代理
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ce51221e5f67e769220b49e24bc7de27fbb6f1f17791167cd67f82e12a238ff
description: Understand the Tableau Server Administration Agent process.
---
[跳转到主要内容](#main-content)

# Tableau Server 管理代理

管理代理监视协调服务是否有配置或拓扑更改，并为每个服务（配置）提供新配置，或部署新服务并删除旧服务（拓扑）管理代理还会检查每个服务的状态，并将此状态重新报告给协调服务。安装过程中将在每个群集节点上自动配置此进程 — 无需或者无法进行显式配置。

管理代理也称为 _TSM 管理代理。_

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在“状态”页面上看不到 Administration Agent 进程的状态。请使用 TSM CLI 来查看状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Administration Agent 进程生成的日志位于 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

管理代理进程失败时会发生什么情况？同一节点上运行的所有其他 Tableau Server 进程在 TSM 状态页上将显示为“不可用”。Tableau Server 将继续按预期工作，但您无法对群集进行配置/拓扑更改。只要计算机本身在其他方面是正常的，失败的管理代理进程将自动重新启动。如果管理代理未在节点上启动，则可以尝试通过运行以下命令来手动启动服务：

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`