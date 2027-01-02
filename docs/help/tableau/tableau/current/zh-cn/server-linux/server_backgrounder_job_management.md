---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1616306b859e28284af59bb5df3e15b8de27bd8a76d8d5bb3254d78a1c7bbb14
title: 在 Tableau Server 中管理后台作业
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d1c613cedee5867a44bfbcf3fb553260aacf5874013eb73bcc9bc4961720193
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 在 Tableau Server 中管理后台作业

在 Tableau Server 中，用户可以计划定期运行数据提取刷新、订阅或流程。这些计划的项目称为**任务**。后台程序进程启动这些任务的唯一实例，以在计划时间运行它们。作为结果启动的任务的唯一实例称为**作业**。还会为通过在 Web 界面中选择**“立即运行”**手动启动、以编程方式通过 REST API 启动或者通过 tabcmd 命令启动的运行创建作业。

例如，创建一个数据提取刷新任务以在每天上午 9 点运行。这是一个数据提取刷新任务，每天上午 9 点系统将会创建一个作业以供后台程序运行。除了用户生成的作业外，后台程序还会代表用户执行许多系统作业，以便为常规 Tableau 工作流程（例如缩略图生成）提供支持。

运行所有这些作业可能意味着后台程序在一天中的各个时间都会占用大量资源。使用“作业管理”功能，服务器和站点管理员可以获取有关在其服务器或站点上运行的这些作业的详细信息，并对这些作业采取措施以更好地管理服务器资源使用情况。系统作业只能由服务器管理员查看，并且默认情况下已筛选掉。

