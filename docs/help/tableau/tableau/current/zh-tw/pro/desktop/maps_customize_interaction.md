---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa8cc919794c0d590cd0dd5bec34b42886b7406ef3ac236e19e51464628e3d19
title: 自訂使用者與地圖的對話模式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5a12b9c7f90848fbcf1449f7fe7ca76fb893394ce1737d20f4bfc00b948337d
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 自訂使用者與地圖的對話模式

建立地圖檢視時，您可以使用一些不同的方式來瀏覽檢視並與其交互。您可以放大和縮小檢視、進行平移、選取標記，甚至可以透過地圖搜尋來搜尋全球各地。

但是，有時您希望限制受眾群體與您的地圖的某些對話模式。

您可以使用 \[地圖選項\] 對話方塊，透過以下方式來自訂受眾與檢視的對話模式。

## 顯示地圖示度

您可以在地圖上顯示比例，以便您的受眾可以瞭解資料點之間的距離。此比例顯示在檢視的右下角，並在您放大和縮小地圖時進行更新。

**附註：**地圖比例將不會顯示在非 Web 墨卡托投影上，例如使用 Plate Carrée 的 WMS。

若要在地圖上顯示地圖比例，請執行以下操作：

1. 選取 \[地圖\] \> \[地圖選項\]。
2. 在檢視中出現的 \[地圖選項\] 對話方塊中，選取 \[顯示地圖比例\] 。
3. 在 \[單位\] 下，按一下下拉式功能表並選取所需的單位。

- 如果希望比例以米和千米為單位顯示測量值，請選取 \[公制\] 。
- 如果希望比例以英尺和英里為單位顯示測量值，請選取 \[美制\] 。
- 如果希望度量單位由工作簿地區設定確定，請選取 \[自動\]。
    
    **附註：**此設定還確定徑向工具測量距離所使用的單位。有關詳情，請參閱<在地圖檢視中測量資料點與位置之間的距離>主題中的[變更度量單位](https://help.tableau.com/current/pro/desktop/zh-tw/maps_measure_distance.htm#units)部分。

## 隱藏地圖搜尋

您可以隱藏地圖搜尋圖示，使受眾無法在地圖檢視中搜尋位置。

隱藏地圖搜尋圖示：

1. 選取 \[地圖\] \> \[地圖選項\]。
2. 在檢視中出現的 \[地圖選項\] 對話方塊中，清除 \[顯示地圖搜尋\] 。

**附註：** 隱藏地圖搜尋圖示時，也會為發佈在 Web 上的檢視隱藏尋找按鈕。有關「尋找」按鈕的詳情，請參閱[瀏覽地圖中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_explore.htm)。

## 隱藏檢視工具列

您可以在地圖檢視中隱藏檢視工具列，使受眾無法將地圖鎖定到適當的位置，或將地圖自動縮放到您的所有資料。

隱藏檢視工具列：

1. 選取 \[地圖\] \> \[地圖選項\]。
2. 在檢視中出現的 \[地圖選項\] 對話方塊中，清除 \[顯示檢視工具列\] 。

**附註：** 隱藏檢視工具列時，您仍然可以使用鍵盤快速鍵來縮放檢視、進行平移以及選取標記。有關詳情，請參閱 [用於選取和巡覽標記的快速鍵](https://help.tableau.com/current/pro/desktop/zh-tw/shortcut.htm#Shortcuts_marks)。

## 關閉平移和縮放

您可以在地圖檢視以及背景影像中關閉平移和縮放，以使受眾無法平移或縮放檢視。

關閉平移和縮放：

1. 選取 \[地圖\] \> \[地圖選項\]。
2. 在檢視中出現的 \[地圖選項\] 對話方塊中，清除 \[允許平移和縮放\] 。

當您關閉平移和縮放時，將會從檢視工具列中移除平移工具和所有縮放控制項，並且矩形工具將成為預設工具。用於放大和縮小檢視或者平移的鍵盤快速鍵不再起作用。如果地圖搜尋圖示未隱藏，則仍然可以用地圖搜尋方塊搜尋位置來巡覽檢視。

## 另請參閱：

[在地圖中搜尋位置](https://help.tableau.com/current/pro/desktop/zh-tw/maps_mapsearch.htm)

[縮放和平移檢視，以及選取標記](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_pan_zoom.htm)