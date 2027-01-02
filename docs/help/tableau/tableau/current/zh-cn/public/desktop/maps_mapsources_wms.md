---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00b1cdfdfc5c9b7e67dbc51910931b4ed860754b4e2479428d6662fc903e9851
title: 使用 Web 地图服务 (WMS) 服务器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aefe9e7e4e000114a0cc1478a06aee6be29ddb19b9b044282a54fec0fdbb647e
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 使用 Web 地图服务 (WMS) 服务器

在 Tableau Desktop 中，可使用 Web 地图服务 (WMS) 协议连接到地图服务器。WMS 是一种标准协议，用于请求和接收地理参考图像。

您可以连接到支持 WMS 1.0.0、1.1.0 或 1.1.1 标准的任何 WMS 服务器。

## 连接到 WMS 服务器

1. 在 Tableau Desktop 中，选择“地图”\>“背景地图”\>“WMS 服务器”。
2. 在“添加 WMS 服务器”对话框中，键入要在 Tableau 中连接到的服务器的 URL，然后单击“确定”。

![“添加 WMS 服务器”对话框，其中有一个用于输入服务器 URL 的空白字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/map_mapsources_wms1.png)

可以根据需要将任意多个地图服务器添加到工作簿。您添加的每个 WMS 服务器将显示为**“背景地图”**菜单中的背景地图。

### 将 WMS 服务器另存为 Tableau 地图源

将 WMS 服务器添加到工作簿后，该服务器将随工作簿一起保存，并可供您与之共享工作簿的任何人使用。您还可以将 WMS 服务器另存为可与其他人共享的 Tableau 地图源 (.tms) 文件，以便他们可快速连接到该地图源，并在其自己的工作簿中使用。

有关如何将地图另存为 Tableau 地图源的详细信息，请参见[保存地图源](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources_export.htm)。

## 使用 WMS 背景地图

连接到 WMS 服务器之后，您可以使用 Tableau 创建的 WMS 背景地图来创建地图视图。

**使用 WMS 服务器创建地图视图：**

1. 在 Tableau Desktop 中，选择“地图”\>“背景地图”，然后选择要在视图中使用的 WMS 背景地图。
    
    ![展开的地图菜单，其中选择了背景地图和 GeoServer Web 地图服务。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/map_mapsources_wms4.png)
2. 向视图中添加地理字段。
    
    有关详细信息，请参见[Tableau 中的地图概念](https://help.tableau.com/current/public/desktop/zh-cn/maps_build.htm)。
    
    ![添加到美国地图视图中的两个地理字段（国家和州）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/map_mapsources_wms5.png)
3. 选择“地图”\>“地图层”，然后选择要在视图中显示的地图层。
    
    有关详细信息，请参见[自定义地图的外观](https://help.tableau.com/current/public/desktop/zh-cn/maps_options.htm)。
    
    ![可应用于视图的地图层列表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/map_mapsources_wms6.png)

## 性能注意事项

WMS 服务器的内容、速度和性能依赖于网络和 WMS 提供商。如果您的 Internet 连接中断，或者您在限制性防火墙后面工作，则可以在构建地图视图时使用随 Tableau Desktop 一起安装的脱机背景地图来避免性能问题。您可以随时切换回 WMS 服务器。

**注意：** 使用脱机背景地图，您可能最多只能访问四个缩放级别。有关详细信息，请参见[选择背景地图](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources.htm)。

## 支持的空间参照系

Tableau 自动支持下面列出的空间参照系 (SRS)/欧洲石油调查组织 (EPSG) 代码。WMS 服务器至少必须支持以下其中一个空间参考系才能与 Tableau 地图功能兼容。

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Tableau 中支持的 SRS/EPSG 代码：</b></p></td></tr><tr><td><p>3857 - WGS 84/伪墨卡托投影 [默认]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - 基于 GRS 80 椭圆体的未知数据</p><p>4023 - MOLDREF99</p><p>4030 - 基于 WGS 84 椭圆体的未知数据</p><p>4031 - 基于 GEM 10C 椭圆体的未知数据</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - 澳大利亚南极</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Web 墨卡托投影（辅助球面）</p></td></tr></tbody></table>

## 另请参见：

[使用 Mapbox 地图](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources_mapbox.htm)

[保存地图源](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources_export.htm)

[导入地图源](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources_import.htm)

[选择背景地图](https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources.htm)

[自定义地图的外观](https://help.tableau.com/current/public/desktop/zh-cn/maps_options.htm)