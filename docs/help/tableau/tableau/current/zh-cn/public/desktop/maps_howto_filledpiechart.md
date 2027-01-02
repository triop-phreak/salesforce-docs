---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abd5b7ae3aee27ad85dee1da1ff0e0c7ef2de04d2d45aaa2c31313ece173de7f
title: 在 Tableau 中使用饼图创建填充地图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 446f53bbfa4a080938388278a6d78178a0ca8f4be92fb27b628935c81f08e782
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在 Tableau 中使用饼图创建填充地图

饼图标记类型可用于显示相对于整体的简单比例。例如，当您想按地理位置显示产品的利润百分比时，饼图标记可能有效。

在此示例中，饼图标记类型与填充地图标记类型一起使用，以显示相对于州/省/市/自治区总利润的办公用品、家具和技术的利润百分比。它使用 Tableau Desktop 附带的“Sample - Superstore”数据源。

## 使用图层构建地图视图

1. 在 Tableau 中，打开新的工作簿，并连接到“Sample - Superstore”数据源。
2. 在“数据源”页面上，单击“工作表 1”以转到新工作表。
3. 在“数据”窗格中的“Orders”（订单）表下，打开位置文件夹并双击“状态”。
    
    Tableau 会创建一个符号地图其中包含 Sample-Superstore 数据源中每个州/省/市/自治区的数据点。
4. 在“标记”卡上，单击“标记类型”下拉菜单并选择**“地图”**标记类型。
    
    ![“标记”卡中展开的下拉菜单，显示各种图表类型选项，并选择地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/filled_pie1.png)
5. 从“数据”窗格中，将“**Profit**”（利润）拖到“标记”卡上的**“颜色”**。
6. 从“数据”窗格中的“Orders”（订单）表下，打开位置文件夹并将“状态”拖到地图。当字段位于地图上方时，您将看到“添加标记层”的选项。将“状态”拖放到此处以创建一个新层。  
    ![将地理字段拖到已包含地图的画布上时出现的“添加标记层”框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_marks_layer.png)  
    
    现在，您拥有了一个具有两个层的地图：填充的州/省/市/自治区多边形，显示利润和每个州中间的点位置。在接下来的步骤中，我们将把这些点变成饼图。
7. 如果想要组织和命名图层，请单击图层名称右侧的下拉箭头，选择“重命名”，然后将图层重命名为反映其内容的名称，例如“饼图”。
8. 在“饼图”图层上，单击“标记类型”下拉菜单并选择“饼图”标记类型。  
    ![已选择“饼图标记”类型的“标记”卡下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_marks_pie_mark.png)
9. 从“数据”窗格的“Orders”（订单）表中，将“Sales”（销售额）拖到“饼图”图层上“标记”卡上的“大小”。
    
    每个州/省/市/自治区的销售额总和会显示在一个按比例调整大小的圆圈中。
10. 在“数据”窗格中的“Orders”（订单）表下，打开“Product”（产品）文件夹，将“Category”（类别）拖到“标记”卡上的“颜色”。  
    提示：如果饼图的大小太小，请单击“标记”卡上的“大小”并调整大小。  
    地图会更新为显示利润总和，以及每个类别和州/省/市/自治区的销售额总和。

![显示美国各地按类别销售情况的地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/filled_pie4.png)

## 使用双轴构建地图视图

1. 在 Tableau 中，打开新的工作簿，并连接到“Sample - Superstore”数据源。
2. 在“数据源”页面上，单击“工作表 1”以转到新工作表。
3. 在“数据”窗格中的“Orders”（订单）表下，打开位置文件夹并双击“状态”。
    
    Tableau 会创建一个符号地图其中包含 Sample-Superstore 数据源中每个州/省/市/自治区的数据点。
4. 在“标记”卡上，单击“标记类型”下拉菜单并选择**“地图”**标记类型。
    
    ![“标记”卡中展开的下拉菜单，显示各种图表类型选项，并选择地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/filled_pie1.png)
5. 从“数据”窗格中，将“**Profit**”（利润）拖到“标记”卡上的**“颜色”**。
6. 从“数据”窗格中，将**“纬度(生成)”**拖到**“行”**功能区，并将其放在其他“纬度”字段的右侧。
    
    现在有了两个完全相同的地图视图。
7. 在“行”功能区上，右键单击第二个**“纬度”**字段，并选择**“双轴”**。  
    ![从“行”功能区上的字段展开的下拉菜单，其中选择了“双轴”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/filled_pie3.png)  
    
    现在，第二个地图在第一个地图的上面。“标记”卡上现在有三个下拉菜单：每个地图视图都有一个下拉菜单，另一个下拉菜单适用于这两个视图（全部）。这些是三个单独的标记卡，您可以使用它们来控制每个地图视图的视觉详细信息。
8. 在“标记”卡上，单击其中一个“纬度(生成)”选项卡，然后单击“标记类型”下拉菜单并选择“饼图”标记类型。
9. 从“数据”窗格的“Orders”（订单）表中，将**“Sales”（销售额）**拖到所选“纬度(生成)”标记卡上的**“大小”**。
    
    每个州/省/市/自治区的销售额总和会显示在一个按比例调整大小的圆圈中。
10. 在“数据”窗格中的“Orders”（订单）表下，打开“Product”（产品）文件夹，将**“Category”（类别）**拖到同一“标记”卡上的**“颜色”**。

提示：如果饼图的大小太小，请单击“标记”卡上的“大小”并调整大小。

地图视图现在会显示每个州/省/市/自治区的利润总和，以及每个类别的销售额总和。

![显示美国各地按类别销售情况的地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/filled_pie4.png)

## 另请参见：

[Tableau 中的地图概念](https://help.tableau.com/current/public/desktop/zh-cn/maps_build.htm)

[Tableau 地图入门指南](https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_maps.htm)