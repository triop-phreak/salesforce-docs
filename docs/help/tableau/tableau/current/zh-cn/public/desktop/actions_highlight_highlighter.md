---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 387c9f51ff32fbab6a6a7e7af529f21766f0fd68aeca07effaf53b1d63968de8
title: 在上下文中突出显示数据点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions_highlight_highlighter.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_highlighter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec7ea39ca6d154f9d906c855424886543cc86f14f73c78cc292c3e529906cbb5
description: Use the highlighter to interactively search and emphasize specific marks while keeping view context.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 在上下文中突出显示数据点

当您的视图中有大量的数据时，您可能想要以交互方式浏览您的数据并突出显示特定标记或一组标记，同时仍然保持在视图中显示这些标记所在的上下文。

为此，您可以为包括在视图中并对详细级别产生影响的一个或多个离散字段启用荧光笔（有关详细信息，请参见[维度会对视图中的详细级别产生怎样的影响](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles.htm#DimLOD)）。

您可以使用关键字来搜索匹配数据点。荧光笔会立即突出显示与您的关键字搜索匹配或部分匹配的标记。如果您更新视图的基础数据源，则荧光笔中显示的数据也会自动更新。

在以下示例中，荧光笔对“大学”字段处于启用状态。如果针对“公共”输入部分关键字搜索，则会返回两个可能的匹配项。在视图中，Tableau 会突出显示与部分搜索匹配的标记组：“Public Affairs”（公共事务）和“Public Health”（公共卫生）。

![Tableau 工作表上的数据荧光笔。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlight_datahighlighter.png)

您可以根据需要为视图中的任意多个离散字段启用荧光笔。然而，您一次只能使用一个值集进行突出显示。如果想要在仪表板和故事中包括突出显示选项，请在将它们添加到仪表板之前在工作表中启用它们，或者在仪表板上选择工作表，然后从顶部菜单中选择“分析”\>“荧光笔”，并从列表中选择字段。

**仅限 Tableau Desktop**：如果在启用荧光笔卡之后更改其格式，请选择“设置格式”\>“荧光笔”。

如果在仪表板上的工作表中包括了相同的字段，则荧光笔可以跨这些工作表工作。如果找不到相同的字段，则没有找到突出显示的值的匹配项，并且这些工作表中的值将显示为灰色。如果仪表板上显示了多个荧光笔，则一次只有一个荧光笔可以处于活动状态。在这种情况下，会针对上次使用的荧光笔进行突出显示。

## 打开突出显示

1. 右键单击包括在视图并且影响视图中的详细级别的离散字段。然后从上下文菜单中选择“显示荧光笔”。
    
    ![带有“显示荧光笔”选项的字段上下文菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/show_highlighter1.png)
2. 单击荧光笔对话框中，并执行下列操作之一：

- 输入关键字以搜索要突出显示的匹配标记。
- 输入部分关键字以搜索包含搜索文本的所有相关匹配项。
- 在下拉列表中选择一个项。您可以一次选择一个项。
- 将光标悬停在下拉列表中的项上以突出显示视图中的标记，从而获得特殊分析经验。
    
    ![数据荧光笔演示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_highlighter_demo.gif)  
    单击上图可重播动画。

4. 重复步骤 1 和 2 以添加其他荧光笔。
    
    您也可以在突出显示的标记上显示标记标签。若要启用标记标签，请在“标记”卡上单击“标签”，选中“显示标记标签”复选框，并在“标签标记”部分中选择“突出显示”。