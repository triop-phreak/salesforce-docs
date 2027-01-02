---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 873f755420970e9dae053eabe3498a70d89856f8c2933a0bd1993a2ce10ea24f
title: Tableau Prep Conductor
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 627f83ec57fb5789600119fe27d5e070f26a314f53769da4e655011792c07b38
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor 使您能够利用 Tableau Server 中的计划和跟踪功能自动运行您的流程以更新流程输出。Tableau Prep Conductor 是 Tableau Server 版本 2019.1 中引入的 Data Management 的一部分，并且必须启用才能安排流程运行。

有关 Tableau Server 上的 Tableau Prep Conductor 进程的详细信息，请参见[Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-cn/server_process_prep_conductor.htm)

**注意**：从版本 2020.4 开始，按计划运行流程以及使用 REST API 运行流程时需要 Data Management 许可证。  
不需要 Data Management 来发布流程以及在 Web 上手动运行流程，并作为 Creator 直接在您的服务器上创建和编辑流程。  

在 Tableau Prep Builder 中创建的流程必须发布到 Tableau Server，然后才能安排这些流程运行。

发布流程类似于使用 Tableau Desktop 发布数据源和工作簿。您可以将文件与流程打包在一起，或指定与数据源的直接连接以在数据更改时更新流程输入。如果您的流程连接到数据库，请指定身份验证类型并设置凭据以访问数据。

您也可以发布流程以与他人共享，或继续在 Web 上对其进行编辑。例如，将不完整的流程发布到 Tableau Server，然后在“编辑”模式下在 Web 上打开流程以继续处理它。您还可以创建仅包含输入步骤（已正确配置）的流程，并与同事共享，然后他们可以将流程下载到他们的计算机并创建和发布自己的流程。

为了使流程运行，它们必须包括输出步骤，并且没有错误或不兼容的功能。有关发布流程的详细信息，请参见[将流程发布到 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/prep/zh-cn/prep_conductor_publish_flow.htm)。有关不兼容性的详细信息，请参见[与 Tableau Prep 的版本兼容性](https://help.tableau.com/current/prep/zh-cn/prep_conductor_compatibility.htm)。

跟踪流程的运行状况很容易。如果流程因错误（例如计算无效或连接失败）而无法运行，您可以直接在 Tableau Server 中修复错误。您可以编辑连接或编辑流程以修复错误，然后重新发布它以从上次中断的地方继续。

下表显示了在启用和未启用 Data Management 和 Tableau Prep Conductor 的情况下可用的流程管理功能。

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>启用了 Tableau Prep Conductor 的 <span class="mc-variable Variables.DM_sku variable">Data Management</span></th><th>无 <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>查看和监视有关您的流程的详细信息，包括<span class="uicontrol">“内容”</span>页面中的最近活动。</p></li><li><p>编辑您的流程（从版本 2020.4 开始）。</p></li><li><p>在<span class="uicontrol">“运行历史记录”</span>选项卡中查看流运行的结果和任何错误。</p></li><li><p>使用<span class="uicontrol">“管理视图”</span>监视服务器和站点活动，包括跟踪流程性能历史记录的新视图。</p></li><li><p>使用 REST API 运行流程。</p></li><li><p>查看失败的流程运行的详细通知。</p></li><li><p>设置电子邮件通知警报，以向流程所有者发送电子邮件，通知他们何时无法运行流程以及相关原因。</p><p>有关设置通知的详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/prep_conductor_monitor_flow.htm">监视流程运行状况和性能</a>。</p></li></ul></td><td><ul><li><p>查看有关您的流程的详细信息，包括<span class="uicontrol">“内容”</span>页面中的最近活动。</p></li><li><p>编辑您的流程（从版本 2020.4 开始）。</p></li><li><p>在<span class="uicontrol">“连接”</span>选项卡上查看和编辑您的连接。</p></li></ul></td></tr></tbody></table>

## 在 Tableau Server 上启用 Tableau Prep Conductor

您必须配置或验证一些服务器级别和站点级别设置，准备好 Tableau Server 以允许发布、计划和监视流程，然后才能开始将流程发布到 Tableau Server。

查看以下主题以了解 Tableau Prep Conductor 许可，并了解如何启用 Tableau Prep Conductor：

- [在 Tableau Server 上启用和配置 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_config_server_overview.htm)：本主题逐步介绍如何启用和配置 Tableau Prep Conductor，以及准备 Tableau Server 以允许发布、计划、管理和维护流程。
- [许可 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_license.htm)

## 此部分中的其他文章