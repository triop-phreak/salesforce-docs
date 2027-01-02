---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 116e7728b968bedbf0374ed8554b136b9fe1a721c02b0045360ea7d28a414232
title: 创建或修改计划
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5546dc3763a62cdb53cfd70478f6fb8b670d84ce0d1547761c8b483e84cbf6b2
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 创建或修改计划

只有 Tableau Server 管理员才能访问“计划”页面。该页面显示了一个计划列表，包括计划名称、类型、作用范围、任务数、行为（同时或顺序处理）以及计划运行的时间。

**注意**：如果在一个或多个站点上为订阅启用自定义计划，用户将在这些站点上控制其订阅的计划。若要了解详细信息，请参见[启用自定义订阅计划](https://help.tableau.com/current/server-linux/zh-cn/schedule_enable_custom.htm)。

## 创建新计划

1. 在站点中，单击“计划”。
2. 单击**“新建计划”**。

![包含站点状态、分析和设置的创建计划对话框。站点状态选项列表包括后台程序仪表板、未使用内容的统计信息以及基于登录的许可证使用情况。](/tableau/current/zh-cn/server-linux/zh-cn/Img/new-schedule-create.png)

4. 为计划指定一个描述性的“名称”。
5. 选择计划将处理的**“任务类型”** — 刷新数据提取、运行流程或交付订阅。
6. 您必须定义从 1 到 100 的优先级，其中 1 为最高优先级。这是默认情况下将分配给任务的优先级。如果队列中有两个任务处于挂起状态，后台程序将评估数据提取刷新和流程的任务优先级，以及用于确定哪个任务先运行的订阅计划优先级。有关详细信息，请参见[如何划分计划服务器作业的优先级](https://help.tableau.com/current/server-linux/zh-cn/task_prioritization.htm)。
7. 执行：选择计划是并行运行还是按顺序运行。并行运行的计划在所有可用后台程序进程上运行，因此可以更快地完成。
    
    **注意：**即使将此选项设置为并行，同一工作簿的计划也始终以串行方式运行。
8. 完成定义计划的操作。您可以定义每小时、每天、每周或每月计划。**“频率”**会根据您做出的选择自动填充。
    
    ![包含站点状态、分析和设置的导航菜单。站点状态选项列表包括后台程序仪表板、未使用内容的统计信息以及基于登录的许可证使用情况。](/tableau/current/zh-cn/server-linux/zh-cn/Img/new-schedule-monthly.png)
9. 单击“创建”。

## 修改现有计划

1. 导航到“计划”页面。
2. 选择一个现有计划，单击“操作”下拉箭头，然后选择**“编辑设置”**。
    
    ![计划数据提取刷新的列表，其中包含编辑设置、立即运行、重命名或删除的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sched8.png)
3. 完成编辑计划的操作，并单击“保存”。

## 创建或修改计划的规则

以下是创建新计划或修改现有计划时必须遵守的规则。

**注意：**如果您有不遵循这些规则的现有计划，则必须相应地修改它们。不这样做可能会导致意外行为，并且任务可能无法在计划的时间运行。

- 每 15 或 30 分钟运行一次的计划必须具有整点时刻的开始和结束时间。整点时刻示例：凌晨 5 点至凌晨 6 点。

- 任何重复的每日计划必须具有相同的开始和结束分钟。例如，上午 10：35 到下午 4：35。小时可能不同。但是，如果每日计划设置为每天只发生一次，则只需要开始时间，而不需要结束时间。

## 另请参见

[管理任务](https://help.tableau.com/current/server-linux/zh-cn/task.htm)

[数据提取刷新计划](https://help.tableau.com/current/server-linux/zh-cn/publish.htm)

[计划流程任务](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_schedule_flow_task.htm)