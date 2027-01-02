---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75669758c6b395db6548b69476d3c42d291604429a3f32dbd9f5096e3c39ebda
title: 调整表和单元格的大小
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb32663a17ced598ada5fe834b11dbe1bba4a2517beec83189723b2031551880
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 调整表和单元格的大小

您可以更改构成表的行、列和单元格的大小。调整表大小的最佳方法取决于视图类型以及要调整大小的表组件。

## 使用命令来调整行和列的大小

1. 从 Tableau Desktop 的工作表中，选择“设置格式”\>“单元格大小”。  
    从 Tableau Cloud 或 Tableau Server 的工作表中，展开“适应”菜单并选择“单元格大小”。  
    ![Web 适应选项的菜单。](https://help.tableau.com/current/public/desktop/zh-cn/Resources/Images/Formatting_web_fit_menu.png "展开的“适应”菜单，带有单元格大小选项。")
2. 选择“增高”、“缩短”、“加宽”或“变窄”命令。若要快速应用这些命令，请参见[用于调整行和列大小的快捷键 (Tableau Desktop)](https://help.tableau.com/current/public/desktop/zh-cn/shortcut.htm#Shortcuts_rows_columns)。

例如，在下面的视图中，我们使用“加宽”和“增高”命令来提高视图的可读性。

![显示按地区和季度细分的销售数据的表格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/cellsize1.png)

**注意：** 对于给定字段，所有成员都具有相同宽度和相同高度。您无法调整单个字段成员的大小。

## 手动调整行和列的大小

手动调整行和列标题或轴的宽度或高度大小：

1. 将光标放在标题或轴的垂直或水平边框上。
2. 在看到大小调整光标 ![水平拖动图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/symbol_horizdrag.png) 时，单击并左右或上下拖动边框。

![描述如何通过向右或向左拖动边框来手动调整列大小的图形。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_manual1.png)

**注意**：在 Web 编辑中，包含太多数据的表不会显示调整大小光标。若要解决此问题并调整列大小：筛选数据（例如右键单击并仅保留单个值），根据需要调整列大小，然后移除筛选器。

## 调整整个表的大小

通过在“单元格大小”菜单中选择“增大”或“缩小”，可以增大或减小整个表的大小。例如，若要在下面显示的视图中增大列的宽度和行的高度，可以选择“单元格大小”\>“增大”。此选项将以视觉上适合的方式增大区的宽度和高度。请注意，在调整表的大小时，行标题的大小会水平增加。

## 调整单元格的大小

可在 Tableau 中创建的任何表都具有作为其基本组件的单元格。对于文本表，单元格是您所需要的。单元格是行和列的交叉点，并且是显示文本的地方。

不过，根据所构造的视图，标识单元格不是始终可能或者有用，例如，散点图就是这样。

如果维度同时是“行”和“列”功能区的内部字段，则操作单元格来改进数据视图会十分有用。在这种情况下，您可在“设置格式”\>“单元格大小”菜单中的两种快捷方式中进行选择：

- 方形单元格 — 调整视图以使单元格的纵横比为 1:1。这会产生方形单元格，这种单元格对于热图很有用。
- 文本单元格 — 调整视图以使单元格的纵横比为 3:1。这种单元格对于文本表很有用。

例如，您可能会看到如下应用了“方形单元格”和“文本单元格”的文本表。文本单元格会强制使用 3:1 的单元格纵横比，并生成易于阅读的简洁表。

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>方形单元格</b></td><td><b>文本单元格</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/cellsize4.png" alt="显示按细分市场和订单年份划分的销售额的表格。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/cellsize6.png" alt="显示不同细分市场和年份的销售数据的表格。"></td></tr></tbody></table>

通过在“设置格式”\>“单元格大小”菜单中选择“方形单元格”，可对下面显示的热图进行修改。这会强制使用 1:1 的单元格纵横比，并生成一个易于分析的简洁表。也可以使用“标记”卡上的“尺寸”滑块来调整每个标记的大小。

![显示 2012 年至 2015 年各细分市场和季度销售额的热图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/cellsize5.png)

更改单元格大小后，可以使用 Ctrl+B 和 Ctrl+Shift+B 来减小或增加表的大小，同时保持单元格纵横比不变。在 Mac 上，键击方式是 Command-B 和 Shift-Command-B。