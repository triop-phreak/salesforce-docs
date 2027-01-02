---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2d96d10b5ad9a4402f1c556115dcb3f78f0a00d8a458304492d3e5bb532da73
title: 显示、隐藏标记标签以及设置标记标签的格式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/annotations_marklabels_showhideworksheet.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/annotations_marklabels_showhideworksheet.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0790b15dbbc9c98baf7215289487ae79099520686c5788e4fee517f4c1cc293d
description: Show, hide, and format mark labels to display field values directly on marks in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 显示、隐藏标记标签以及设置标记标签的格式

您可以向可视化项中的标记添加标签。标签可以显示该标记中已表示的数据，或者可以将其他字段添加到“标记”卡上的“标签”功能区中。

标签与注释并不完全相同（注释更像是备注而不是标签）。有关注释的详细信息，请参见[添加注释](https://help.tableau.com/current/public/desktop/zh-cn/annotations_annotations_add.htm)。

## 开启或关闭标签

若要在可视化项中显示和隐藏标记标签，请执行以下操作之一：

- 选择工具栏中的“标记标签”按钮![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/icon_label_text.png)
- 在“标记”卡上选定“标签”，然后选中“显示标记标签”。
- 将一个字段拖到“标记”卡上的“标签”功能区。
    
    **注意**：如果标记类型为文本（包括自动文本），则标签功能区可能会显示**“文本”**而不是**“标签”** 。  
    ![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/label_as_text.png)

若要关闭标签，请再次选择“标记标签”按钮或清除“显示标记标签”选项。

### 使用特定字段作为标签

如果您没有指定使用哪个字段作为标签，Tableau 将使用默认字段。若要将特定字段设置为标签，请将所需字段拖到“标记”卡上的**“标签”**功能区。

## 更改显示的标签

默认情况下，除非标签重叠，否则将为所有标记添加标签。如果附近有太多标记，重叠通常会难以辨认，但如果您愿意，可以将其开启。

在“标记”卡上，单击**“标签”**。选中“允许标签与其他标记重叠”选项。

### 配置**“标记到标签”**

**“标记到标签”**部分为显示的标签提供了更细致的设置。

并非所有选项在任何时候都可用。有些选项（例如线的末端）仅在可视化项的结构支持时才会出现。对话框的外观会有所不同，具体取决于您是使用 Tableau Desktop 还是在浏览器中进行 Web 编辑。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中的标签选项：全部</td><td>Web 编辑中的标签选项：最小/最大</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/label_options.png" alt=""></td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/label_options_webeditmaxmin.png" alt=""></td></tr></tbody></table>

在“标记”卡上，单击**“标签”**。选择一个选项： 

- **全部**.为可视化项中的所有标记添加标签。（这是默认值）
- **最小/最大**。仅为可视化项中字段的最小值和最大值添加标签。此设置会出现其他选项：
    - 范围：您可以为整个表格、每个窗格、每个单元格或每行/饼图的最小值/最大值添加标签。
    - 字段：设置使用哪个字段的最小值/最大值。
    - 选项：您可以选择仅为最小值或最大值添加标签，或为两者添加标签。
- **线的末端**。标记所有线的末端。如果您只想标记起点或终点，请使用“其他选项”。
- **选定标记**。当您在可视化项中选择一个或多个标记时，标签将显示。
- **突出显示的标记**。仅为视图中突出显示的标记添加标签。突出显示可以通过多种方式进行：
    - 选择图例中的成员
    - 在可视化项中选择一个或多个标记（这与“选定标记”选项的行为相同）
    - 使用荧光笔。有关如何使用荧光笔的详细信息，请参见[在上下文中突出显示数据点](https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_highlighter.htm)。
- **最近的标记**。为视图中最近的标记添加标签。如果视图中有日期字段，您可以为与视图中最近的日期或时间对应的所有标记添加标签。与“最小/最大”一样，此设置有一个范围选项。

### 显示和隐藏单个标记标签

您可能只想显示单个标记的标签，或隐藏特定的重叠标记标签。

在可视化项中，右键单击要为其显示或隐藏标记标签的标记，选择“标记标签”，然后选择以下选项之一：

- 自动 - 选择此选项以打开和关闭标签，具体情况视视图以及“标签”下拉菜单中的设置而定。
- 始终显示：选择此选项以显示标记标签。
- 从不显示：选择此选项以隐藏标记标签。

![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/label_marklabel_intheview.png)

显示和隐藏标记仅指该特定标记。标记表示特定维度成员的交集。如果在可视化项中添加或移除维度，标记会更改，并且标签设置会重置。这也可能会影响基于其成员发生变化的计算（例如 TODAY()）构建的标记。

## 设置标记标签的格式

有多种格式选项可帮助您调整标签的外观。可对文本进行自定义、调整字体属性，以及设置对齐方式。这些选项仅适用于 Tableau Desktop。

### 编辑标签文本

**注意**：在编辑标签文本之前，“标签”功能区上必须有一个字段。

1. 在“标记”卡上，单击“标签”。
2. 在打开的对话框中的**“标签外观”**下，单击**“文本”**旁边的更多选项按钮 \[![](https://help.tableau.com/tableau/current/zh-cn/public/desktop/zh-cn/Img/prep_moreoptions_icon.png)\]。
3. 编辑文本。
    - 您可以在此文本编辑器中编辑字体和对齐方式的各个方面，但要获得更完整的选项，请使用“标签”对话框本身（请参见接下来的各个部分）。
    - 您可以使用编辑器中的“插入”按钮向标签添加更多字段，但该下拉列表中仅提供添加到“标签”功能区的字段。
4. 选择“确定”。

### 编辑标签字体

1. 在“标记”卡上，单击“标签”。
2. 在打开的对话框中的**“标签外观”**下，单击**“字体”**下拉列表。可在此处执行以下操作：
    - 选择字型、大小和强调。
    - 选择标签的颜色：
        - 若要选择特定颜色，请从选项中单击一种颜色。
        - 若要使标签与其标记的颜色匹配，请单击“**匹配标记颜色**”。
    - 通过移动菜单底部的滑块来调整标签的不透明度。

### 编辑标签对齐方式

1. 在“标记”卡上，单击“标签”。
2. 在打开的对话框中的**“标签外观”**下，单击**“对齐方式”**下拉列表。可在此处执行以下操作： 
    - 以水平方式对齐标签（左、中、右）。
    - 更改文本的方向。
    - 以垂直方式对齐标签（下、中、上）。
    - 将“换行”设置为自动、打开或关闭。

#### 手动移动标记标签

标签出现后，您可以将其拖到新的位置。例如，在堆叠条形图中，标记标签自动置于每个条的中心。但是，可能需要错开标签，使较长的条不致发生重叠。

选择标记标签，然后在不释放鼠标按键的情况下，将标签拖到其所需位置。

![折线图上点的六个数据标签。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/datalabels8.png)