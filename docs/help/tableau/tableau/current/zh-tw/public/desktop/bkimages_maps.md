---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7883ce7f552ac2639504a02e23bc62b7c9e693a387e4417bba3902799707a2fc
title: 新增 Google 地圖和 OpenStreetMap 影像作為 Tableau 中的背景影像
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 134af3658c9c849090b17e310be47631aca486e60b75ab70fb860c44a08b46e3
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 新增 Google 地圖和 OpenStreetMap 影像作為 Tableau 中的背景影像

您可以新增 Google 地圖或 OpenStreetMap 影像作為 Tableau 中的靜態背景影像，然後在這些影像上繪製資料點。若要在 Google 地圖或 OpenStreetMap 背景影像上繪製資料點，您需要資料的緯度和經度座標。

本主題介紹如何獲取 Google 地圖和 OpenStreetMap 的經緯度座標，以及如何在 Tableau 中的背景影像上繪製這些座標。

## 步驟 1：尋找地圖座標

按照以下步驟進行操作，尋找 Google 地圖或 OpenStreetMaps 的地圖座標。

### 選項 1：將資料點對應到 Google Maps

1. 轉到 [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php)，並尋找您要繪製資料點的地理區域。
2. 找到所需的區域後，將游標暫留在該區域的最東側，並記下座標（顯示在地圖的右下角）。為該區域的最西側執行相同的操作。
3. 將游標暫留在該區域的最北側部分，並記下緯度座標。為該區域的最南側部分執行相同的操作。
    
    現在應該有兩個緯度座標（一個頂端座標和一個底部座標）和兩個經度座標（一個東部座標和一個西部座標）。
    
    ![四個方塊顯示地圖座標。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bkimages_maps1.png)
    
    您可以使用這些座標在 Tableau 中定義背景影像的比例，並確保您可以使用經緯度座標在影像上繪製資料點。
4. 抓取地圖的螢幕截圖並將其儲存到電腦。
5. 執行 [步驟 2：新增地圖影像作為背景影像](#Step2)中的步驟新增影像作為 Tableau 中的背景影像。

### 選項 2：將資料點對應到 OpenStreetMap 中的地圖

1. 轉到 [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) 並放大您想要繪製資料點的地理區域。
2. 在頂端功能表列上，按一下 **\[匯出\]** 。
    
    \[匯出\] 窗格將提供檢視中區域的經緯度座標。您可以編輯這些座標來選取其他區域。
3. 記下方塊中顯示的座標。
4. 按一下頁面右側的分享圖示，然後按一下 **\[下載\]** 按鈕。
5. 按照下面的[步驟 2：新增地圖影像作為背景影像](#Step2)中的步驟新增影像作為 Tableau 中的背景影像。

## 步驟 2：新增地圖影像作為背景影像

1. 開啟 Tableau Desktop 並連線到要在地圖影像上繪製的資料。
2. 選取 \[地圖\] \> \[背景影像\] ，並選取要用於在背景影像上繪製資料的資料來源。
3. 在 \[背景影像\] 對話方塊中，按一下 \[新增影像\]。
4. 在 \[新增背景影像\] 對話方塊中，按一下 \[瀏覽\] ，然後巡覽到您之前在 \[步驟 1：尋找地圖座標\] 中建立的地圖影像的位置。
5. 在 \[新增背景影像\] 對話方塊中，執行以下操作：
    
    - 對於 **\[X 欄位\]** 下拉清單，選取 \[經度(產生)\] 。
    - 在 **\[左\]** 方塊中，鍵入地圖影像中最東邊的經度。
    - 在 **\[右\]** 方塊中，鍵入地圖影像中最西邊的經度。
    - 對於 \[Y 欄位\] 下拉清單，選取 \[緯度(產生)\] 。
    - 在 \[下\] 方塊中，鍵入地圖影像中最南邊的緯度。
    - 在 \[上\] 方塊中，鍵入地圖影像中最北邊的緯度。
6. 完成後，在 \[新增背景影像\] 和 \[背景影像\] 對話方塊中都按一下 \[確定\] 。
7. 選取 \[地圖\] \> \[背景地圖\] \> \[無\] 。
    
    只有在沒有背景地圖時才會顯示背景影像。
8. 從 \[度量\] 窗格中，將 **\[緯度(產生)\]** 拖到 \[列\] 架，並將 **\[經度(產生)\]** 拖到 \[欄\] 架。
    
    背景影像應會出現在檢視中。如果未出現，或者按錯誤比例顯示，請完成下面的步驟來修復軸。
9. 在檢視中，按兩下 Y 軸。
10. 在 \[編輯軸\] 對話方塊中的 \[範圍\] 下，選取 **\[固定\]** 。
11. 在 **\[固定開始\]** 文字方塊中，輸入地圖影像中的最底部經度。
12. 在 **\[固定結束\]** 文字方塊中，輸入地圖影像中的最頂端經度。
13. 按一下 \[**OK**\] （確定）。
14. 為另一個軸重複步驟 9 - 13。

若要瞭解如何在背景影像上繪製資料，請參閱[尋找背景影像座標](https://help.tableau.com/current/public/desktop/zh-tw/bkimages_coordinates.htm)中的步驟 1、2 和 4。

## 另請參閱：

[在您的檢視中使用背景影像](https://help.tableau.com/current/public/desktop/zh-tw/bkimages.htm)

[尋找背景影像座標](https://help.tableau.com/current/public/desktop/zh-tw/bkimages_coordinates.htm)

[使用 Mapbox 地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_mapbox.htm)

[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_wms.htm)

[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)