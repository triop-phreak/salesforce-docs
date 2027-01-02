---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e19ed37ec2363b9db1c0e8117cee43f114e225d98d05303db2149a76fbf5f0cd
title: Tableau Server 管理控制器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86ccf8f23ae72771a7c77bb97053f455c07920439989e7ea93b148c7e62fce88
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[跳转到主要内容](#main-content)

# Tableau Server 管理控制器

管理控制器进程承载 TSM REST API 来配置和管理 Tableau Server 部署。整个群集中只能有一个管理控制器实例。

安装过程中将在群集的初始节点上自动配置此进程 — 无需进行显式配置。

管理控制器也称为 _TSM 控制器_和 _TSM 管理控制器_。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看 Administration Controller 进程的状态，显示为<span class="uicontrol">“TSM 控制器”</span>。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Administration Controller 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tabadmincontroller</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## 管理控制器进程失败时会发生什么情况？

如果管理控制器出现故障，Tableau Server 群集应继续运行；但是，tsm 命令和 TSM Web UI 将不可用。在管理控制器重新启动并运行之前，您将无法对配置或拓扑进行任何更改或更新。与其他 TSM 服务一样，如果停止或出现故障，管理控制器将自动重新启动。

如果管理控制器未在节点上启动，则可以尝试通过运行以下命令来手动启动服务：

`sudo su -l tableau`

`systemctl --user start tabadmincontroller_0`

## 转移管理控制器

如果初始节点发生故障，则需要将管理控制器和许可服务转移到其他节点，以便 Tableau Server 可以继续运行。有关如何执行此操作的详细信息，请参见[从初始节点故障中恢复](https://help.tableau.com/current/server-linux/zh-cn/distrib_ha_init_node_fail.htm)。

## 重新启动管理控制器

（以 _tableau_ 系统帐户身份）重新启动 TSM 管理控制器：

`sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`

**注意：**tabadmincontroller 可能需要几分钟才会重新启动。如果尝试在下一步中控制器重新启动之前应用待处理更改，则 TSM 将无法连接到控制器。您可以使用 `tsm status -v` 命令验证控制器是否正在运行。Tableau Server 管理控制器应列为“正在运行”。