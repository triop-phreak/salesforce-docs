---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0678670f799d8bf777045557b80e3d8112382bf0c4be3bf11442344f8bed724
title: 地圖存儲
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb5ed0cbe1359b420fd36a046669b118a74cecf1a2519d4bc55722ae16cf9c15
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 地圖存儲

在使用連線地圖提供程式建立地圖檢視時，Tableau 將構成地圖的影像存儲在快取中。這樣，在繼續進行分析時，您就不必等待檢索地圖。此外，透過存儲地圖，您還可以在離線時執行一定量的工作。有關詳情，請參閱[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)。

地圖的快取將隨 Internet 暫存檔案一起存儲，只需刪除瀏覽器中的暫存檔案即可隨時清除。

存儲的地圖影像和圖例在大約三十天內保持有效。之後，Tableau 將不使用存儲的影像，而是要求您重新連線並獲取更新的地圖。這可防止地圖影像過時。