“**常规**”设置页面上的“**立即运行”**设置还允许您通过允许或阻止用户手动运行作业来管理资源。默认情况下，此选项处于选定状态，以允许用户手动运行作业。清除复选框以防止用户手动运行作业。若要了解有关管理后台程序资源详细信息，请参见[Tableau Server 后台程序进程](https://help.tableau.com/current/server-linux/zh-cn/server_process_backgrounder.htm)。

通过导航到左侧导航菜单的“**现有任务**”菜单，可以访问包含作业相关信息的“作业”页面。

**注意：**作业相关信息只能由服务器和站点管理员查看。

## 概述

本主题介绍如何查看和了解“作业”页面中显示的信息。

该页面的顶部显示了过去 24 小时内**“失败”**、**“已完成”**和**“已取消”**作业的详细统计信息。对于服务器管理员，这还包括系统作业。应用筛选器不会更改这些值。

![作业筛选器选项上的“显示系统作业”复选框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_management.png)

对于生成的每个作业，都有一个作业 ID、该作业的状态、优先级、从中生成作业的任务类型、与该作业关联的内容、当前运行时间（如果作业正在进行）、当前队列时间（如果已排队），以及平均运行时间和平均队列时间。

在**“内容”**列中选择名称，转到该内容的页面。如果内容已删除，**“内容”**列不会显示名称或链接。未与内容关联的作业（例如系统作业）显示短划线 (-)。

Tableau 会记录历史运行时间和队列时间以计算平均运行时间和平均队列时间。使用以下公式将平均运行时间和平均排队时间计算为加权平均值：（（当前运行时间或队列时间平均值 x 4）+ 最近运行时间或队列时间）/5。

有关作业及其任务的详细信息，请选择作业 ID 以打开“任务详细信息”页面。您也可以使用作业 ID 在管理视图中查找作业或查询[工作组数据库](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm)。

> [!IMPORTANT]
> 
> **重要信息：**在升级到 Tableau Server 2019.4 之前存在时间不到 24 小时的作业在**“作业”**页面上将没有**“平均队列时间”**、**“平均运行时间”**、**“上次成功运行时间”**和**“作业创建者”**数据。

### 任务详细信息

从 版本 2026.3.0 开始，**“任务详细信息”**页面显示有关作业的任务和过去 30 天的运行历史记录的信息。使用它来确认任务是否按预期运行。如果出现问题，您可以找出作业失败的原因以及内容的所有者是谁，或者发现重复失败或更长的队列时间等模式。

您可以通过两种方式从“作业”页面打开**“任务详细信息”**页面：

- 选择作业 ID。
- 选择“作业 ID”旁边的省略号，然后选择**“查看详细信息”**。

**注意：**如果删除了与作业关联的内容，则选择作业 ID 将打开对话框，而不是“任务详细信息”页面。

![显示任务设置和作业运行历史记录表的“任务详细信息”页面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/task_details.png)

在页面顶部，您可以查看有关任务的信息：

- **内容**：与任务关联的内容。选择名称，转到内容页面。
- **内容所有者**：拥有该内容的用户。
- **项目**：包含内容的项目。
- **站点**：包含内容的站点。
- **上次成功运行**：任务上次成功运行的日期和时间。
- **下次运行日期和时间**：任务下次计划运行的日期和时间。
- **平均运行时间**：任务的作业运行所需的平均时间，计算为该任务最近作业的加权平均值。
- **平均队列时间**：任务的作业在启动之前在队列中等待的平均时间，计算方式与平均运行时间相同。
- **任务类型**：任务的种类，例如数据提取刷新、订阅或流程。
- **计划**：任务运行的频率，包括时间和时区。
- **优先级**：任务的优先级。数字越小，优先级越高。
- **任务创建者**：创建任务的用户。

**“作业运行历史记录”**部分列出了任务在过去 30 天内生成的每个作业，最新的作业排在最前面。向下滚动以加载较旧的作业。对于每个作业，您可以查看：

- **作业 ID**：作业的 ID 号。使用它在管理视图中查找作业。
- **作业 LUID**：作业的唯一标识符。使用它在 REST API 中引用该作业。
- **状态**：作业的状态，例如“已完成”、“失败”或“已取消”。
- **详细信息**：有关作业的消息。例如，订阅作业显示成功发送的视图数。其他消息包括失败原因、延迟消息或取消作业的原因。
- **计划于**：作业计划运行的日期和时间。
- **开始于**：作业开始运行的日期和时间。
- **完成于**：作业完成的日期和时间。
- **队列时间**：作业开始前在队列中等待的时间。
- **运行时间**：作业运行所花费的时间。

### 任务类型

有若干类型的任务：

- 数据提取：包括数据提取创建、增量数据提取刷新和完全数据提取刷新。数据提取可以按计划运行，也可以使用**“立即运行”**手动运行。有关数据提取刷新的详细信息，请参见[快速开始：按计划刷新数据提取](https://help.tableau.com/current/server-linux/zh-cn/qs_refresh_extracts.htm)。
- 订阅：包括工作簿和视图的订阅。订阅可以按计划运行，也可以在数据刷新时运行。有关详细信息，请参见[设置订阅站点](https://help.tableau.com/current/server-linux/zh-cn/subscribe.htm)。
- 流程：包括计划流程和手动流程运行。有关流程的最大运行时间的信息，请参见[作业运行时容量](https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm)；有关运行并发流程作业时的容量限制的信息，请参见[并发作业容量](https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm)。计划的流程多于您拥有的资源块的数量可能会导致错误。有关详细信息，请参见知识库文章[流程作业挂起](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=zh-cn)。
- 加密：包括以下各项：
    
    - 数据提取加密和解密
    - 流程加密和解密
    - 更新数据提取和流程的密钥
- 系统：包括后台程序在后台处理以便为 Tableau Server 提供支持的所有系统作业。

### 筛选器

您可以进行筛选以便仅查看某些作业。可用筛选器包括“作业状态类型”、“任务类型”和“时间范围”。对于“时间范围”筛选器，您可以选择从过去一小时到 24 小时的范围（以四小时为增量）。如果您是服务器管理员，则可以使用在“系统作业”中筛选的选项。

## 取消作业

可以取消数据提取刷新、订阅和流程运行作业。您一次只能取消一个作业，不支持一次选择多个作业进行取消。

取消作业时，会向您在**“取消作业”**对话框中选择的收件人发送一封电子邮件，其中包含作业取消时间、受影响的内容以及取消之前的作业运行时间。此外，还可以添加要包括在电子邮件中的自定义注释。

如果未选择任何收件人，则将取消该作业，但不会发送电子邮件。

若要取消作业，请选择作业 ID 旁边的省略号，然后使用对话框取消作业：

![“取消”按钮。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_cancel.png)

![“取消作业”对话框，其中突出显示用于向站点管理员发送有关已取消作业的电子邮件的复选框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_cancel_dialog.png)

## 状态

作业可以处于七种类型的状态，将鼠标光标悬停在每个状态上时，将会显示更多相关信息。

- **已完成：**此作业显示为“**已成功完成**”，并且，您可以在将鼠标光标悬停在状态上时显示的工具提示中看到作业的完成时间。
    
    ![“已完成”一词旁边会出现一个绿色复选标记。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_completed.png)
    
    ![一条消息表明一项作业于 2019 年 6 月 13 日上午 10:23 成功完成。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_completed_tootip.png)
- **正在进行：**此作业显示为“**正在进行**”。作业已运行的时长将显示在将鼠标光标悬停在状态上时显示的工具提示中。
    
    ![“正在进行”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_inprogress.png)
    
    ![显示正在进行的作业运行时间的工具提示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_inprogress_tooltip.png)
- **正在进行：**此作业处于“**正在进行**”状态，但**延迟运行**。Tableau 会跟踪同一作业的平均运行时间，如果当前运行时间长于平均运行时间，则被视为延迟运行。将鼠标光标悬停在状态上时显示的工具提示中显示了作业运行的时间比平均时间长多少，以及作业的平均运行时间。
    
    ![“正在进行”图标表示作业运行时间比之前的运行时间更长。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_late.png)
    
    ![一个工具提示，显示正在进行的作业运行时间超过了之前的运行时间。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_late_tooltip.png)
- **待处理：**作业当前处于“**待处理**”状态，正在等待在有可用后台程序容量时运行。将鼠标光标悬停在状态上时显示的工具提示中提供了作业已处于队列中的时长。
    
    ![“作业排队”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_queued.png)
    
    ![显示正在进行的排队时间的工具提示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_queued_tooltip.png)
- **待处理：**流程无法运行，因为资源块数小于您计划的流程数，且站点已达到其并发限制。
    
    ![“作业排队”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_queued.png)
    
    ![一条通知，指出队列中的作业无法运行，因为站点已达到其数据提取刷新并发限制。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_pending_flow.png)
- **待处理：**作业当前处于“**待处理**”状态，但**延迟运行**。Tableau 会跟踪同一作业的平均队列时间，如果当前队列时间长于平均队列时间，则被视为延迟运行。将鼠标光标悬停在状态上时显示的工具提示中显示了作业排队时间比平均时间长多少。
    
    ![表示排队时间比之前的运行更长的“作业排队”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_queued_late.png)
    
    ![显示正在进行的排队时间超过之前排队时间的工具提示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_queued_late_toolip.png)
- **已取消：**服务器或站点管理员**已取消**此作业。将鼠标光标悬停在状态上时显示的工具提示中提供了作业的取消时间以及它在取消之前的运行时长。
    
    ![一个黄色感叹号和“已取消”字样。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_canceled.png)
    
    ![一条消息显示，一项作业在运行了 29.5 分钟后于 2019 年 6 月 11 日晚上 9 点 55 分被取消。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_canceled_tooltip.png)
- **失败：**作业显示为“**失败**”。将鼠标光标悬停在状态上时显示的工具提示中提花了作业的失败时间、它在失败之前的运行时长，以及作业的失败原因。
    
    ![“失败”一词旁边有一个红色感叹号。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_failed.png)
    
    ![消息表明，一项作业由于凭据无效，运行 51.6 分钟后于 2019 年 6 月 11 日凌晨 4:23 失败。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_failed_tooltip.png)
- **挂起：**此作业显示为**“失败”**，并带有暂停图标。如果作业连续五次失败，则作业将挂起。挂起的任务仍可用，但后台程序将不会为这些任务创建作业，直到用户恢复这些作业为止。
    
    ![“作业挂起”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_suspended.png)
    
    ![一个工具提示，解释挂起的任务无法运行。](/tableau/current/zh-cn/server-linux/zh-cn/Img/backgrounder_job_suspended_details.png)