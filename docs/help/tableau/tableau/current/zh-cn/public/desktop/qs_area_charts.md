---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2685122f8d96e77270f3a3651113c64ad6c1b36369a198b624ca7c804c4f61d1
title: 快速开始：区域图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e130462fc62588297b4d10bf83cdccca532fbd4fa0bcdc39edf78d5fa7a2afe
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 创建区域图

区域图是一种折线图，其中线和轴之间的区域用颜色标记为阴影。这些图表通常用于表示一段时间内的累计合计，是显示堆叠线条的便携方式。

区域图的基本组件如下所示：

- **标记类型**：区域
- **“列”功能区**：维度
- **“行”功能区**：度量
- **颜色**：维度

您可以创建具有离散或连续维度的区域图。

- _连续_维度使用线性连续轴来可视化数据。这些图表对于显示趋势和比例变化非常有用，特别是在数据点分布不均匀的情况下。
- _离散_维度使用离散的分类标题来可视化数据。这些图表有助于显示增量数据，例如会计期间。

若要了解有关离散和连续数据类型的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles.htm)。

若要创建区域图，请执行以下步骤：

1. 连接到**示例 - 超市**数据源（如有必要，您可以从 [Tableau Public 示例数据页面](https://public.tableau.com/app/learn/sample-data)下载该数据源）。
2. 导航到新工作表。
3. 从**“数据”**窗格中，将“Order Date”（订单日期）拖到“列”功能区。
4. 在“列”功能区上，右键单击“YEAR(Order Date)”，并选择“月”。
    
    ![筛选器菜单，其中已选择并突出显示“月份”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/area_charts1.2.png)
5. 从“**数据**”窗格中，将“Quantity”（数量）拖到“行”功能区。
6. 从**“数据”**窗格中，将“Ship Mode”（装运模式）拖到“标记”卡上的“颜色”。
7. 在“标记”卡上，单击“标记类型”下拉列表，并选择“区域”。
    
    ![“标记”菜单中显示的区域图类型，其中选择了“区域类型”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/area_charts2.png)

可视化项将更新为如下：

![堆积区域图显示随时间变化的订单数量，并按运输方式细分。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/area_charts1.png)

您可以向区域图中添加格式设置。例如，您可以编辑颜色图例以及打开标记标签和边框。有关详细信息，请参见[在工作表级别设置格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_worksheet.htm)。

您也可以对区域图使用突出显示动作。例如，选择图例中的某种颜色或开启荧光笔时将会突出显示整个区域，而不仅仅是线条。有关详细信息，请参见[突出显示动作](https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight.htm)。