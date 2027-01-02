---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb736b6853d4d0e9cce6c4bffc618046e9fbeae9bf7ba19110e44ec719c77ecf
title: 使用 Mapbox 地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b682d2db2703bef63e7138eeaf1b3a5c3e1c9909564160c0f2e4ba0e5cca5527
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用 Mapbox 地圖

如果您可以存取 Mapbox 地圖，則可以將其新增至您的工作簿，或者使用它們在 Tableau Desktop 中建立地圖檢視。有關國家/地區特定的可用資料清單，請參閱[支援的地圖資料](https://www.tableau.com/zh-tw/mapdata)。

將使用 Mapbox 地圖的檢視發佈到 Tableau Server、Tableau Cloud 或 Tableau Public 時，您的受眾群體能夠查看您的資料和 Mapbox 地圖，而無需擁有 Mapbox 帳戶。

預設情況下，在 Tableau Desktop 2019.2 中啟動時，Mapbox 的街道、戶外和衛星地圖樣式將顯示在 Tableau 的「地圖層」窗格中。有關地圖樣式和地圖層的詳情，請參閱[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)。

## 將 Mapbox 地圖新增到工作簿

在 Tableau Desktop 中，您可以將 Mapbox 地圖新增到您的工作簿，並將其用作背景地圖。

將 Mapbox 地圖新增到工作簿後，該地圖將隨工作簿一起儲存，並可供您與之共用工作簿的任何人使用。您還可以將 Mapbox 地圖另存為可與其他人共用的 Tableau 地圖源 (.tms) 檔案，以便他們可快速連線到該地圖源，並在其自己的工作簿中使用。有關詳情，請參閱[儲存地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_export.htm)。若要新增 Mapbox 地圖：

1. 在 Tableau Desktop 中，選取「地圖」\>「背景地圖」\>「新增 Mapbox 地圖」。
2. 在「新增 Mapbox 地圖」對話方塊中新增：
    
    - 樣式名稱：請輸入 Mapbox 地圖的名稱。此名稱可以是您想要的任何名稱，並且將在您新增地圖後出現在「背景地圖」功能表中。
    - URL：請為要新增的 Mapbox 地圖輸入樣式 URL。
        
        此 URL 包含您的 Mapbox 地圖、存取權杖和使用者名的樣式 ID。它可能類似于以下項：
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![新增 Mapbox 地圖對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_mapsources_mapbox4.png)
    
    有關上面任何項目的詳情，請參閱 Mapbox API 說明的[存取權杖](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes)、[地圖](https://docs.mapbox.com/api/maps/)和[樣式](https://docs.mapbox.com/api/maps/styles/)部分。
3. 完成時，按一下「確定」結束「新增 Mapbox 地圖」對話方塊，然後按一下「關閉」返回到檢視。

## 使用 Mapbox 地圖建立地圖檢視

若要使用 Mapbox 地圖建立地圖檢視，請選取「地圖」\>「背景地圖」，然後選取要使用的 Mapbox 地圖。接下來，組建地圖檢視。有關詳情，請參閱[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)。

![地圖功能表展開，其中選取「背景地圖」和「您的 mapbox 地圖」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_mapsources_mapbox3.png)

在 Mapbox Studio 中建立自訂地圖時，請確保地圖使用墨卡托投影。Tableau 使用此投影來確保資料點與背景地圖正確對齊。要瞭解如何調整地圖投影，請參閱 Mapbox 文件網站上的

[調整地圖投影](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5)。

### 在檢視中增減地圖層

當您將 Mapbox Studio 地圖新增至 Tableau 時，也會新增所有地圖的圖層。Mapbox Studio 中的圖層群組和單一圖層會在 Tableau 的「地圖層」窗格中顯示為個別圖層，並保留在 Mapbox Studio 中設定的圖層設定。

如果 Mapbox Studio 中的圖層群組包含已關閉的子圖層，則當地圖新增至 Tableau 時，這些子圖層也會關閉，而圖層群組會在「地圖層」窗格中顯示為單一圖層。如果在 Tableau 中已關閉圖層群組，而後重新開啟，則所有圖層群組的子圖層都會開啟。

地圖層與 Tableau 中的資料層不同。在 Tableau 中，資料層是一些預先組建的圖塊，其中按各種層級（例如州和郡）包括人口統計學資訊。資料層和 Mapbox 在 Tableau 中是彼此獨立的。有關資料層工作原理詳情，請參閱[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)。

**附註：**從 Mapbox Studio 新增自訂地圖時，Tableau 會匯入每個圖層的資料，即使該圖層已關閉。如果您的地圖包含許多圖層和子圖層，可能會影響到地圖的效能。若要改善效能，請先在 Mapbox Studio 中新增或移除圖層和子圖層，再將您的地圖新增至 Tableau。

## 另請參閱：

[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_wms.htm)

[儲存地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_export.htm)

[匯入地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_import.htm)

[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)

[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)