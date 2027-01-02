---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 619bfd09bd96b51a03acd8cd63fb624ae50c2b0d309fba787e3e5aed136b250f
title: 缩放和平移视图，以及选择标记
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/inspectdata_pan_zoom.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 054d538b9ddf510d08a651db1d4efd835ded35b04b22d4acbc3ae3e417cf80cf
description: Zoom, pan, and select marks in a view using the view toolbar.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 缩放和平移视图，以及选择标记

在视图的左上角，视图工具栏允许您放大和缩小、平移视图以及选择数据标记。

![视图工具栏。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_main.png)

## 显示或隐藏视图工具栏

**提示：**如果您在 Tableau Cloud 或 Tableau Server 中看不到视图工具栏，请要求内容所有者使用这些说明显示视图工具栏。或者[使用键盘快捷方式](https://help.tableau.com/current/public/desktop/zh-cn/shortcut.htm#Shortcuts_marks)缩放、平移和选择标记。

将光标悬停在地图视图上时，默认情况下会出现视图工具栏，但您可以更改该行为。有关详细信息，请参见[自定义用户与地图的交互方式](https://help.tableau.com/current/public/desktop/zh-cn/maps_customize_interaction.htm)。您还可以在其他类型的视图（例如散点图或盒形图）中显示工具栏。

1. 如果使用仪表板，请选择要在其上显示或隐藏工具栏的区域。
2. 从顶部菜单中，选择“工作表”\>“显示视图工具栏”。然后选择以下选项之一：
    
    - 自动：当您将光标悬停在地图视图上时显示工具栏。
    - 悬停时显示：当您将光标悬停在任何类型的视图上时显示工具栏。
    - 隐藏：不在所选视图上显示工具栏。（但是，为了提高移动设备的可用性，当用户可滚动视图或多个所选内容交互时，工具栏将会出现。）

**提示：**在 Tableau Desktop 中，您可以快速打开或关闭工具栏。右键单击视图中的任意位置，然后选择“显示视图工具栏”或“隐藏视图工具栏”。

## 缩放和平移

视图工具栏提供缩放控件和平移工具，允许您查看缩放视图的不同区域。

### 放大和缩小

在视图工具栏上，单击放大按钮 ![放大按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_zoomin.png) 和缩小按钮 ![缩小按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_zoomout.png) 以放大和缩小。

如果视图工具栏已隐藏，则双击视图可将其放大，按住 Shift 并双击视图可将其缩小。

### 缩放到特定区域

若要放大到视图的特定区域，请单击视图工具栏上的缩放区域工具按钮 ![缩放区域工具按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_zoomarea.png)，然后在视图中拖动。

如果视图工具栏已隐藏，请按住 Ctrl + Shift (Wind0ws) 或 Command+ Shift (macOS) 来使用缩放区域工具。

### 重置视图

放大或缩小之后，视图中的轴会固定到一个特定范围。若要快速重置轴以便轴自动缩放视图以显示您的所有数据，请执行以下操作之一：

- 在 Tableau Desktop 中，单击视图工具栏上的“重置”按钮 ![重置按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_reset.png)。
- 在 Tableau Server 或 Tableau Cloud 上，单击视图工具栏上的缩放主按钮 ![缩放主页按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_reset_web.png)。

### 平移视图

若要平移，请执行以下操作之一：

- 按住 Shift，然后横跨视图拖动。
- 在视图工具栏上，将光标悬停在箭头上，选择平移工具 ![平移工具按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_pan2.png)，然后横跨视图拖动。

## 选择标记

选择标记以在出现的工具提示中查看有关这些标记的信息。您还可以快速查看基础数据或从视图中筛选所选标记。有关详细信息，请参见[工具提示](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Tooltips)。

当您在视图中选择标记时，所有其他标记都会变为灰色以将注意力吸引到所选内容上。您的选择会随工作簿一起保存。

![视图中的选定标记与可视化项上的其他标记一起变暗。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction3.png)

### 选择单个或多个标记

若要选择单个标记，请单击它。若要向所选内容中添加更多单独的标记，请按住 Ctrl 键 (Windows) 或 Command 键 (macOS)。

若要同时选择多个标记，请在使用视图工具栏上的矩形、径向和套索工具时拖动视图。

### 进行矩形选择

矩形工具可选择矩形形状内的标记。若要使用矩形工具，请将光标悬停在视图工具栏上的箭头上，单击矩形工具按钮 ![矩形工具按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_rectanglebutton.png)，然后横跨视图拖动。

**注意：**矩形工具是大多数视图中的默认工具，并且可能不会出现在视图工具栏中。在这种情况下，只需横跨视图拖动即可使用矩形工具。

![突出显示矩形工具按钮的视图工具栏。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_rectangle.png)

### 进行径向选择

径向工具可选择圆形区域内的标记。若要使用径向工具，请将光标悬停在视图工具栏上的箭头上，单击径向工具按钮 ![径向工具按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_radialbutton.png)，然后横跨视图拖动。

![突出显示径向工具按钮的视图工具栏。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_radial.png)

也可以使用径向工具来测量地图视图中的距离。有关详细信息，请参见[在地图中测量数据点与位置之间的距离](https://help.tableau.com/current/public/desktop/zh-cn/maps_measure_distance.htm)。

### 进行套索选择

使用套索工具，您可以通过绘制一个围绕多个标记的手画形状来选择这些标记。如果要仅包括特定标记并排除这些标记周围的其他标记，此工具十分有用。

若要使用套索工具，请将光标悬停在视图工具栏上的箭头上，单击套索工具按钮 ![突出显示套索工具按钮的视图工具栏。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_lassobutton.png)，然后在要选择的标记周围绘制一个手画形状。

![套索工具按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewtools_lasso.png)