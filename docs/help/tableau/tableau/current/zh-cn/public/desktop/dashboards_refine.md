---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5b27e54acb99657f094670331ec1690d9e263f16e34c8021812e5bf46e59f46
title: 改进您的仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8be7a828396100f86ac8cb4fc8b4ce3be447dc387c0586449f5d0e9df266bf15
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 改进您的仪表板

创建了仪表板并设置其布局后，请花片刻时间回去评估仪表板。本主题列出了一些要检查和改进的方面。

## 一切是否都在正确的位置？

### 确认位置

确保包含您的重要发现或主要问题的视图跨越或占据仪表板的左上角。在您的视图中，最重要的数据应该在 X 或 Y 轴上，不太重要的数据应该在颜色、大小或形状上。

![显示如何向仪表板添加导航的箭头。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dashboard_placement.png)

### 检查标签方向和可读性

重要的标签应该为横向，以便 Viewer（查看者）可以轻松地阅读它们。

![两个条形图，显示了各个交通站点的客流量的相同数据，一个条形图上有纵轴标签，另一个条形图上有横轴标签。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/label_swap.png)

## 查看大小和布局

### 测试您的工作并调整大小

完成仪表板之后，最好对其进行测试，按像您的用户一样加以体验。例如，他们是否将在笔记本电脑上使用 Tableau Reader 查看您的仪表板，是否将在 Tableau Server 上发布仪表板，仪表板是否将嵌入到 Web 应用程序中并通过平板电脑来查看？

测试仪表板之后，您可能会发现要更改一些内容 — 其中通常包括大小以及项目的位置。

Tableau 仪表板被设置为完全适用于典型桌面的固定默认大小。然而，当您（向 Web、在博客中、为演示等）进行发布时，您可能会发现自己受到了更多限制。

可以使用左侧“仪表板”区域中“大小”下面的设置来指定仪表板的整体大小。使用下拉菜单来选择新的大小。

![用于选择固定或相对大小的菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/sizing1.png)

- 自动 - 仪表板自动调整大小，以填充其显示窗口。
- 固定大小 - 仪表板始终保持特定大小。如果仪表板比窗口大，仪表板将变为可滚动。
- 范围 - 仪表板在指定的最小大小和最大大小之间进行缩放，之后将显示滚动条或空白。

### 自定义图像显示（仅限 Tableau Desktop）

向仪表板添加“图像”对象时，可通过选择图像菜单中的选项来自定义图像的显示方式。例如，您可以选择是否“适合图像”，这会将图像缩放为仪表板上的图像对象大小。

默认情况下，仪表板中使用的任何高分辨率图像都将以标准分辨率显示，并且，不管是在标准显示器还是视网膜显示器中查看这些图像，它们都将保持相同大小。

若要在仪表板中利用计划在视网膜显示器上查看的高分辨率图像，您可以使用 @2x 命名约定：

1. 在配有 Retina 显示器的计算机上导航到该高分辨率图像。
2. 使用 <image-name>@2x<file-extension> 格式重命名您的高分辨率图像以包括 @2x 修饰符。例如，logo@2x.png。
3. 在工作簿中，单击“图像”对象并将其拖到仪表板上。
4. 出现提示时，选择您刚刚使用 @2x 命名约定重命名的图像，然后单击“打开”。

注意：EMF 图像文件格式与 Mac 上的 Tableau Desktop 不兼容。

### 使用布局容器

当一个视图筛选另一个视图时，通过帮助仪表板对象重新定位并调整大小，布局容器可以为您的用户创造出更流畅的体验。

以下图像表明了在垂直布局容器中放置两个视图以及不在布局容器中放置视图时仪表板的行为方式。请注意在使用布局容器的仪表板中应用不同筛选器时视图的调整垂直方式。

![带有和不带有布局容器的 Tableau 仪表板。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container2_with.gif)  
单击图像可重播。

添加布局容器

1. 将水平或垂直布局容器拖至仪表板。
    
    ![“仪表板”窗格的“对象”部分，其中突出显示了水平和垂直选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container1.png)
2. 向布局容器中添加工作表和对象。将光标悬停于布局容器上时，会有一个蓝色框指示正在将该对象添加到布局容器流中。
    
    ![将对象拖到可视化项中的布局容器上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container2.png)
3. 若要均匀放置各项，请从布局容器的快捷菜单中选择“均匀分布”：
    
    ![仪表板容器上下文菜单，其中均匀分布选项突出显示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dashboards_layout_container_evendistr.png)
    
    “均匀分布”命令仅可用于您显式添加到仪表板的布局容器。它不可用于您添加项时自动添加的布局容器。

### 用浮动布局换取空间

Tableau 默认情况下在仪表板中使用“平铺”布局，这意味着每个视图、图例和对象都排列在单层网格中，这类似于平铺底层。

![带有平铺图例的散点图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container_float1.png)

如果您想要一个项与另一个项重叠，则可以对一个或多个项改用浮动布局：

![可视化项中某一项的上下文菜单，“浮动”选项处于选定状态。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container_float2.png)

![散点图中图例的上下文菜单已展开，“浮动”选项处于选定状态。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container_float2_web.png)

图例有时可以浮在其他项上，而不是保持平铺。

![带有浮动图例的散点图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/layout_container_float3.png)

有关更多详细信息，请参见[设置仪表板大小和布局](https://help.tableau.com/current/public/desktop/zh-cn/dashboards_organize_floatingandtiled.htm)。

仅限 Tableau Desktop：如果为仪表板创建设备布局，请使用“平铺”布局。它将使您能最大程度地控制的显示方式。请参见[针对不同设备类型创建仪表板布局](https://help.tableau.com/current/public/desktop/zh-cn/dashboards_dsd_create.htm)来了解相关步骤。

## 突出显示概要

### 显示您的用户需要的项

图例、标题、说明和筛选器可能对您的 Viewer（查看者）有用。请确保仅提供用户需要的项。

更改针对您的用户显示的内容：

1. 在仪表板中选择一个视图。
2. 单击选定视图右上角的下拉菜单，选择要显示的项。例如，您可以显示标题、说明、图例以及各种筛选器。
    
    ![带有选项的下拉菜单，用于显示地图上的不同元素，包括标题、说明和图例。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/organizing1.png)
    
    或者，可以在“仪表板”窗格中右键单击“布局”部分中的一项来访问所有这些命令。
    
    ![下拉菜单，包含工作表、标题、说明、图例、筛选器、荧光笔、参数、页面控件、工具栏以及用作筛选器的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/organizing4.png)

**注意：**筛选器只能用于原始视图中使用的字段。

### 消除混乱

通常，在单个仪表板中使用调色板尽量不要超过两个，理想情况下，如果您的数据是定量数据，请只使用一个调色板。删除不必要的文本、线条或阴影，它们不会为您的 Viewer（查看者）提供可操作的信息。请确保真的需要您提供的每个图例，并记住要考虑仪表板的最终发布大小。

![混乱的视觉项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/declutter.gif)  
单击图像可重播。