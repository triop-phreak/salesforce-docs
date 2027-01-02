---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08cf82e1644d56161ee5a65fc3b35fa35f51260a64a1b3fa4d67cf5cc8abbafa
title: 快速开始：组合图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81311a18d1224085748b66420cc4d58e919e5ea88a6c7e6216782cee87da3fba
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 生成组合图

组合图是在同一可视化项中使用多个标记类型的视图。例如，您可以将利润总和显示为条形，穿过条形的线条显示销售额总和。您也可以使用组合图在同一视图中显示多个详细信息级别。例如，您可能有一个折线图，其中的各个折线显示每个客户细分一段时间内的平均销售额，则您可以有另一条折线，显示所有客户细分组合平均值。

若要创建组合图，请执行以下步骤：

1. 连接到示例 - 超市数据源（如有必要，您可以从 Tableau Public 示例数据页面下载该数据源）。
2. 导航到新工作表。
3. 从**“数据”**窗格中，将“Order Date”（订单日期）拖到“列”功能区。
4. 在“列”功能区上，右键单击“YEAR(Order Date)”，并选择“月”。
    
    ![筛选器菜单，其中已选择并突出显示“月份”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/area_charts1.2.png)
5. 从“**数据**”窗格中，将“Sales”（销售额）拖到“行”功能区。
6. 从“**数据**”窗格中，将“Profit”（利润）拖到“行”功能区，并将其放在“SUM(Sales)”右侧。
7. 在“行”功能区上，右键单击“SUM(Profit)”，并选择“双轴”。
    
    ![展开了上下文菜单并选择了“双轴”选项的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combo_chart3.png)
    
    视图将更新。度量名称将添加到“标记”卡上的“颜色”以区分各条线。
    
    ![按月显示利润和销售额的折线图可视化项，其中利润显示为蓝色，销售额显示为橙色。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combo_chart2.png)
    
    **注意**：某些标记可以隐藏在其他标记后面。若要将标记前移或后移，请右键单击可视化项中的一个轴，并选择“将标记后移”或“将标记前移”。
8. 在“SUM(Profit) 标记”卡上，单击“标记类型”下拉列表，并选择“条”。
    
    ![选择了“Sum of Profits”（利润总和）标记并且下拉菜单已展开的“标记”卡，其中选择了条形图选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combo_chart4.png)
9. 在可视化项中，右键单击“Profit”（利润）轴，并选择“同步轴”。
    
    ![展开了上下文菜单并选择了同步轴选项的条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combo_chart5.png)
    
    视图更新为如下所示：
    
    ![按月显示利润和销售额的可视化项，其中利润以蓝色条形显示，销售额以橙色线条显示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combo_chart6.png)