---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9feeb6c6ebb06f537ce0a00826dc1a4e4f23c1a7625a5efc8f5b223090ea200
title: 使用数据指南浏览仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/data_guide.md
canonical_url: https://help.tableau.com/current/online/zh-cn/data_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8a10f1b15494a1548b956056892690f13d4e1a8ee65c3fef505e1e702806cd5
description: Use Data Guide to add author descriptions and surface insights about a dashboard for users.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使用数据指南浏览仪表板

您是否发现了一个新的 Tableau 仪表板，并想知道数据的含义或如何使用它？或者，您是否曾经发布过一个新的仪表板，并希望能够包含如何使用仪表板的说明？

数据指南提供了关于仪表板的有用信息以及关于仪表板背后数据的洞察。数据指南允许仪表板创建者直接在仪表板中为最终用户提供更多解释性上下文，比如描述和资源链接。并且，数据指南自动显示由[“数据解释”功能](https://help.tableau.com/current/pro/desktop/zh-cn/explain_data.htm)提供支持的洞察，以帮助用户发现异常值，并了解标记的解释。“可视化项解释”（由“数据解释”功能提供支持）识别异常值度量及其背后的潜在关键驱动因素。

这些上下文相关的详细信息可以帮助仪表板用户更容易地导航和使用新的仪表板，允许用户更快地找到洞察，相信他们正在查看正确的数据，为数据提供上下文，并建立对可视化项理解的信心。

或者，如果您有一个带有 Tableau+ 的 Tableau Cloud 站点，您可以通过 Tableau Agent 的仪表板叙述功能，使用 AI 来探索您的仪表板。有关详细信息，请参见[使用 Tableau Agent（测试版）创建仪表板叙述](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard-narratives.htm)。

## 以作者身份自定义数据指南

1. 从您的仪表板中，选择“编辑”按钮。
2. 在工具栏中选择“数据指南”。
3. 在“数据指南”窗格中，键入描述以帮助最终用户理解仪表板的用途。
4. 选择“添加链接”，并为链接文本和 URL 输入描述性标签。
5. 选择“确定”。
6. 选择可视化项（仪表板中的一个工作表）。数据指南会自动更新，因此您可以在仪表板中添加与每个可视化项相关的描述和资源。
7. 键入描述，并添加与可视化项相关的链接。
8. 选择“确定”。

> [!TIP]
> 
> **提示：**若要使用数据指南编写自定义替代文本以提高可视化项的可访问性，请参见[显示更多文本并使其有用](https://help.tableau.com/v0.0/pro/desktop/zh-cn/accessibility_create_view.htm#show-more-text-and-make-it-helpful)。

## 以仪表板用户身份浏览数据指南

1. 从仪表板中，选择工具栏中的“数据指南”。
2. 阅读仪表板的描述并浏览仪表板作者提供的资源。
3. 展开“此仪表板中的数据”和“检测到的异常值”，以了解有关仪表板中使用的基础数据的详细信息。
4. 选择可视化项（仪表板中的一个对象）。
5. 阅读可视化项的描述并浏览仪表板作者提供的资源。
6. 展开“数据摘要”和“检测到的异常值”，以了解有关该可视化项中的数据的详细信息。
7. 选择一个标记（或多个标记），例如图表上的条形或地图上的区域，以查看有关此标记中的数据和应用的筛选器的信息。选择单个标记以查看其值的可能解释。  
      
    ![简短的动画展示了当您单击仪表板、可视化项或标记时数据指南如何显示不同的信息](/tableau/current/zh-cn/online/zh-cn/Img/data_guide_ovw.gif)

## 探索不同级别的数据指南

默认情况下，数据指南会在您打开工作簿时显示。您可以在工具栏中打开数据指南。在“数据指南”窗格的顶部，您会看到您选择的仪表板或可视化项的名称。作为仪表板作者，您可以为仪表板和组成仪表板的各个可视化项编写描述。

### 了解仪表板级别详细信息

在仪表板级别，数据指南：

- 显示仪表板的名称、作者和上次发布日期。
- 可以包括由仪表板作者编写的描述和相关资源（例如视频或 wiki 页面）的链接。
- 列出仪表板使用的数据源以及有关数据的详细信息，例如使用了哪些维度和度量。
- 显示仪表板中检测到的异常值，这些异常值由“数据解释”功能确定。有关详细信息，请参见[“数据解释”功能入门](https://help.tableau.com/current/online/zh-cn/explain_data_basics.htm)。  
      
    ![仪表板级别的“数据指南”窗格](/tableau/current/zh-cn/online/zh-cn/Img/data_guide_dashboard_level.png)

### 了解可视化项级别详细信息

当用户选择特定的可视化项（仪表板对象）时，数据指南：

- 显示可视化项的名称。
- 可以包括由仪表板作者编写的描述和相关资源（例如视频或 wiki 页面）的链接。
- 列出仪表板使用的数据源，包括使用的维度和度量。
- 列出可视化项中应用的筛选器和使用的数据，因此您可以确定用户与之交互的筛选器如何影响数据。仅显示用户可以更改的筛选器。
- 总结了可视化项中使用的数据，包括数据点的数量和排序详细信息。
- 显示可视化项中检测到的异常值，这些异常值由“数据解释”功能确定。有关详细信息，请参见[“数据解释”功能入门](https://help.tableau.com/current/online/zh-cn/explain_data_basics.htm)。  
      
    ![可视化项级别的“数据指南”窗格](/tableau/current/zh-cn/online/zh-cn/Img/data_guide_viz_level.png)

### 了解标记项级别详细信息

当用户选择诸如地图上的区域等一个（或多个）标记时，数据指南：

- 显示标记的名称。
- 列出可视化项中应用的筛选器和使用的数据，这样您就知道哪些被包含，哪些被排除。
- 显示可视化项中检测到的异常值，这些异常值由“数据解释”功能确定。有关详细信息，请参见[“数据解释”功能入门](https://help.tableau.com/current/online/zh-cn/explain_data_basics.htm)。
    
      
    ![标记级别的“数据指南”窗格](/tableau/current/zh-cn/online/zh-cn/Img/data_guide_mark_level.png)

### 获取 Tableau Pulse 指标建议

在 Tableau Cloud 中，当用户选择可视化项时，数据指南会根据该可视化项中使用的字段显示推荐指标。用户可以选择一项推荐的指标以继续在 Tableau Pulse 中对其进行配置。有关详细信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)。

如果没有可以推荐的字段，但可视化项使用的数据源是已发布的数据源，则用户可以在 Tableau Pulse 中选择要连接到的数据源。如果 Data Guide 无法推荐指标、字段或数据源，用户仍然可以打开 Tableau Pulse 从头开始创建指标。

![显示推荐指标的“数据指南”窗格](/tableau/current/zh-cn/online/zh-cn/Img/pulse_data_guide_bootstrapping.png)

## 控制数据指南的可见性

默认情况下，数据指南会在您打开工作簿时显示。当您打开或关闭数据指南时，它会为站点上的所有工作簿保持此状态。在 2023.1 或更高版本中，站点管理员可以为所有用户隐藏数据指南。这将从站点上所有工作簿的 Tableau 工具栏中移除“数据指南”按钮。若要隐藏数据指南，请执行以下操作：

1. 从左侧的窗格中，选择“设置”。
2. 从“常规”选项卡中，滚动到“数据指南的可用性”。
3. 选择“隐藏”。
4. 选择“保存”。