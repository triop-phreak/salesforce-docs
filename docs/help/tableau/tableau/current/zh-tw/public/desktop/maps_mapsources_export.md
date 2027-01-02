---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afce5544d690143260bee3d81d9b82d382d8dd8538a3243fadf4391208c5edca
title: 儲存地圖來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9395668db9ccfbb8304156f7a5cc088f3e866119c24b03c572e178ab514c439d
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 儲存地圖來源

將 Mapbox 地圖或 WMS 伺服器新增到工作簿後，您可以將其另存新檔為 Tableau 地圖源 (.tms)。

如果將 Mapbox 地圖或 WMS 伺服器另存新檔為 Tableau 地圖源，則可以與其他人共用您的地圖，以便他們可以將地圖快速匯入到他們自己的工作簿並使用它來建立新的地圖檢視。有關將 Tableau 地圖源匯入工作簿的詳情，請參閱[匯入地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_import.htm)。

1. 選取 \[地圖\] \> \[背景地圖\] \> \[地圖服務\] 。這將開啟 \[地圖服務\] 對話方塊。
2. 選取想要另存新檔為 Tableau 地圖源的地圖，然後按一下 \[匯出\] 。這將開啟 \[匯出連線\] 對話方塊。
3. 為檔鍵入名稱，選取位置，然後按一下 \[儲存\] 。

Tableau 地圖源包括您在工作簿中指定的任何預設地圖層設定。例如，地圖源將包括已指定為預設顯示的地圖層的任何自訂集。有關詳情，請參閱 \[設定地圖層\] 主題中的[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm#SetDefaultMapLayers)。

**附註：** 如果您變更地圖層選項的預設設定，則應再次匯出地圖以在 Tableau 地圖原始檔案中包含新設定。

## 另請參閱：

[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)