---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c3362f82117a21e86b55cc9e7763f26cf2711f687683828fbb3ad76545365ec
title: Tableau 支持用于构建地图视图的位置数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76c162ea36d6cfbeb9b946556443e430ebcaa6fb268256f59e1a95b7e843b638
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Tableau 支持用于构建地图视图的位置数据

Tableau 支持全球机场代码、城市、国家、地区、领地、州、省和一些邮政编码和二级行政区（县同级别地区）。Tableau 也支持美国地区代码、核心基础统计区域 (CBSA)、都市统计区域 (MSA)、国会选区和邮政编码。此外还支持任何纬度和经度坐标，只要它们是十进制度数。

**注意：**有关 Tableau 支持的数据位置（按国家/地区）的完整列表，请参见 Tableau 网站上的[关于 Tableau 地图](https://www.tableau.com/zh-cn/mapdata)。

  

## 在 Tableau 不能识别您的位置数据的情况下该怎么办

- **如果 Tableau 可识别您的位置数据，并为您的字段自动分配地理角色**（您将知道此情况发生，因为“**数据**”窗格中这些字段的旁边将有一个地球图标 ![指示应用于字段的地理角色的地球图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/geoicon.png)），然后您即可构建地图视图。只需双击其中的一个地理区域就可得到地图。
- **如果 Tableau 未立即识别您的位置数据**，并且您无法构建地图视图，您将需要为字段分配地理角色。请参见[为字段分配地理角色](https://help.tableau.com/current/pro/desktop/zh-cn/maps_geographicroles.htm#AssignRole)部分了解操作方法。
    
    **注意**：只有当 Tableau 支持您的位置数据时，此过程才适用。如果 Tableau 不支持您的数据，在 Tableau 中映射该数据的同时，您还可以执行一些操作：
    
    - [编辑数据源中的位置名称以与 Tableau 位置名称匹配](https://help.tableau.com/current/pro/desktop/zh-cn/maps_editlocation.htm)
    - [自定义您的数据地理编码](https://help.tableau.com/current/pro/desktop/zh-cn/custom_geocoding.htm)
    - [混合地理数据](https://help.tableau.com/current/pro/desktop/zh-cn/maps_customgeocode_ex_datablend.htm)
    - [使用空间数据来构建地图视图](https://help.tableau.com/current/pro/desktop/zh-cn/maps_shapefiles.htm)
    
    **注意：**在 Tableau Desktop 版本 10.2 和更高版本上才支持连接到空间数据。

## 另请参见

[关于 Tableau 地图数据](https://www.tableau.com/zh-cn/mapdata)

[关于 Tableau 地图合作伙伴](https://www.tableau.com/zh-cn/mapdata#vendors)

## 此部分中的其他文章