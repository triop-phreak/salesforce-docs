---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d15d5eabcab8493c652edcc6a51e734b5d78eeeff6c2bd6afdb25c482bf7f70f
title: 生成饼图
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-cn/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 328e2710eeba1039a3ac921573c5a607f8919ec332af099ef1fff8501ee16d6d
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 生成饼图

使用饼图可显示相对于整体的比例。最佳做法是仅使用包含少量切片的饼图。

饼图的基本组件如下所示：

- **标记类型**：饼图
- **颜色**：维度。
    - 维度的每个成员都表示为饼图中的一片或一块楔子。尝试使用唯一值不超过 5 个的维度。
- **角度**：度量。当标记类型设置为“饼图”时，**“角度”**属性会出现在“标记”卡上。

若要创建一个显示不同产品类别对总利润的贡献的饼图视图，请按以下步骤进行操作：

1. 连接到示例 - 超市数据源（如有必要，您可以从 [Tableau Public 示例数据页面](https://public.tableau.com/app/learn/sample-data)下载该数据源）。
2. 将“Profit”（利润）度量拖到“列”，并将“Category”（类别）维度拖到“行”。

Tableau 将“Sales”（销售额）度量聚合为总和。默认情况下，Tableau 显示条形图。

![按类别列出的利润条形图](/tableau/next/zh-cn/public/desktop/zh-cn/Img/pie_1_10.0.png)5. 单击工具栏上的“智能显示”，然后选择饼图图表类型。饼图至少需要一个维度和一两个度量。诸如“利润率”之类的聚合字段不会影响这些要求。

![显示多种图表类型的“智能显示”菜单](/tableau/next/zh-cn/public/desktop/zh-cn/Img/pie_2.png)

在“智能显示”中单击饼图图标之后，将会发生三件事：

- 标记类型更改为**“饼图”**。
- 您放置在**“列”**功能区上的**“Profit”（利润）** 度量（已汇总为“总和”）将移至“标记”卡上的**“大小”**和**“角度”**属性。
- 您放置在**“行”**功能区上的**“Category”（类别）**将移至“标记”卡上的**“颜色”**属性。

![饼图](/tableau/next/zh-cn/public/desktop/zh-cn/Img/pie_3_10.0.png)

结果是相当小的一个饼图。若要放大图表，请执行以下操作：

1. 导航至工具栏中的“适应”菜单，然后选择“整个视图”。
2. 单击“标记”卡上的**“大小”**属性，然后拖动滑块，直到饼图达到所需大小。

12. 通过将“Category”（类别）维度从“数据”窗格拖到“标记”卡上的“标签”来添加标签。

![带有子类标签的饼图](/tableau/next/zh-cn/public/desktop/zh-cn/Img/pie_4.png)

**注意：**饼图还可用作直观显示中的一种标记类型。有关详细信息，请参见[饼图标记](https://help.tableau.com/v0.0/public/desktop/zh-cn/viewparts_marks_marktypes.htm#PieMark)。