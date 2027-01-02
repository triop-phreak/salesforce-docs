---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9db0114c0276e42b876026a1e074baef18f7f8c8c65964373af136c5064c28c5
title: 保存地图源
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-cn/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 385e512207933c37ebd1e1acbae02ddc9fd133f61549fde4dd882c56a357c295
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 保存地图源

将 Mapbox 地图或 WMS 服务器添加到工作簿后，您可以将其另存为 Tableau 地图源 (.tms)。

如果将 Mapbox 地图或 WMS 服务器另存为 Tableau 地图源，则可以与其他人共享您的地图，以便他们可以将地图快速导入到他们自己的工作簿并使用它来创建新的地图视图。有关将 Tableau 地图源导入工作簿的详细信息，请参见[导入地图源](https://help.tableau.com/v0.0/public/desktop/zh-cn/maps_mapsources_import.htm)。

1. 选择“地图”\>“背景地图”\>“地图服务”。这将打开“地图服务”对话框。
2. 选择想要另存为 Tableau 地图源的地图，然后单击“导出”。这将打开“导出连接”对话框。
3. 为文件键入名称，选择位置，然后单击“保存”。

Tableau 地图源包括您在工作簿中指定的任何默认地图层设置。例如，地图源将包括已指定为默认显示的地图层的任何自定义集。有关详细信息，请参见“设置地图层”主题中的[自定义地图的外观](https://help.tableau.com/v0.0/public/desktop/zh-cn/maps_options.htm#SetDefaultMapLayers)。

**注意：** 如果您更改地图层选项的默认设置，则应再次导出地图以在 Tableau 地图源文件中包含新设置。

## 另请参见：

[选择背景地图](https://help.tableau.com/v0.0/public/desktop/zh-cn/maps_mapsources.htm)