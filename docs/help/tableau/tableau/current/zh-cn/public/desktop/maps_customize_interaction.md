---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a20088154f7fb2d7935a081bac79f76a3f688c6ce4ee51c7755a8f93e3009833
title: 自定义用户与地图的交互方式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85885cc5b102e961f2e1e3a3ace80c97ea075836737f1c8b64506bd32c2d6f00
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 自定义用户与地图的交互方式

创建地图视图时，您可以使用一些不同的方式来浏览视图并与其交互。您可以放大和缩小视图、进行平移、选择标记，甚至可以通过地图搜索来搜索全球各地。

但是，有时您希望限制受众群体与您的地图的某些交互方式。

您可以使用“地图选项”对话框，通过以下方式来自定义受众与视图的交互方式。

## 显示地图标度

您可以在地图上显示比例，以便您的受众可以了解数据点之间的距离。此比例显示在视图的右下角，并在您放大和缩小地图时进行更新。

**注意**：地图比例将不会显示在非 Web 墨卡托投影上，例如使用 Plate Carrée 的 WMS。

若要在地图上显示地图比例，请执行以下操作：

1. 选择“地图”\>“地图选项”。
2. 在视图中出现的“地图选项”对话框中，选择“显示地图比例”。
3. 在“单位”下，单击下拉菜单并选择所需的单位。

- 如果希望比例以米和千米为单位显示测量值，请选择“公制”。
- 如果希望比例以英尺和英里为单位显示测量值，请选择“美制”。
- 如果希望度量单位由工作簿区域设置确定，请选择“自动”。
    
    **注意**：此设置还确定径向工具测量距离所使用的单位。有关详细信息，请参见“在地图视图中测量数据点与位置之间的距离”主题中的[更改度量单位](https://help.tableau.com/current/public/desktop/zh-cn/maps_measure_distance.htm#units)部分。

## 隐藏地图搜索

您可以隐藏地图搜索图标，使受众无法在地图视图中搜索位置。

隐藏地图搜索图标：

1. 选择“地图”\>“地图选项”。
2. 在视图中出现的“地图选项”对话框中，清除“显示地图搜索”。

**注意：** 隐藏地图搜索图标时，也会为发布在 Web 上的视图隐藏查找按钮。有关“找到我”按钮的详细信息，请参见[浏览地图中的数据](https://help.tableau.com/current/public/desktop/zh-cn/maps_explore.htm)。

## 隐藏视图工具栏

您可以在地图视图中隐藏视图工具栏，使受众无法将地图锁定到适当的位置，或将地图自动缩放到您的所有数据。

隐藏视图工具栏：

1. 选择“地图”\>“地图选项”。
2. 在视图中出现的“地图选项”对话框中，清除“显示视图工具栏”。

**注意：** 隐藏视图工具栏时，您仍然可以使用键盘快捷方式来缩放视图、进行平移以及选择标记。有关详细信息，请参见[用于选择和导航标记的快捷键](https://help.tableau.com/current/public/desktop/zh-cn/shortcut.htm#Shortcuts_marks)。

## 关闭平移和缩放

您可以在地图视图以及背景图像中关闭平移和缩放，以使受众无法平移或缩放视图。

关闭平移和缩放：

1. 选择“地图”\>“地图选项”。
2. 在视图中出现的“地图选项”对话框中，清除“允许平移和缩放”。

当您关闭平移和缩放时，将会从视图工具栏中移除平移工具和所有缩放控件，并且矩形工具将成为默认工具。用于放大和缩小视图或者平移的键盘快捷方式不再起作用。如果地图搜索图标未隐藏，则仍然可以用地图搜索框搜索位置来导航视图。

## 另请参见：

[在地图中搜索位置](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsearch.htm)

[缩放和平移视图，以及选择标记](https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm)