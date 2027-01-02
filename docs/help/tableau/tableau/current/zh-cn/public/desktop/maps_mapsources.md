---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c93e4942009721811300b4dcddd35f4a890e8d755c3061fa05eb35fd5481e8d8
title: 选择背景地图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41aea2b059162e05a5c51e62127cfcd23ce2ab202360965a90826131a8feba72
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 选择背景地图

Tableau 安装了一组背景地图，您可以访问这些地图以创建地图视图。

默认情况下，Tableau 地图会与 Mapbox 地图提供的浅色背景层一起显示。

下表描述了随 Tableau 一起安装的八个背景地图。

| 背景地图 | 描述 |
| --- | --- |
| 浅色 | 精细的地图，在提供地理背景的同时突出了标记。所有没有数据的区域都显示为白色或浅灰色。 |
| 普通 | 类似于“浅色”的通用地图。没有数据的陆地区域显示为白色或浅灰色，水体显示为浅蓝色。 |
| 深色 | 精细的地图，在提供地理背景的同时突出了标记。与“浅色”地图相反；没有数据的区域显示为黑色或深灰色。 |
| 街道 | 包含主要道路和交通网络的通用地图。 |
| 户外 | 包含地形和自然特征（包括水体和公园）的通用地图。 |
| 卫星 | 带有全球卫星图像的风格化地图。 |
| 脱机 | 无需连接互联网即可使用的地图。此背景地图会将构成地图的图像存储在您的计算机上的缓存中，以改进性能和脱机访问。有关详细信息，请参见脱机地图部分。 |
| 无 | 在除地图之外的可视化项类型上显示纬度和经度之间的数据的可视化项。 |

## 更改背景地图：

在 Tableau 中，选择“地图”\> “背景地图”，然后选择要使用的背景地图。

## 更改 Tableau Desktop 中的默认背景地图（已弃用功能）

> [!WARNING]
> 
> **注意：**更改默认背景地图是一项旧版功能，仅适用于 Tableau Desktop 上的 WMS 地图。我们不建议使用此功能。

您可以选择将默认背景地图设置为 Web 地图服务 (WMS) 或脱机地图。若要了解有关使用 WMS 地图的详细信息，请参见[使用 Web 地图服务 (WMS) 服务器](https://help.tableau.com/current/pro/desktop/zh-cn/maps_mapsources_wms.htm)。

指定默认背景地图：

1. 在 Tableau Desktop 中，选择“地图”\>“背景地图”\>“添加 Mapbox 地图”…或“脱机”。
2. 选择“地图”>“背景地图”>“设置为默认值”以将所选背景地图设置为默认值。

背景地图将自动另存为 Tableau 地图源 (.tmsd) 文件，并放在“我的 Tableau 存储库”的 Mapsources

文件夹中。它现在是所有新工作表的默认背景地图。

## 使用脱机背景地图

您可以使用 Tableau Desktop 附带的脱机背景地图在地图视图中脱机创建和检查数据。

**使用脱机背景地图：**

- 在 Tableau 中，选择“地图”\>“背景地图”\>“脱机”

**注意**：脱机背景地图使用存储在计算机上的地图图像。可在以下位置找到这些图像：

- 在 Windows 上：`C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- 在 Mac 上：`//Applications/<Tableau Version>.app/Contents/install/local/maps`

但是，有若干动作都需要 Tableau 检索可能未存储的地图图像。如果新地图图像未存储在计算机上，则在重新连接到 Tableau 附带的联机地图之前将无法加载地图。

如果希望执行以下一项或多项操作，您可能需要重新连接到联机地图：

- 启用或禁用层 — 如果您决定启用未存储在缓存中的层，则 Tableau 需要进行连接以检索必要的信息。
- 放大或缩小 - 放大或缩小地图需要不同的地图图像。如果缓存中不存在指定缩放级别上的图像，则 Tableau 需要检索更新的地图。
- 平移 — 平移有时需要新的地图图像。如果您脱机工作并且未将所需地图图像和图例存储在缓存中，则不会加载新图像和图例。

**重新连接到 Tableau 地图：**

- 在 Tableau Desktop 上，选择“地图”\>“背景地图”\>“Tableau”

注意：如果将地图设置为“脱机”，然后发布工作簿，则已发布的工作簿仍将使用脱机存储的地图，以及前面提到的脱机地图的所有功能和限制。