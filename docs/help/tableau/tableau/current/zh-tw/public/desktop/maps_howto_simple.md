---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 479f7c43abbc6c6ed1d31aca9e2d221661c8428bd1f3f7b5e23befe6d66ab8bc
title: 組建簡單地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4022623839f7501e8d40222a8708d9d0cb65036efb6b6fef1e772ef6ef2a52e9
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建簡單地圖

您可以在 Tableau 中組建若干不同類型的地圖來進行地理分析。如果您不熟悉地圖，或者只是想利用 Tableau 提供的內建地圖功能，您可以建立類似於下例的簡單一點陣圖或填充（多邊形）地圖。

**必要條件：**要組建簡單地圖，資料來源必須包含位置資料（例如，位置名稱或者經緯度座標）。如果資料來源未包含位置資料，請參閱[地圖資料](https://help.tableau.com/current/public/desktop/zh-tw/maps_data.htm)部分，瞭解可連線到位置資料的方式。

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_simple6.png" alt="美國點地圖，其中按州劃分的銷售資料以標記尺寸編碼。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_simple5.png" alt="簡單的美國填充地圖。"></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

本主題使用一個範例說明如何建立簡單地圖。若要執行下面的範例，請開啟 Tableau Desktop，並連線到 Tableau 附帶的 **\[Sample - Superstore\]** 資料來源。

## 組建簡單一點陣圖

1. 巡覽到工作表。
2. 在**「資料」**窗格中，打開「Location」資料夾並連按兩下「State」。
    
    由於 \[State\] （市/縣）欄位是地理欄位，因此會自動建立一個地圖檢視。若要詳細瞭解地理欄位以及如何建立它們，請參閱[為欄位指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm#AssignRole)。
    
    ![簡單點地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple1.png)
3. 從 「資料」 窗格的「Orders」表中，將**「Sales」（銷售額）**拖到「標記」卡上的**「大小」**。
    
    地圖上的資料點將更新以按比例顯示銷售額。
    
    ![美國點地圖，其中按州劃分的銷售資料以標記尺寸編碼。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple2.png)
4. 選取**「地圖」**\>**「背景圖層」**。
5. 在「背景圖層」窗格中按一下「樣式」下拉式清單，並選取「一般」。
6. 在「背景地圖圖層」下，清除「國家/地區名稱」。背景地圖將隨著新的設定更新。  
    ![美國點圖，其中按州劃分的銷售資料以標記大小編碼，並顯示背景圖層窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple7.png)

## 組建簡單填充（多邊形）地圖

1. 巡覽到新工作表。
2. 在**「資料」**窗格中，打開「Location」資料夾並連按兩下**「State」**。
    
    將自動建立一個地圖檢視。
    
    ![簡單點地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple1.png)
3. 在「標記」卡上，按一下「標記類型」下拉式清單，然後選取**「地圖」**。
    
    ![標記類型下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple3.png)
    
    地圖檢視將更新為填充（多邊形）地圖。
    
    ![劃定州邊界的美國地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple4.png)
4. 從 「資料」 窗格的「Orders」表中，將**「Sales」（銷售額）**拖到「標記」卡上的**「色彩」**。
    
    地圖上的多邊形將更新，以使用色彩顯示銷售額。
    
    ![簡單的美國填充地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple5.png)

## 構建熱度圖（密度圖）

熱度圖，也稱密度地圖可協幫助您識別具有較多或較少資料點的位置。熱度圖在處理包含許多資料點的資料集時最有效，這些資料點在地圖上的標記之間存在大量重疊。

有關熱度圖的詳情，以及若要瞭解如何在 Tableau 中建立這些熱度圖，請參閱[在 Tableau 中建立顯示趨勢或密度的熱度圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_heatmap.htm)。

要跟隨此範例，請下載[heatmap\_taxi\_howto 範例工作簿。](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag)（按一下右上角的「下載」）並在 Tableau Desktop 中開啟。

1. 巡覽到新工作表。
2. 從「資料」窗格中，將「選取維度」和「選取經度」拖到畫布上。

將自動建立一個地圖檢視。  
![紐約市地圖，其中一個藍點代表計程車上車地點。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple10.png)

附註：由於 Tableau 是取資料經緯度的平均值，所以畫布上只有一個標記。新增度量後會更新此數值。

1. 將一個度量欄位拖到「標記」卡的「詳情」。
2. 在「標記」卡上，按一下「標記類型」下拉式清單，然後選取「密度」。  
    ![標記類型下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple3.png)

地圖上的標記會更新，以顯示每個位置的出租車攬客集中度。這些

較深的顏色表示攬客次數較多的位置，較淺的顏色表示攬客次數較少的位置。  
![紐約市計程車上客密度圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_simple9.png)

## 另請參閱：

[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)

[在 Tableau 中組建地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_build2.htm)

[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)