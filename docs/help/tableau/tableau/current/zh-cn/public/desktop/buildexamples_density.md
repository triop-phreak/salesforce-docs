---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9322286bf13ed1f953594ec35fd4b23a740533e2a524e638e6a3c07aed71b034
title: 使用密度标记进行构建（热图）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/buildexamples_density.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_density.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b23af01281af0cfb2f1298ef5cf09112678ec8d557e364808b0d93c016664fac
description: Build a density mark heatmap to reveal patterns in dense, overlapping data points.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 使用密度标记进行构建（热图）

使用密度图来呈现包含许多重叠标记的密度数据中的模式或趋势。通过将重叠标记分组，并根据组中的标记数对标记进行颜色编码，Tableau 可达到此目的。

密度图可帮助您标识包含更多或更少数量的数据点的位置。

在 Tableau 中，您可以使用密度标记通过以下方法创建一个图表：将至少一个连续度量放在“列”功能区上，并将至少一个维度或度量放在“行”功能区上（或相反），然后向“标记”卡中添加一个字段。

**注意：**在与包含多个数据点的数据源结合使用时，密度图的效果最佳。

密度图的基本组件如下所示：

- **标记类型**：密度
- **“行”和“列”功能区**：至少一个连续度量，以及至少一个度量或维度
- **“标记”卡**：至少一个连续度量

密度图使用“密度”标记类型。默认情况下，Tableau 将使用自动标记类型。

为了演示密度图如何能帮助了解 Tableau 中的重叠标记，我们从一个包含大量标记的散点图开始，并将其重新创建为密度图。

若要使用密度图按日期查看订单，请按以下步骤操作：

1. 从“开始”屏幕的“**保存的数据源**”部分打开**世界指标**数据源。
    
    ![选择了“World Indicators”的已保存数据源列表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_world.png)
2. 从“Health”（健康）文件夹中，将**“Infant Mortality Rate”（婴儿死亡率）**拖到“列”功能区。Tableau 将此度量聚合为总和并创建水平轴。
3. 将“**Life Expectancy Female**”（女性预期寿命）拖到“**行**”功能区。现在，您有了一个单标记散点图。
    
    ![具有一个标记的散点图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_onepoint.png)
4. 婴儿死亡率和预期寿命均以**总和**（而不是平均值）的形式聚合。右键单击这两个度量，将“度量(求和)”更改为**“平均值”**。
    
    ![“度量(求和)”菜单](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_average.png)
5. 将**“Country/Region”（国家/地区）**维度拖到“标记”卡上的**“详细信息”**。
    
    现在视图中有更多标记。视图中的标记数现在与此数据集中的不同国家/地区数相等。如果将鼠标指针悬停在标记上，您可以看到国家/地区名称、女性预期寿命以及婴儿死亡率。
    
    ![带有工具提示的散点图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_circlemarks.png)
    
    我们已创建了一个基本散点图，但视图中有大量重叠标记，很难看到何处的标记最为密集。
6. 在“**标记**”卡上，从菜单中选择“**密度**”，将此散点图更改为密度图。
    
    通过将称为核心的标记重叠，并对这些核心重叠的位置进行颜色编码，Tableau 创建了一个密度图。重叠数据点越多，颜色的浓度就越深。
    
    ![显示了平均婴儿死亡率和女性平均预期寿命之间的相关性的散点图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_bluedensity.png)
    
    Tableau 默认情况下选择了蓝色调色板，但您可以从十种密度调色板或任何现有调色板中选择。
7. 从“**标记**”卡中选择“**颜色**”，并从菜单中选择“**密度多色 - 浅色**”。
    
    ![密度标记类型的颜色选项](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_colorpalette.png)
    
    调色板的名称指明它们是设计为在具有深色背景还是浅色背景的图表上使用的。由于我们的图表的背景为浅色，因此我们选择了“浅色”调色板。这会更改图表上的调色板。更为集中的区域将显示为红色，而没有重叠标记的区域将显示为绿色。
    
    **注意：**颜色图例对于密度标记不可用。
8. 在“颜色”菜单中，使用“浓度”滑块来增加或减少密度标记的鲜艳度。例如，增加浓度（或鲜艳度）会减少数据中的“最大热度”点，以便显示更多内容。
    
    ![应用于可视化项的密度调色板。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/density_colors.gif)
9. 从“标记”卡中选择“**大小**”，调整密度核心的大小。
    
    ![增加标记大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/kernel.gif)

有关详细信息，请参见[更改视图中标记的类型](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_marktypes.htm)和[在 Tableau 中创建显示趋势或密度的热图](https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_heatmap.htm)。