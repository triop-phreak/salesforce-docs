---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 970f437fb006fd81805149a4db8e4d063fd36ac7de96221da3687fb2e59e167e
title: 刷新 Tableau 数据故事中的参数
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e558a2577615d0a905c347562bdabb7645fe029ff2f8e51c0a515181ffd00037
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 刷新 Tableau 数据故事中的参数

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

如果您已将参数添加到仪表板并正在使用数据故事，您会注意到单击参数会刷新您的可视化项，但不会刷新故事。发生这种情况是因为参数不会像筛选器那样刷新基础数据。

若要使用参数数据刷新您的 Tableau 数据故事，请向您的仪表板添加一个“刷新”按钮，以更新您的故事以与您的参数保持一致。

1. 在工作簿中创建新工作表。
2. 使用以下信息在新工作表中创建一个计算字段：

> > 名称：Refresh
> > 
> > 内容：“refresh”

![一个名为“Refresh”并包含“refresh”一词的计算字段](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_parameter_calcfield.png)

1. 单击“确定”，然后将新计算字段（“Refresh”）拖到新工作表上。
2. 右键单击该字段，并单击“显示标题”以隐藏标题。

![选择了“显示标题”的“Refresh”字段的打开菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_parameter_showheader.png)

1. 为您的按钮选择一个形状。

![选择了方形的“标记”的打开菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_parameter_shape.png)

1. 返回仪表板并将包含刷新按钮的工作表拖到仪表板上的参数旁边。
2. 将光标悬停在按钮上，选择“更多选项”，然后单击“标题”以隐藏标题。
3. 将光标悬停在按钮上，然后单击“用作筛选器”。

![对象处于选定状态，筛选器图标已单击，并且“用作筛选器”已选定。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_parameter_refreshfilter.png)

1. 调整您的参数，然后单击新的刷新按钮。该按钮会更新您的故事以与参数保持一致。