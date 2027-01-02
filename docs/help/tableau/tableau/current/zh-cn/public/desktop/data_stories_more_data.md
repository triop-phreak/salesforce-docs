---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be837ec2ce2ee46bffea961724de93134242ea6e49969847570ef8d9f0af8cbe
title: 为您的 Tableau 数据故事添加更多数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ece635ae6e8ba0cd94e61822bbb8a4c1c14b1a2a4b6a4be8114ac90fdd10006
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 为您的 Tableau 数据故事添加更多数据

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

数据故事目前支持具有两个维度和一个度量的故事，或者具有一个维度和最多 10 个度量的故事。如果您想编写不需要在仪表板上显示的数据，请使用隐藏工作表来简化仪表板。如果您想在故事中添加两个以上的维度，请串连维度或创建多个数据故事并堆叠它们。  
  

## 使用隐藏工作表

如果您有想要包含在 Tableau 数据故事中的数据并且不需要显示驱动洞察的所有Tableau数据，则可以使用隐藏工作表将其他度量和维度引入您的故事中，而不会弄乱仪表板。  
  

1. 将“数据故事”对象拖到您的仪表板，以查看您可以在“数据故事”对话框中编写哪些工作表。在此示例中，有两个工作表可供编写。  
      
    ![显示两个可用工作表的“数据故事”对话框：“Tourism by Country/Region”（按国家/地区划分的旅游）和“Tourism Over Time”（随时间变化的旅游）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_story_configure_view.png)

1. 通过导航到左侧菜单，选择“浮动”，并将该工作表拖到仪表板上，从而引入另一个数据源，例如“Population”（人口）。  
      
    ![显示三个可用工作表的“数据故事”对话框：“Population”（人口）、“Tourism by Country/Region”（按国家/地区划分的旅游）和“Tourism Over Time”（随时间变化的旅游）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_hidden_3.png)

使用新的可用数据源更新“数据故事”对话框。  

1. 单击进入“布局”，并将大小调整为 1 x 1 以隐藏工作表，但保留故事中的基础数据。  
      
    ![选择了“浮动”的“仪表板”窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_hidden_1.1.png)

您现在可以使用此隐藏工作表配置您的故事。  

**注意：**您可能需要取消选择其他图例元素以隐藏工作表。  

## 串连维度

如果您的数据包含三个维度和一个度量，并且是离散故事，您可以通过创建计算字段来串连（链接在一起）其中两个维度。  
  

1. 从您要在故事中使用的工作表中，单击“分析”并选择“创建计算字段”。
2. 命名计算字段并使用以下公式创建计算，使用 + 号联接维度。  
    \[维度 1\] + \[维度 2\]  
      
    ![显示“\[Population 0-14\]+\[Population 15-64\]”的计算框](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **提示：**将您的维度拖到“计算字段”框中并将它们放入公式中。  

1. 单击“确定”。
2. 将您的新计算字段拖到“详细信息”窗格中，以便在您的数据故事中访问它。

## 堆叠多个数据故事

通过创建多个数据故事并将它们垂直或水平堆叠在仪表板上来编写更多度量和维度。  

举例来说，如果您想创建一个关于实际收入与基准收入的故事，您可以创建两个不同的故事 — 一个包含实际收入和第一个基准，另一个包含实际收入和第二个基准 — 并将它们进行比较。