---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3e12856f11a797225ecd3946cab8ba0555771878b244fa4b90b318591844269
title: 创建有效仪表板的最佳做法
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35028d78db6890a9a8ad3e75c852c64a3c39980d8aa33911fd97e2c22fde95a1
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 创建有效仪表板的最佳做法

精心设计的仪表板可以协调组织的工作，帮助发现关键的见解，并加快决策速度。使用本主题获取关于在 Tableau 中创建有效仪表板的最佳做法的提示。

## 您的目标是什么？

### 了解您的目标和受众群体

最佳可视化效果具有明确的目的并且适用于其预期受众群体。对于此仪表板，您想要说些什么？您是要介绍结论还是介绍关键问题？

除了要知道您想要说什么之外，还要知道您要对谁说，这很重要。您的受众群体是彻底了解还是不熟悉此主题？他们将需要哪种线索？进入设计阶段之前思考这些问题可以帮助您创建成功的仪表板。

### 利用最常查看点

大多数 Viewer（查看者）会从网页左上方开始浏览 Web 内容。知道您的仪表板的主要目的后，放置您的最重要的视图时，一定要使其占有或跨越您的仪表板左上角。在下面的仪表板中，作者决定让地图视图包含关键信息。

![美国地图、描绘各州利润的条形图，以及按细分市场详细列出利润和按子类列出平均利润的表格。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/dashboard_best_practices3.png)

## 针对现实世界设计

### 按最终显示大小创作

默认情况下，Tableau 仪表板设置为使用固定大小，如果您保留此设置，请务必按照将要查看的大小来构建您的可视化项。您也可以将“大小”设置为“自动”，这会使 Tableau 根据屏幕大小自动适应可视化项的总体尺寸。这意味着，如果您设计 1300 x 700 像素的仪表板，Tableau 将调整它的大小以适应小型显示器 - 有时这会使用视图或滚动条挤成一团。“范围”大小调整功能可帮助避免这一点。

![用于选择仪表板上的固定或相对大小的菜单，并带有设备预览选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/sizing3.png)

如果使用 Tableau Desktop 创建仪表板，您还可以针对特定设备布局进行设计，例如，以便在平板电脑上您的仪表板包含一组视图和对象，而在手机上则显示另一组。请参见[针对不同设备类型创建仪表板布局](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_dsd_create.htm)来了解相关步骤。

### 限制视图数

一般情况下，将仪表板中包括的视图数限制为两个或三个是一个好主意。如果您添加的视图太多，则详细信息中可能会丢失视觉清晰度和重点。如果发现故事范围需要超过两个或三个视图，则始终可以创建更多的仪表板。

发布仪表板后，视图太多也可能会干扰您的仪表板性能。有关性能的更多详细信息，请参见[加快可视化项的速度](https://help.tableau.com/current/pro/desktop/zh-cn/perf_visualization.htm)。

![限制仪表板上的标记数。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/dashboard_best_practice1.gif)  
单击图像可重播。

## 添加交互功能以鼓励探索

### 显示筛选器

筛选器可帮助用户指定在视图中显示哪些数据。

为字段启用筛选器：

- 在 Tableau Desktop 中 — 在“数据”窗口中右键单击字段，并选择**“显示筛选器”**。
- 在 Tableau Server 或 Tableau Cloud 中 — 在工具栏中单击“显示/隐藏卡”\>“筛选器”。

您可以为不同类型的数据自定义每个筛选器。例如，您可以将筛选器显示为多选的复选框、单选的单选按钮或下拉列表等。您可以包括搜索按钮、显示所有字段的选项、空控件等。您还可以编辑筛选器的标题，为您的 Viewer（查看者）提供有关如何与数据交互的清楚说明。

![表格显示了家具、办公用品和技术等不同类别和子类的细分市场利润。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/best-practice-viz-design7.png)

### 启用突出显示

您可以使用工具栏上的**“突出显示”**按钮来设置各视图之间的突出显示。打开突出显示后，在一个视图中选择数据会突出显示其他视图中的相关数据。您可以为所有字段打开突出显示，也可以选择特定字段。有关可用于突出显示数据的不同方法的详细信息，请参见[突出显示操作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_highlight.htm)。

您也可以显示荧光笔，允许客户基于他们输入或选择的内容突出显示部分视图。

显示荧光笔：

1. 转到视图所在的工作表（或从仪表板中选择“转到工作表”）。
2. 右键单击要突出显示的字段（该字段必须为离散字段），并选择“显示荧光笔”：
    
    ![显示按细分市场划分的利润的表格，其中上下文菜单已展开并且“显示荧光笔”选项已选择并突出显示。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/dashboard_best_practices4.png)
    
    在荧光笔中，您的用户将能够选择或输入词条以在视图中突出显示数据：
    
    ![显示按细分市场划分的利润的表格，其中在突出显示的子类别配置选项中输入搜索文本。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/dashboard_best_practices5.png)