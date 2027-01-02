---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98bfe8ca70fbe432c8ee3f944d2458cdfba0e5f843e10176ba9ba3a44eef1b69
title: 迁移规划概述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e2d3227e596d55aede6354f386b8ff96f157cfaf59ee853c8417fe775dc6aac
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 迁移规划概述

Tableau Content Migration Tool 为在站点和项目之间迁移 Tableau 内容创建了一个简化的过程。易于遵循的计划是可审核、可重复的，并且通过批处理过程实现，因此可通过一个简单高效的过程迁移任意数量的工作簿和数据源。

Content Migration Tool 将显示上下文提示，引导您完成创建或编辑迁移计划的过程。选择源站点和目标站点后，屏幕顶部将显示迁移摘要，如下所示：

![从一个网站迁移到另一个网站。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-summary.png)

## 迁移内容时的限制

在开始之前，请确保了解使用 Content Migration Tool 迁移内容时的限制。有关详细信息，请参见[迁移限制](https://help.tableau.com/current/server-linux/zh-cn/cmt-migration_limitations.htm)。

## 加密密钥

生成的每个迁移计划文件都包含一个对于创建计划的应用程序唯一的加密密钥。如果需要通过最初未生成该文件的应用程序运行迁移计划，则可以共享加密密钥。共享加密密钥时，需要覆盖应用程序中的现有密钥才能运行迁移计划。若要查看加密密钥，请选择“Help”>“Settings”。

![包含旧许可证密钥、诊断和安全加密密钥选项的设置菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-encryption.png)

如果将为迁移计划使用 Content Migration Tool 控制台运行程序，则必须使用 `tabcmt-runner encryption` 命令在运行计划之前使用命令指定加密密钥。有关详细信息，请参见[使用 Tableau Content Migration Tool 控制台运行程序](https://help.tableau.com/current/server-linux/zh-cn/cmt-deployment_console_runner.htm)。

## 迁移过程

### 步骤 1：开始

迁移过程的核心是创建计划，您可以将其保存并在将来的迁移中重用，或者根据需要修改和更新。第一步是选择是创建新计划还是选择以前保存的计划。

若要创建新计划，请单击“Create New Plan”。如果已经创建了迁移计划并且想要使用，请单击“Browse for a Plan”。

![标记为“创建新计划”或“浏览计划”的按钮。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-start.jpg)

默认情况下，所有已保存的迁移计划都将存储在“我的文档”文件夹的 `Tableau Content Migration Tool Plans` 文件夹中。所有迁移计划均使用 `.tcmx` 扩展名保存，最近访问的计划将单独列出，以便于选择：

![创建新计划、浏览计划和查看最近计划的路径。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-recent.png)

您可以选择最近访问的计划，复制计划以对其进行修改，以及将其另存为新计划。选择要复制的计划，并单击“Duplicate”。

![复制图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-icon-duplicate.png)

### 步骤 2：规划

Content Migration Tool 将分六个步骤引导您完成构建和编辑迁移计划的过程。

单击每个步骤以了解详细说明：

- [迁移计划：站点](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_servers.htm)
- [迁移计划：源项目](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_source_projects.htm)
- [迁移计划：工作簿](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_workbooks.htm)
- [迁移计划：已发布数据源](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_datasources.htm)
- [迁移计划：权限和所有权](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_users.htm)
- [迁移计划：迁移脚本](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_scripts.htm)
- [迁移计划：计划选项](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_options.htm)

### 步骤 3：迁移

完成计划后，现在即可运行迁移的批处理过程。到达迁移的最后一步时，将会显示计划摘要供您验证：

![审查计划摘要，其中包含数据源列表，详细说明审查的来源、目标、项目、工作簿、已发布数据源和自动存档。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-summary-verification.png)

如果要更改计划的任何方面，可以单击左边侧边栏中的某个部分直接转到该阶段。准备就绪时，单击“Run ”开始迁移。

单击“Run”时，迁移工具会提示您有关任何未保存的计划元素的情况。默认情况下，单击“Yes”时将保存任何未保存的元素。请记住，您始终可以保留以前的计划，而不通过在迁移过程的“开始”阶段复制该计划来进行任何更改。

![确认计划保存的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-save-confirm.png)

您的迁移计划将运行，并且将为整体计划的进度以及发送到目标服务器的每个工作簿显示一个状态栏。

![显示 2019 年源工作簿和测试数据下载的进度条。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-status.png)

计划完成运行后，可以单击屏幕底部的选项卡来了解有关迁移的详细信息。

#### 已发布工作簿

Published Workbooks 详细列出了新发布的工作簿，以及在其中迁移这些工作簿的项目。

![一个显示已发布工作簿、项目以及用于查看 Tableau Server 上的数据的链接的表格。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-pub-workbooks.png)

#### 已发布数据源

Published Data Sources 详细列出了新发布的数据源，以及在其中迁移这些数据源的项目。

#### 输出

“Output ”选项卡详细列出了计划的迁移日志。

![有关 Tableau Content Migration Tool 运行的信息。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-output.png)

可通过单击“Save Log”来保存此日志。

![“保存日志”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-icon-save-log.png)

#### 错误和警告

“Errors and Warnings”选项卡突出显示迁移过程中发生的任何问题。

![错误和警告表，其中包含消息、工作簿或数据源和项目。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ptd-plan-errors.png)

您可以纠正这些问题并重新运行计划。完成迁移并保存计划之后，单击“Done ”完成操作。

![“完成”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-icon-done.png)

## 谁可以执行此操作

具有 Explorer 角色或更高级别角色的 Tableau 站点用户。为了迁移内容，您必须在源站点上具有工作簿的**“查看”**和**“下载”/“保存副本”**能力，并在目标站点上具有目标项目的**“查看”**和**“发布”**能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。

## 此部分中的其他文章