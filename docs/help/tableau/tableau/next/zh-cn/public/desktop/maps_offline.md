---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 962dbbbb848cd6970bd4a15b75dc23aecf46db658256a5017b91ef0416564bb6
title: 地图存储
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-cn/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e75bb5fe37b443068f9513834a49a823e4bd76024284a685eec7164158cb8a1d
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 地图存储

在使用联机地图提供程序创建地图视图时，Tableau 将构成地图的图像存储在缓存中。这样，在继续进行分析时，您就不必等待检索地图。此外，通过存储地图，您还可以在脱机时执行一定量的工作。有关详细信息，请参见[选择背景地图](https://help.tableau.com/v0.0/public/desktop/zh-cn/maps_mapsources.htm)。

地图的缓存将随 Internet 临时文件一起存储，只需删除浏览器中的临时文件即可随时清除。

存储的地图图像和图例在大约三十天内保持有效。之后，Tableau 将不使用存储的图像，而是要求您重新连接并获取更新的地图。这可防止地图图像过时。