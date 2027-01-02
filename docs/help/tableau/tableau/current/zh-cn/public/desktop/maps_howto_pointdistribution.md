---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f28d49988739c8d6a0b6f5c48220c4e7cbb8dfedbbab0b603561a8b8a3a530bc
title: 在 Tableau 中创建突出显示可视数据群集的地图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82d366a74d99f334ef68da53e339067a444cc917db0cf04a9da01401192e3a14
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在 Tableau 中创建突出显示可视数据群集的地图

您可以在 Tableau Desktop 中创建地图，以帮助您发现视觉集群，如以下示例所述。这些类型的地图称为点分布图。

点分布图非常适合于显示数据点位置的分布情况。

本主题说明如何使用示例创建点分布图。请按照本主题中的示例了解如何设置数据源，并构建点分布图的视图。

![点数据点聚集在美国东部的地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pointdistribution_maps1.png)

## 您的数据源

若要创建点分布图，您的数据源应包括以下类型的信息：

- 所有位置的纬度和经度坐标

例如，下表是 Hail（冰雹）数据源的一个片段，它包含在 Tableau Public 上的[“在 Tableau 中创建点分布图”示例工作簿](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)中。它包含从 1955 年到 2013 年美国各地冰雹风暴的纬度和经度坐标的列。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>纬度</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>经度</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101.5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38.5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92.5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89.6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39.2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39.5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90.0800</td></tr></tbody></table>

## 基本地图组件

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>“列”功能区</b>：</td><td><i>经度</i>（连续度量，分配的经度地理角色）</td></tr><tr><td><b>“行”功能区</b>：</td><td><i>纬度</i>（连续度量，分配的纬度地理角色）</td></tr><tr><td><b>标记类型</b>：</td><td><i>自动</i></td></tr></tbody></table>

## 构建地图视图

若要按照此示例执行操作，请从 Tableau Public 中下载[“在 Tableau 中创建点分布图”示例工作簿](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)，然后在 Tableau Desktop 中将其打开。

1. 打开新工作表。
2. 确保将**“Latitude”（纬度）**地理角色分配给纬度字段，并将**“Longitude”（经度）**地理角色分配给经度字段。
    
    有关详细信息，请参见[为字段分配地理角色](https://help.tableau.com/current/public/desktop/zh-cn/maps_geographicroles.htm#AssignRole)。
3. 在“数据”窗格中，双击**“纬度”**和**“经度”**以将它们添加到视图中。
    
    “经度”和“纬度”字段会添加到“列”和“行”功能区中，并创建具有一个数据点的地图视图。
    
    ![美国地图，其中有一个蓝点标记密苏里州。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pointdistribution_maps2.png)
4. 在“列”功能区上，右键单击**“经度”**，并选择“维度”。
    
    ![一个下拉菜单，包含用于筛选、格式化和更改平均经度维度的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pointdistribution_maps3.png)
5. 在“行”功能区上，右键单击**“纬度”**，并选择“维度”。
    
    地图视图会使用数据源中的每个位置进行更新。
    
    **注意**：您可能需要从视图中筛选一些数据点。
6. 在“标记”卡上单击“大小”，然后向左移动滑块。
    
    ![“标记”卡的大小滑动条。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pointdistribution_maps4.png)

您的点分布图现已完成。现在，您的数据源中每个位置的数据点都已绘制在地图上（除去了您从视图中筛选的任何数据点）。您现在可以看到大多数冰雹发生在美国的东半部。

![美国地图，其中蓝色标记表示数据点。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pointdistribution_maps5.png)

## 另请参见：

[Tableau 中的地图概念](https://help.tableau.com/current/public/desktop/zh-cn/maps_build.htm)

[在 Tableau 中创建显示定量值的地图](https://help.tableau.com/current/public/desktop/zh-cn/maps_howto_symbol.htm)