---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b61b196033618ef1caa90656697b647189b9b36ad47dc4037fa53031ae5039f5
title: 生成填充气泡图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d233c83b073f59619b8b5aee526510fc91404618d81fb2a361d0473ff9802937
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 生成填充气泡图

使用填充气泡图可以在一组圆中显示数据。维度定义各个气泡，度量定义各个圆的大小和颜色。

填充气泡图的基本组件如下所示：

- **标记类型**：圆形
- **详细信息**：维度
- **大小**：“度量”
- **颜色**：“维度”或“度量”
- **标签（可选）**：“维度”或“度量”

若要创建显示不同产品类别的销售额和利润信息的基本填充气泡图，请按以下步骤进行操作：

1. 连接到示例 - 超市数据源（如有必要，您可以从 [Tableau Public 示例数据页面](https://public.tableau.com/app/learn/sample-data)下载该数据源）。
2. 将“Category”维度拖到“列”功能区。水平轴显示产品类别。
3. 将“Sales”（销售额）度量拖到“行”功能区。度量将聚合为总和并将显示一个垂直轴。当“列”功能区上有一个维度且“行”功能区上有一个度量时，Tableau 将构建一个条形图（默认图表类型）。
4. 单击工具栏上的“智能显示”，然后选择填充气泡图图表类型。
    
    ![带有多个可视化项类型选项的“智能显示”窗格。选择了填充气泡，文本显示“对于填充气泡，请尝试 1 个或多个维度、1 个或 2 个度量”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bubbles_1.png)
    
    Tableau 会构建此填充气泡图：
    
    ![带有三个单独圆圈的气泡图，标有以下类别：“Furniture”（家具）、“Office Supplies”（办公用品）和“Technology”（技术）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bubbles_2_10.0.png)
5. 将“Region”拖到“标记”卡上的“详细信息”以在视图中包括更多气泡。
    
    ![带有四个单独圆圈的气泡图，分别表示以下每个类别：“Furniture”（家具）、“Office Supplies”（办公用品）和“Technology”（技术）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bubbles_3_10.0.png)

接下来，我们将向视图中添加另一层信息。

1. 将“Profit”（利润）拖到“标记”卡上的“颜色”中：
    
    ![气泡图中的单独圆圈根据以下每个类别分为东部、中部、南部和西部区域：“Furniture”（家具）、“Office Supplies”（办公用品）和“Technology”（技术）。气泡颜色会有所不同，以反映“Sum (Profit)”度量。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bubbles_4_10.0.png)
2. 将“Region”拖到“标记”卡上的**“标签”**以说明每个气泡所代表的内容。
    
    ![带有四个单独圆圈的气泡图，分别表示以下每个类别：“Furniture”（家具）、“Office Supplies”（办公用品）和“Technology”（技术）。气泡颜色会有所不同，以反映“Sum (Profit)”指标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/bubbles_5_10.0.png)
    
    气泡的大小显示不同的地区和类别组合的销售额。气泡的颜色表示利润（蓝色越深，利润越高）。
    
    有关设置标记标签格式的信息，请参见[显示、隐藏标记标签以及设置标记标签的格式](https://help.tableau.com/current/public/desktop/zh-cn/annotations_marklabels_showhideworksheet.htm)。

为了进一步完善此视图，您可以编辑 “Profit”（利润）的颜色，以使用不同的颜色显示负利润。或者，创建一个显示利润除以销售额（即，利润率）的计算字段，然后将该字段放置在“颜色”上，而不是创建绝对利润。有关详细信息，请参见[调色板和效果](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_markproperties_color.htm)。