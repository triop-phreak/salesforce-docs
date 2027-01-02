---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e45428c04edc85e8c8103616cff2a67d3d1ef5c31957489668dab1e7702fc314
title: 导入地图源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/maps_mapsources_import.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/maps_mapsources_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a227ef25a3a77e82136698b29263e18582a7ad929ba3763ccc4a245b809bfdb
description: Import a Tableau map source (.tms) into a workbook to create custom map views.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 导入地图源

您可以将某人与您共享的 Tableau 地图源 (.tms) 导入工作簿，然后使用该地图源来创建自定义地图视图。

1. 选择“地图”\>“背景地图”\>“管理地图...”
    
    将出现“管理地图”对话框。
2. 单击“导入”。
    
    “导入连接”对话框将打开。
3. 导航到想要导入的已保存 Tableau 地图源文件 (.tms)，选择该文件，然后单击“打开”。这将关闭“导入连接”对话框中，并将 Tableau 地图源添加到“地图服务”对话框中的地图列表。
    
    如果要编辑新添加的 Tableau 地图源，请从列表中选择该地图源，然后单击“编辑”。否则，请单击“关闭”返回到视图。

可以根据需要将任意多个 Tableau 地图源导入到工作簿中。您添加的每个 Tableau 地图源将显示为**“背景地图”**菜单中的背景地图，并且，在导入另一个 Tableau 地图源、连接到 WMS 服务器或 Mapbox 地图或者您选择使用其他背景地图之前，会自动选择该地图源作为默认背景地图。

**注意：** 当您创建新地图视图时，在**“背景地图”**菜单中选择的背景地图用于为该视图创建地图。

## 另请参见：

[保存地图源](https://help.tableau.com/current/pro/desktop/zh-cn/maps_mapsources_export.htm)

[选择背景地图](https://help.tableau.com/current/pro/desktop/zh-cn/maps_mapsources.htm)