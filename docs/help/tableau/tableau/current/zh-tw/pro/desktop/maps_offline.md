---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 294368e1240f80ff0c81f1901dfe1029142f7abae3da167ff1302aa7861cffdf
title: 地圖存儲
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 316b1a9dd4fdce3c5c3f3ebefd5a0baafaedbdc5b06a6c3af4cdd7bc5d0327e7
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 地圖存儲

在使用連線地圖提供程式建立地圖檢視時，Tableau 將構成地圖的影像存儲在快取中。這樣，在繼續進行分析時，您就不必等待檢索地圖。此外，透過存儲地圖，您還可以在離線時執行一定量的工作。有關詳情，請參閱[選取背景地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_mapsources.htm)。

地圖的快取將隨 Internet 暫存檔案一起存儲，只需刪除瀏覽器中的暫存檔案即可隨時清除。

存儲的地圖影像和圖例在大約三十天內保持有效。之後，Tableau 將不使用存儲的影像，而是要求您重新連線並獲取更新的地圖。這可防止地圖影像過時。