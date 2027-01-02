---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d658f4241b4da5bfaff41f0ccd8e7842ff58367144a201c23693618bbf0ae90b
title: 生成条形图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e9ccf117bd4a91da264c3b5766034aaf972aa1285ccae9debaaa3ac23cbea68
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[跳转到主要内容](#main-content)

# 生成条形图

使用条形图可在各类别之间比较数据。创建条形图时会将维度放在“行”功能区上，并将度量放在“列”功能区上，反之亦然。

条形图使用条标记类型。当数据视图与稍后所示的两种字段排列方式之一匹配时，Tableau 会选择此标记类型。您可以向这些功能区中添加其他字段。有关“条形”标记类型的详细信息，请参见[条形标记](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_marktypes.htm#BarMark)。

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>创建垂直条</b></td><td><b>创建水平条</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/dataview_examples_bar1a.png" alt="“列”功能区上的类别度量和“行”功能区上的利润总和度量。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/dataview_examples_bar1b.png" alt="“列”功能区上显示利润总和度量，“行”功能区上显示类别度量。"></td></tr></tbody></table>

若要创建显示四年间的总销售额的条形图，请按照下列步骤操作：

**注意**：在过程结束时，您可以执行一个额外步骤，在条形的顶部显示合计。

1. 连接到示例 - 超市数据源（如有必要，您可以从 [Tableau Public 示例数据页面](https://public.tableau.com/app/learn/sample-data)下载该数据源）。
2. 将“Order Date”（订单日期）维度拖到“列”，并将“Sales”（销售额）度量拖到“行”。

请注意，数据将按年份聚合，并将显示列标题。“Sales”（销售额）度量将聚合为总和，并创建一个轴，而列标题将移到视图的底部。由于您添加了日期维度，因此 Tableau 会使用“线”作为标记类型。

![折线图显示销售额的上升趋势。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_1.png)

5. 在**“标记”**卡上，从视图下拉列表中选择“条形”。

![标记卡上的条形图下拉选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_2.png)

视图会更改为条形图。

![显示 2011 年至 2014 年年度销售数据的条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_3.png)

标记（在本例中为条）是垂直的，因为轴是垂直的。每个标记的长度表示那一年的销售总额。您在此处看到的实际数字可能与您看到的数字不匹配 — 示例数据会随时发生变化。

![工具提示显示所选条形的年份和总销售额。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_4.png)

11. 将“Ship Mode”（装运模式）维度拖到“标记”卡上的**“颜色”**。

视图显示了不同的装运模式如何影响一段时间内的总销售额。每年的比率似乎都一致。

![按装运模式和年份显示销售额的堆叠条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_21.png)

14. 将“Region”（区域）维度拖到“行”功能区，并将其放到“Sales”（销售额）的左侧，以便为地区销售额生成多个轴。

![显示按地区和年份划分的销售额的堆叠条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_22.png)

16. 若要只查看西部区域的数据，您可以筛选掉其他区域。为此，请再次拖动“Region”（区域）维度，这次是从“数据”窗格拖到“筛选器”功能区。

![“数据”窗格、“页面”功能区、“筛选器”功能区和“标记”卡。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_23.png)

18. 在“筛选器 \[区域\]”对话框中，清除“Central”（中部）、“East”（东部）和“South”（南部）复选框，然后单击“确定”。

![显示西部地区按装运模式和年份划分的销售额的堆叠条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_25.png)

此视图使您能深入了解您的数据，例如，西部的装运模式在四年期间内发生了怎样的变化。

## 额外步骤：为堆叠条添加合计

将合计添加到图表中条形的顶部有时就像通过在工具栏中单击“显示标记标签”图标一样简单。但是，当按颜色或大小分解条形时，将标记每个单独条形段，而不是标记条形的合计。只需几步，您就可以在每个条形的顶部添加合计标签，即使这些条形已经细分。从技术上来说，在下一个过程中您添加一条参考线。但通过以特定方式配置该“参考线”，最终您将得到所需的标签。

1. 从“分析”窗格中，将“参考线”拖到视图中，并将其放在“单元格”上。
    
    ![“分析”窗格显示添加自定义参考线的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_26.png)
2. 在对话框中，将“SUM(Sales)”的聚合设置为“总和”，将“标签”设置为“值”，并将“格式设置”下的“线”设置为“无”：
    
    ![用于编辑图表的参考线、参考区间或参考箱的对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_27.png)
    
    然后单击“确定”关闭“编辑参考线、参考区间或参考箱”对话框。

视图中每个条形的顶部现在有货币总计。

![堆叠条形图按年份显示西部地区的销售额。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_28.png)

您可能需要调整视图以使其正常显示。如果条形太窄，数字将被截断；若要修复这一点，请在键盘上按 Ctrl + 向右键以使条形更宽。或者，如果您想要使合计在条形上居中显示 — 默认情况下，合计以靠左对齐方式显示。执行以下操作：

6. 右键单击条形图上的任意合计并选择“设置格式”。
7. 在“设置格式”窗口的“参考线标签”区域中，打开“对齐”控件并为“水平”对齐选择“居中”选项。
    
    ![用于设置参考线格式并设置参考线标签的自定义对齐方式的对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bar_29.png)

## 其他资源

[创建分组条形图](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=zh-cn)：包含嵌入视频的知识库文章，介绍如何创建分组条形图，也称为并排条形图。