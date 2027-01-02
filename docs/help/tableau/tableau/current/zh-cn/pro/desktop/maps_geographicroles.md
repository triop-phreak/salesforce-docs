---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 959dbc413763b6cde2a0da72c13f1eed947a3627266663bd90d75990eebe23ee
title: 在 Tableau 中设置地理字段的格式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c15d338c5607297b33735efd48d154b103afa2087986e8e71c50b1d8a460cfde
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 分配地理角色

本文介绍如何在 Tableau 中为字段分配地理角色，以便您能够使用它来创建地图视图。

_地理角色_将字段中的每个值与一个经纬度值关联。在为字段分配地理角色时，Tableau 会基于已经内置于 Tableau 地图服务器中的数据为您的数据中的每个位置分配经纬度值。

## 为字段分配地理角色

基于位置的类型（例如州/省/市/自治区与邮政编码）分配地理角色可确保在地图视图上正确绘制您的数据。例如，您可以将“城市”地理角色分配给包含一系列城市名称的字段。

如果为字段分配了地理角色，当您将该字段添加到**“标记”**卡上的**“详细信息”**时，Tableau 会创建地图视图。换句话说，Tableau 会对该字段中的信息进行_地理编码_。

**为字段分配地理角色：**

- 在“数据”窗格中，单击字段旁边的数据类型图标，选择“地理角色”，然后选择要分配给字段的地理角色。

![用于选择地理角色类型的“地理角色”菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/georoles1.png)

为字段分配地理角色时，Tableau 会向“数据”窗格的度量区域中添加两个字段：“纬度(生成)”和“经度(生成)”。

这些字段包含经纬度值，并分配有纬度和经度地理角色。如果双击其中的每个字段，Tableau 会将这些字段添加到“列”和“行”功能区，并使用 Tableau 背景地图创建一个地图视图。  
![Tableau 生成的纬度和经度度量。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/georoles2.png)

## Tableau 中的地理角色类型

下表描述了 Tableau 中可用的地理角色。许多地理角色为国际角色，但有些地理角色仅限于美国境内。

您可以根据您的字段包含的地理数据类型为字段分配地理角色。例如，您可以将“机场”地理角色分配给包含国际航空运输协会 (IATA) 代码的字段。

如果您的位置数据不适合于这些角色其中之一，您可能必须导入自定义地理编码才能在地图上绘制数据。有关详细信息，请参见[Tableau 无法识别和在地图上绘制的地理编码位置](https://help.tableau.com/current/pro/desktop/zh-cn/custom_geocoding.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>地理角色</b></td><td class="BodyD-Column1-Body1"><b>如果字段包含以下内容，则将此角色分配给字段：</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">机场</td><td class="BodyD-Column1-Body2">国际航空运输协会 (IATA) 或国际民航组织 (ICAO) 机场代码。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">地区代码（美国）</td><td class="BodyD-Column1-Body1">美国电话区号；仅限数字。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA（美国）</td><td class="BodyD-Column1-Body2">由美国行政管理和预算局定义的美国核心基础统计区域 (CBSA)，包括大都市统计区域 (MSA)。可识别 CBSA/MSA 代码和名称。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">城市</td><td class="BodyD-Column1-Body1">全世界人口达到或超过 15,000 人的城市。名称使用英语（英国英语和美国英语）、法语、德语、西班牙语、巴西葡萄牙语、日语、朝鲜语和中文（简体中文和繁体中文）显示。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">国会选区（美国）</td><td class="BodyD-Column1-Body2">美国国会选区。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">国家/地区</td><td class="BodyD-Column1-Body1">全世界的国家、地区和领地。名称使用英语（英国或美国）、法语（加拿大和法国）、德语、西班牙语、巴西葡萄牙语、日语、朝鲜语、中文（简体中文繁体中文）、瑞典语和荷兰语显示。Tableau 还可识别 FIPS 10、ISO 3166-1 alpha 2 以及 ISO 3166-1 alpha 3。名称使用多种格式，包括长名称、短名称，以及各种缩写。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">郡县</td><td class="BodyD-Column1-Body2">所选国家/地区的二级行政区域。例如，美国的郡/县、法国的 départements、德国的 kriese 等。<br><br><b>注意：</b> 二级行政区域定义因国家/地区而异。在 Tableau 中，所有二级行政区域都使用“郡县”地理角色进行编码。有关详细信息，请参见 <a href="https://help.tableau.com/current/pro/desktop/zh-cn/maps_data.htm#Counties" class="xref">Tableau 支持用于构建地图视图的位置数据</a>部分。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS 欧洲</td><td class="BodyD-Column1-Body1">NUTS（地域统计单位命名法）1 – 3 级代码。支持代码和名称，包括同义词。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">纬度</td><td class="BodyD-Column1-Body2">以十进制度数为单位的纬度。只能用于数字字段。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">经度</td><td class="BodyD-Column1-Body1">以十进制度数为单位的经度。只能用于数字字段。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">州/省/市/自治区</td><td class="BodyD-Column1-Body2">全世界范围的州/省/市/自治区，以及其他一级行政区域。名称使用英语（英国英语和美国英语）、法语、德语、西班牙语、巴西葡萄牙语、日语、朝鲜语和中文（简体中文和繁体中文）显示。<b>注意：</b> 某些名称只能使用其本地形式。</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">邮政编码</td><td class="BodyA-Column1-Body1">所选国家/地区的邮政编码。例如，美国的五位邮政编码、澳大利亚的四位邮政编码、德国的五位邮政编码等。有关详细信息，请参见 <a href="https://help.tableau.com/current/pro/desktop/zh-cn/maps_data.htm#ZIP" target="_blank" class="xref">Tableau 支持用于构建地图视图的位置数据</a>部分。</td></tr></tbody></table>

## 另请参见：

[Tableau 支持用于构建地图视图的位置数据](https://help.tableau.com/current/pro/desktop/zh-cn/maps_data.htm)

[Tableau 无法识别和在地图上绘制的地理编码位置](https://help.tableau.com/current/pro/desktop/zh-cn/custom_geocoding.htm)

[混合地理数据](https://help.tableau.com/current/pro/desktop/zh-cn/maps_customgeocode_ex_datablend.htm)

[依据空间文件创建 Tableau 地图](https://help.tableau.com/current/pro/desktop/zh-cn/maps_shapefiles.htm)

[编辑未知或不明确的位置](https://help.tableau.com/current/pro/desktop/zh-cn/maps_editlocation.htm)