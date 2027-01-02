---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28c953aba8e22854d6c2fdba293e15d3a6f7406878d983a35aaf696a0e9ee89e
title: 在地圖中測量資料點與位置之間的距離
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_measure_distance.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_measure_distance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02a7db5fea84d5f144a07fc8599b0f23682032dcae3dd3b2fcb60995902c7c67
description: Use the Radial tool to measure approximate distances between points on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在地圖中測量資料點與位置之間的距離

在地圖檢視中瀏覽資料時，您可能會對資料與其周圍的地理、位置或地標之間的關係有疑問。若要回答這些類型的問題，您可以使用徑向工具來測量地圖檢視中的大致距離。

下面的檢視顯示了 1994 年 1 月至 2014 年 2 月世界各地發生的震級不低於 6.0 的地震次數。

![美國的點狀地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_measure_distance1.png)

在全球範圍內，此檢視非常強大，但您或者您的受眾群體可能想要放大並更仔細地瀏覽特定地區。例如，您可能想要檢視過去 10 年內印尼發生的地震次數，特別是在其首都雅加達周邊 100 英里範圍內發生的地震次數。

為此，您可以使用徑向工具尋找距離首都大約 100 英里內的所有地震。

按照下面的步驟進行操作以瞭解如何使用徑向工具測量距離。

## 步驟 1：放大到某個區域或位置

使用徑向工具在地圖中測量距離的第一步是放大到地圖檢視中的某個區域或位置。有關如何放大和縮小檢視的詳情，請參閱[縮放和平移檢視，以及選取標記](https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_pan_zoom.htm)。

您也可以使用地圖搜尋來快速巡覽到地圖上的某個位置。有關如何使用地圖搜尋的詳情，請參閱[在地圖中搜尋位置](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsearch.htm)。

**附註：**您可能需要在地圖上放大多次，然後才能使用徑向工具測量距離。如果縮放的距離超出地圖範圍，則不會顯示測量的距離。有關詳情，請參閱[測量準確性](#MeasurementAccuracy)部分。

![美國的點狀地圖，經過地圖搜尋後，放大了東京。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_measure_distance2.png)

## 步驟 2：選取徑向工具

縮放到檢視中的特定區域或位置之後，請選取檢視工具列上的徑向工具 ，然後按一下並橫跨檢視拖動。測量的距離出現在您橫跨檢視拖動時所出現的圓的右側。

有關如何使用徑向工具的詳情，請參閱[選取標記](https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_pan_zoom.htm#Select)。

**附註：** 如果看不到測量的距離，則必須進一步放大到檢視中的某個位置或區域。

![以 20 英里為半徑圍繞中心的東京地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_measure_distance3.png)

**附註：** 如果檢視工具列已隱藏，請按鍵盤上的 **S** 以使用徑向工具。

在拖動時，徑向工具將選中在圓的半徑範圍內的標記。在本範例中，半徑為 100 英里，以雅加達為中心。這意味著，按照此資料來看，所有選定的地震 (25) 都是在過去 10 年中距離雅加達大約 100 英里內發生的。

![日本東京地圖，其中包含三個景點。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_measure_distance4.png)

## 測量準確性

預設情況下，徑向工具測量會有一個小誤差，因為當您遠離赤道時，地圖投影中的距離會增大和拉長。這意味著徑向工具只能測量大致距離。

離赤道越近以及在檢視中縮放得越大，徑向工具測量的距離就越準確。

**附註：** 按照設計，當您的縮放遠遠超出檢視範圍時，徑向工具將不會顯示測量的距離，原因是測量可能不準確。

## 變更度量單位

預設情況下，工作簿地區設定確定徑向工具使用哪些單位來測量距離。如果工作簿地區設定設定為使用英制的國家/地區，則徑向工具將以英尺和英里為單位測量距離。如果工作簿地區設定設定為使用公制的國家/地區，則徑向工具將以米和公里為單位測量距離。

您可以變更徑向工具用於為工作簿中的任何地圖檢視測量距離的單位。

為此，請選取 \[地圖\] \> \[地圖選項\] 。接著，在 \[單位\] 下，按一下下拉式功能表並從其中進行選取：

- 如果以米和千米為單位測量距離，請選取 \[公制\] 。
- 如果要以英尺和英里為單位測量距離，請選取 \[美國\]
- 如果希望度量單位由工作簿地區設定確定，請選取 \[自動\]。

您選取的單位將隨工作簿一起儲存，並且，如果您選取將地圖檢視發佈到 Tableau Server、Tableau Cloud 或 Tableau Public，這些單位將會保留。

## 另請參閱：

[顯示地圖示度](https://help.tableau.com/current/public/desktop/zh-tw/maps_customize_interaction.htm#scale)