---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e5cb5a3ef2693f68afecfab9b3b8fbd28dac3b92a50f2c8df4ff38a37be482a
title: 地图存储
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f22f7f37349bf712e3a7e5fb59c46d363078f9562cdbd3cba876bcd41871478b
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 地图存储

在使用联机地图提供程序创建地图视图时，Tableau 将构成地图的图像存储在缓存中。这样，在继续进行分析时，您就不必等待检索地图。此外，通过存储地图，您还可以在脱机时执行一定量的工作。有关详细信息，请参见[选择背景地图](https://help.tableau.com/current/pro/desktop/zh-cn/maps_mapsources.htm)。

地图的缓存将随 Internet 临时文件一起存储，只需删除浏览器中的临时文件即可随时清除。

存储的地图图像和图例在大约三十天内保持有效。之后，Tableau 将不使用存储的图像，而是要求您重新连接并获取更新的地图。这可防止地图图像过时。