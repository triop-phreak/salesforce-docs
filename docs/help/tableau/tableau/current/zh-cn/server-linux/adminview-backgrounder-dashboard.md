---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5ea917da561f5c7b7f66663f5ce368d04f188af7b4e2157518b0991b7b7f4e2
title: 后台程序仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 989a0688f4c5a50af4850f0cdc3fcc702c35f4fb5c3274215f3e8e60014eca89
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[跳转到主要内容](#main-content)

# 后台程序仪表板

“**后台程序仪表板**”视图提供了后台作业的概览。使用此视图，您可以找到有关以下各项的详细信息：

- 作业运行所需的时间。
- 后台程序何时忙碌或超载。
- 成功完成、失败或取消的作业。

注意：此视图不包括流程运行作业。

> [!IMPORTANT]
> 
> 在以前版本的 Tableau Server 中，管理员视图都显示在同一工作簿的单独选项卡中。但是，两个新的管理视图显示为单独的工作簿，而不是现有管理视图工作簿的一部分。您可以通过“服务器或站点状态”页面导航到新的管理视图：  
> ![Tableau Cloud 上的站点状态页面，其中列出了站点状态选项，包括后台程序仪表板、未使用内容的统计信息以及基于登录的许可证使用情况。](/tableau/current/zh-cn/server-linux/zh-cn/Img/new-admin-views-nav.png)

## 摘要和筛选器

![仪表板包括过去 31 天内每个后台程序作业持续时间的时间序列折线图，并辅以显示总作业运行时间直方图的第二张图表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard.png)

**A** \- 顶部是一个汇总图表，用于告知您成功、失败或取消的作业数。您可以单击条形图的各个部分，按作业状态筛选信息。此筛选器应用于整个视图，显示的信息仅包括具有所选作业状态的作业。

**B** \- 您可以通过单击筛选器图标来查找其他筛选器选项。将显示一个“筛选器”窗格，允许您按**“任务类型”**、 **“作业执行时间”**、**“站点”**、**“项目”**、**“内容所有者”**、**“计划”**和 **“后台程序 ID”**进行筛选。后台程序 ID 对于后台程序进程是唯一的。您可以使用它查看有关每个后台程序进程完成的工作的信息。当您选择一个或多个这些筛选器时，它们将应用于整个视图。

![“仪表板筛选器”对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard-filters.png)

## 详细信息

后台程序仪表板有四个部分，每个部分都显示有关作业的不同信息。这些部分中的每一个部分在下拉菜单中都有更多的筛选器，您可以将这些筛选器应用到该特定部分。

1. **左上方的部分**提供有关具有所选作业状态的作业或使用“筛选器”窗格选择的任何筛选器的信息。如果未进行选择，则包含所有作业。
    
    显示的信息也因您使用下拉列表进行的选择而异：
    
    1. **总运行时间**：这显示具有所选作业状态的所有作业的总运行时间，以及您选择的任何其他筛选器。
        
        举例来说，如果选择了“作业状态：失败”和“任务类型：订阅”，则图表将显示所有失败的订阅作业。
    2. **作业数**：这显示为所选作业状态和任何其他选定筛选器运行的作业数。
    3. **最大延迟**：这将显示作业在运行前排队的时间。
    
    ![显示作业随时间的最大延迟的折线图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **右上方的部分**提供有关后台程序在给定日期和时间的繁忙和超载情况的信息。但是，显示的信息取决于您在“筛选器”窗格中为作业状态和其他选项所做的筛选器选择。
    
    ![热图以直观的方式呈现了一周内每项作业运行所需的时间。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    如果单击此部分右上方的信息图标，将显示一个颜色图例。
    
    - 蓝色的变化与该时间段内运行的作业数相关。蓝色越深，正在运行的作业就越多。
    - 橙色的变化与队列时间相关。橙色越深，排队时间越长。
    - 使用这两个指标，您可以确定后台程序何时忙碌（深蓝色）或超载（深橙色）。
    
    ![双变量彩色图说明了排队时间和正在运行的后台作业之间的相关性。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **左下方的部分**提供有关具有所选状态的作业或使用“筛选器”窗格选择的任何其他筛选器的运行时信息。如果未进行选择，则包含所有作业。选择顶部部分中的标记，以使用所选内容填充此部分。
    
    ![按标题显示每项作业的总运行时间的条形图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    下拉列表选择为您提供了更多选项，显示的信息也会相应地更改：
    
    - 选择**“标题”**后，将显示每个单独作业的运行时信息。
    - 选择**“项目”**后，将显示每个项目的总运行时间。
    - 选择**“作业创建者”**后，将显示由特定用户创建的作业的总运行时间。
    - 选择**“站点”**后，将显示该特定站点上作业的总运行时间。
    - 选择**“计划”**后，将显示使用该特定计划的作业的总运行时间。
4. **右下方的部分**指明每个作业运行多长时间。
    
    ![显示每项工作的作业持续时间分布的盒形图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/admin-view-backgrounder-dashboard-botton-right-section.png)