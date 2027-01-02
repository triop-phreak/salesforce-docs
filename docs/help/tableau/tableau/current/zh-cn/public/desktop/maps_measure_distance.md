---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb369df247c2d2cb93726ea45455efce4e867b92f94155090c410e350b2b004a
title: 在地图中测量数据点与位置之间的距离
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_measure_distance.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_measure_distance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0868a467bd0c6ef2e4b36df965b4dc1c8abb1922adf5cca105074ce5288de9fd
description: Use the Radial tool to measure approximate distances between points on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 在地图中测量数据点与位置之间的距离

在地图视图中浏览数据时，您可能会对数据与其周围的地理、位置或地标之间的关系有疑问。若要回答这些类型的问题，您可以使用径向工具来测量地图视图中的大致距离。

下面的视图显示了 1994 年 1 月至 2014 年 2 月世界各地发生的震级不低于 6.0 的地震次数。

![美国的点位图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_measure_distance1.png)

在全球范围内，此视图非常强大，但您或者您的受众群体可能想要放大并更仔细地浏览特定地区。例如，您可能想要查看过去 10 年内印尼发生的地震次数，特别是在其首都雅加达周边 100 英里范围内发生的地震次数。

为此，您可以使用径向工具查找距离首都大约 100 英里内的所有地震。

按照下面的步骤进行操作以了解如何使用径向工具测量距离。

## 步骤 1：放大到某个区域或位置

使用径向工具在地图中测量距离的第一步是放大到地图视图中的某个区域或位置。有关如何放大和缩小视图的详细信息，请参见[缩放和平移视图，以及选择标记](https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm)。

您也可以使用地图搜索来快速导航到地图上的某个位置。有关如何使用地图搜索的详细信息，请参见[在地图中搜索位置](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsearch.htm)。

**注意**：您可能需要在地图上放大多次，然后才能使用径向工具测量距离。如果缩放的距离超出地图范围，则不会显示测量的距离。有关详细信息，请参见[测量准确性](#MeasurementAccuracy)部分。

![经过地图搜索后，美国的点位图放大了东京。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_measure_distance2.png)

## 步骤 2：选择径向工具

缩放到视图中的特定区域或位置之后，请选择视图工具栏上的径向工具 ，然后单击并横跨视图拖动。测量的距离出现在您横跨视图拖动时所出现的圆的右侧。

有关如何使用径向工具的详细信息，请参见[选择标记](https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm#Select)。

**注意：** 如果看不到测量的距离，则必须进一步放大到视图中的某个位置或区域。

![以 20 英里为半径的东京地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_measure_distance3.png)

**注意：** 如果视图工具栏已隐藏，请按键盘上的 **S** 以使用径向工具。

在拖动时，径向工具将选中在圆的半径范围内的标记。在本示例中，半径为 100 英里，以雅加达为中心。这意味着，按照此数据来看，所有选定的地震 (25) 都是在过去 10 年中距离雅加达大约 100 英里内发生的。

![日本东京的地图，其中标有三个兴趣点。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_measure_distance4.png)

## 测量准确性

默认情况下，径向工具测量会有一个小误差，因为当您远离赤道时，地图投影中的距离会增大和拉长。这意味着径向工具只能测量大致距离。

离赤道越近以及在视图中缩放得越大，径向工具测量的距离就越准确。

**注意：** 按照设计，当您的缩放远远超出视图范围时，径向工具将不会显示测量的距离，原因是测量可能不准确。

## 更改度量单位

默认情况下，工作簿区域设置确定径向工具使用哪些单位来测量距离。如果工作簿区域设置设置为使用英制的国家/地区，则径向工具将以英尺和英里为单位测量距离。如果工作簿区域设置设置为使用公制的国家/地区，则径向工具将以米和公里为单位测量距离。

您可以更改径向工具用于为工作簿中的任何地图视图测量距离的单位。

为此，请选择“地图”\>“地图选项”。接着，在“单位”下，单击下拉菜单并从其中进行选择：

- 如果以米和千米为单位测量距离，请选择“公制”。
- 如果要以英尺和英里为单位测量距离，请选择“美国”
- 如果希望度量单位由工作簿区域设置确定，请选择“自动”。

您选择的单位将随工作簿一起保存，并且，如果您选择将地图视图发布到 Tableau Server、Tableau Cloud 或 Tableau Public，这些单位将会保留。

## 另请参见：

[显示地图标度](https://help.tableau.com/current/public/desktop/zh-cn/maps_customize_interaction.htm#scale)