---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47756445547e9fe4f1d60ab62f6ae9fd8ae95e1b86d64230aafee7ffe9db2fbf
title: 关于流程工作区
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89520f18aab5334150a0f738e22465ebbc6b3411e793a7776e278bbc1391b9db
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 关于流程工作区

发布流程后，您可以在 Tableau Server 中计划任务或链接任务（版本 2021.3 及更高版本），以便定期自动运行您的流程，从而使您的输出数据保持最新。您也可以随时手动运行流程（不需要 Data Management）。

Tableau Prep Conductor 利用在 Tableau Server 中通过 Tableau Desktop 管理工作簿或数据源可能看到的许多相同功能来管理流程。例如，就像数据提取刷新一样，计划流程任务和按需流程运行作为后台任务进行排队。但是在使用流程时，则存在一些差异。

## “流程概述”页面

流程“概览”页面是主要的登录页面，您可以在其中查看有关流程的数据并且计划、监视和维护流程。如果没有 Data Management，您将有不同的选择。

单击列表中的流程打开流程“概览”页面。您可以从“内容”\>“探索”\>“所有流程”中或通过打开包含您的流程的项目来导航。

![Tableau Prep 流程概述页面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_parameters_flow_overview.png)

1. 标题列出了流程的名称、流程所有者和流程的上次修改日期。从版本 2020.4 开始，单击“编辑”以编辑现有流程。
    
    将流程添加到您的收藏夹，或者，从“更多操作”![“更多选项”菜单选项由 3 个点表示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_server_rmoremenu.png)菜单中，您还可以编辑、运行、下载流程、设置权限、更改流程所有者、还原以前的流程版本等。
2. 查看和编辑流程描述，并设置标签以帮助其他人找到所查找的流程。
3. 查看流程的输出步骤以及应用于流程的任何参数（版本 2021.4 及更高版本）、上次更新的状态、输出分配到的任何计划以及上次流程运行的任何错误。您也可以单击“运行”![显示为圆圈内向右的箭头的“运行流程”按钮。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_server_run_button.png)按钮以按需运行所有输出步骤或单个输出步骤。
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">参数</span></td><td><p>如果流程包含用户参数，则显示流程中上次运行的参数值，您可以在<span class="uicontrol">“输出”</span>列中看到所有生成的输出。运行流程时，系统会提示您输入参数值。</p><p>系统参数（版本 2023.2 及更高版本）在流程运行时自动生成，系统参数的类型显示在<span class="uicontrol">“参数”</span>列中。若要查看应用于流程的最后一个系统参数值，请编辑流程。</p><p>有关在流程中使用参数的详细信息，请参见 Tableau Prep 帮助中的<a href="https://help.tableau.com/current/prep/zh-cn/prep_parameters.htm" target="_blank">在流程中创建和使用参数</a>。</p></td></tr><tr><td><span class="uicontrol">状态</span></td><td>流程成功运行后，作为数据源的输出将变为链接，您可以单击这些链接打开<span class="uicontrol">“数据源”</span>页面，以查看有关数据源的更多信息或编辑流程输入连接。</td></tr><tr><td><span class="uicontrol">计划</span></td><td><p>在<span class="uicontrol">“计划”</span>字段中，查看输出步骤分配到的计划任务。一个流程输出可以分配给一个或多个任务。</p><p>如果尚未分配任何计划，请单击<span class="uicontrol">“创建新任务”</span>以将输出步骤添加到计划。若要立即运行流程以更新特定输出步骤，请单击行左侧的<span class="uicontrol">“运行”</span><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/prep_server_run_button.png" alt="显示为圆圈内向右的箭头的“运行流程”按钮。">按钮。</p></td></tr><tr><td><span class="uicontrol">错误</span></td><td><p>如果流程有错误，则流程运行将失败。通过导航到流程的<span class="uicontrol">“连接”</span>选项卡并编辑输入连接，可以直接解决连接错误。</p><p>若要解决任何其他流程错误，请编辑该流程，然后重新发布流程并尝试再次运行它。如果您使用的是早期版本的 Tableau Prep Builder，则从<span class="uicontrol">“更多操作”</span><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/prep_server_rmoremenu.png" alt="“更多选项”菜单选项由 3 个点表示。">菜单，您还可以在 Tableau Prep Builder 中下载并打开流程，然后重新发布流程并再次尝试运行它。</p></td></tr></tbody></table>
4. 查看流程的图像。

### 没有 Data Management 的“流程概览”页面

如果服务器上未安装 Data Management，您仍然可以将流程发布到 Tableau Server，但可用于管理流程的选项较少。

![Tableau Prep 连接。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_webauth_no_dm_addon.png)

## “流程概览”页面

查看流程的输入和输出位置、连接类型、身份验证设置、输入和输出步骤以及任何连接错误。您可以在发布流程时设置身份验证设置。有关详细信息，请参见[发布流程](https://help.tableau.com/current/prep/zh-cn/prep_conductor_publish_flow.htm)。

对于数据库输入类型，单击输入连接的“更多操作”![“更多选项”菜单选项由 3 个点表示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_server_rmoremenu.png)菜单以编辑连接并更改服务器名称、端口、用户名和密码。

![Tableau Prep 中的连接类型及其来源的表格。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_serverconnections.png)

## “流程计划任务”页面（需要 Data Management）

查看流程分配到的任何计划、包括在这些计划中的输出以及应用于水族中的所有参数（版本 2021.4 及更高版本）。作为管理员，您可以单击计划链接打开“计划”页面并查看分配给该计划的流程列表。有关为计划分配流程的详细信息，请参见 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/prep_conductor_online_schedule_flow_task.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-cn/prep_conductor_schedule_flow_task.htm) 帮助中的“计划流程任务”。

若要查看计划的输出或分配给链接任务的任务（版本 2021.3 及更高版本），请单击“计划类型”列中的链接。

您还可以从通过此页面添加新任务或管理现有任务。若要对现有任务执行操作，请选中任务卡上的复选框，然后单击“操作”下拉菜单以运行、编辑或删除任务。

如果流程在配置的连续尝试次数后未能运行，则渡海中将自动挂起。

您可以在“概览”选项卡和此选项卡上看到该状态。您可以通过此菜单恢复挂起的任务。

有关如何为挂起的流程任务设置阈值的信息，请参见[步骤 5：可选服务器配置](https://help.tableau.com/current/server/zh-cn/prep_conductor_config_server_optional.htm)。有关挂起的流程任务的详细信息，请参见[查看和解决错误](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_monitor_flow.htm#View_Errors)。

**注意**：流程的“计划任务”页面已在版本 2021.3 中重新设计。根据您的服务器版本，您的视图可能会有所不同。

![已选中“计划任务”选项卡的“流程”页面](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_parameters_scheduled_tasks.png)

## “计划”页面

在“计划”页面上，您可以查看分配给计划的流程以及有关流程运行的详细信息。如果计划包括链接任务（版本 2021.3 及更高版本），则会显示链接任务中包括的流程数。

您可以按需运行计划并运行分配给它的所有流程。您还可以选择一个或多个流程，然后使用“操作”菜单更改流程计划或优先级、从计划中删除选定的流程或恢复挂起的流程。

有关如何设置计划的信息，请参见[步骤 3：为流程任务创建计划](https://help.tableau.com/current/server/zh-cn/prep_conductor_create_schedule_definitions.htm)。

![显示流程详细信息的表格，包括优先级、状态、上次运行、下次计划运行和错误。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_server_schedules_page.png)

## 流程运行历史记录（需要 Data Management）

查看、搜索和排序流程的历史运行列表。此页面还包含有关流程运行的详细信息，例如运行类型、应用于每个流程运行中包含的流程的参数值（版本 2021.4 及更高版本）、持续时间和生成的行数。

如果流程输出有错误，请将鼠标悬停在错误上以查看消息。如果适用，请单击错误消息中的“转到连接”链接以导航到“连接”页面以修复连接错误。您还可以直接编辑流程以修复任何错误，或单击“下载流程”以在 Tableau Prep Builder 中下载并修复流程错误，然后重新发布流程以继续使用 Tableau Prep Conductor 对其进行管理。

**注意**：除非删除流程，否则流程的运行历史记录将持续存在。

![选择了“运行历史记录”选项卡，“错误”列显示有关错误的消息。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_parameters_run_history.png)

## 流程修订历史记录

如果您需要将流程恢复到以前的版本，请从流程的“更多操作”![“更多选项”菜单选项由 3 个点表示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_server_rmoremenu.png)菜单中，选择“修订历史记录”。在“修订历史记录”对话框中，从列表中选择要恢复到的流程版本。

![“修订历史记录”表格，其中包含恢复修订的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_server_revisionhistory.png)

## 谁可以执行此操作

服务器管理员可以激活 Data Management 许可证密钥。

服务器管理员可以启用 Tableau Prep Conductor。

Creator 可以手动创建、编辑和运行流程。如果安装了 Data Management，Creator 可以按计划运行流程。