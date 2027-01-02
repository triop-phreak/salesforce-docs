---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7b5aaffe9c2c71835da92ba09b97e7b0357d6a81ebcc44c5d7a814dcb22b93a
title: 在 Tableau 中建立顯示定量值的地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecdf90a30cd2b7a0d7dfef078ba7f7c5a318f173a80f64bdae3e676c429da1dc
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau 中建立顯示定量值的地圖

可以在 Tableau Desktop 中建立顯示定量值的地圖。這些類型的地圖稱為比例符號地圖。

比例符號地圖非常適合顯示各個位置的定量值。它們可以對每個位置顯示一個或兩個定量值（一個值用大小進行編碼，如果需要，另一個值用色彩進行編碼）。例如，您可以標繪 1981 年至 2014 年世界各地記錄的地震，並按震級來確定它們的大小。您還可以按震級對資料點著色以獲得更多的視覺詳細資料。

![顯示地震震央和板塊邊界的地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_symbol6.png)

本主題說明如何使用範例建立比例符號地圖。請按照範例瞭解如何設定資料來源並組建比例符號地圖檢視。

## 您的資料來源

若要建立比例符號地圖，您的資料來源應包括以下類型的資訊：

- 定量值
- 緯度和經度座標或位置名稱（如果已被 Tableau 識別）

還建議您的資料包含變化很大的值，否則您的符號將在檢視中顯示為大致相同的大小。

下表是 Earthquake（地震）資料來源的一個片段，它包含在 Tableau Public 上的 [\[在 Tableau 中建立比例符號地圖\] 範例工作簿](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map)中。它包含地震震級和震級十次冪的列，以及緯度和經度值的列。它還包含日期和地震 ID 的列，以便更加清晰和更有組織性。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>地震日期時間</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>震級</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>震級^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1973/1/1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17,488,747.04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35.570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1973/1/2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25,329,516.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9.854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1973/1/3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,492,506.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1.548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126.305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1973/1/4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3,405,062.89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29.272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1973/1/5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,259,913.22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80.018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1973/1/6</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4.90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7,979,226.63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22.354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69.310</td></tr></tbody></table>

## 基本地圖組件：

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>欄架</b>：</td><td><i>經度</i>（連續度量，指派的經度地理角色）</td></tr><tr><td><b>資料列架</b>：</td><td><i>緯度</i>（連續度量，指派的緯度地理角色）</td></tr><tr><td><b>詳細資料</b>：</td><td>一個或多個維度欄位</td></tr><tr><td><b>大小</b>：</td><td>度量欄位（已彙總）</td></tr><tr><td><b>標記類型</b>：</td><td><i>自動</i></td></tr></tbody></table>

## 組建地圖檢視

若要按照此範例執行操作，請從 Tableau Public 中下載 [\[在 Tableau 中建立比例符號地圖\] 範例工作簿](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map)，然後在 Tableau Desktop 中將其開啟。

1. 開啟新工作表。
2. 在 \[資料\] 窗格中，按兩下 **\[緯度\]** 和 **\[經度\]** 。
    
    緯度會新增到 \[列\] 架中， \[經度\] 會新增到 \[欄\] 架中。系統會建立一個具有一個資料點的地圖檢視。
3. 從 \[資料\] 窗格中，將 **ID** 拖到標記卡上的詳細資訊。如果出現警告對話方塊，請按一下 \[新增所有成員\] 。
    
    較低詳細層級會新增到檢視中。
    
    ![顯示地震位置的全球地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_symbol1.png)
4. 從 \[資料\] 窗格中，將 **Magnitude^10（震級^10）** 拖到標記卡上的大小。
    
    注意， \[Magnitude^10\] （震級^10）欄位用於對大小而不是 \[Magnitude\] （震級）欄位進行編碼。這是因為 \[Magnitude^10\] （震級^10）包含更寬的值範圍，因此可以直觀地看到值之間的差異。
    
    ![美國的點狀地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_symbol4.png)
    
    您現在有了一個比例符號地圖。較大的資料點表示震級較大的地震，較小的資料點表示震級較小的地震。
    
    在大多數情況下，至此為止即可顯示單個位置的定量值。然而，在這種情況下，由於檢視中有很多資料點，因此需要有更直觀詳情來幫助您區分地震震級，並幫助您發現任何趨勢。
5. 從 \[資料\] 窗格中，將**\[Magnitude\] （震級）**拖到標記卡上的色彩。
6. 在 \[標記\] 卡上，按一下 \[色彩\] \> \[編輯色彩\] 。
7. 在 \[編輯色彩\] 對話方塊中，執行以下操作：

- 按一下色彩下拉清單，並從清單中選取 \[橙色-藍色發散\] 調色盤。
- 選取 \[漸變色彩\] ，然後輸入 8。
    
    這將建立八種色彩：四種橙色陰影，以及四種藍色陰影。
- 選取 \[已解決\] 。
    
    這將反轉調色盤，使橙色表示比藍色更高的震級。
- 按一下 \[進階\] ，選取 \[中心\] ，然後輸入 **7**。
    
    這將轉換調色盤，並確保任何震級超過 7.0 的地震將顯示為橙色，而任何震級低於 7.0 的地震將顯示為藍色。
- 按一下 \[OK\] （確定）。

9. 在 \[標記\] 卡上，再次按一下 \[色彩\] ，然後執行以下操作：

- 對於 **\[不透明度\]** ，輸入 **70%**。
- 在 \[效果\] 下，按一下 **\[邊框\]** 下拉式功能表，並選取深藍色邊框色彩。

地圖檢視將更新為新色彩。深橙色資料點表示震級較高的地震，而深藍色資料點表示震級較低的地震。標記的不透明度為 70%，因此您可以看到資料點的重疊之處。

![世界地圖，其中包含以大小和色彩進行編碼的標記，以顯示地震震級。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_symbol2.png)

13. 在 \[標記\] 卡上，以右鍵按一下 **\[ID\]** 欄位，並選取 \[排序\] 。
14. 在 \[排序\] 對話方塊中，執行以下操作：

- 對於 \[排序依據\] ，選取 \[欄位\] ，然後按一下下拉清單並選取 **\[Magnitude\] （震級）**。
- 對於 \[排序順序\] ，選取 \[降冪\] 。
- 按一下 \[OK\] （確定）。

這將對檢視中的資料點進行排序，使較高的震級出現在頂端。

您的比例符號地圖現在已完成。

![世界地圖，其中包含以大小和色彩進行編碼的標記，以顯示地震震級。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_symbol3.png)

## 點位置和屬性含義

請務必注意，地圖上的符號有時可能會被誤解為表示實際占地面積。舉例來說，如果您的地圖檢視繪製整個北美的地球隕石坑，並按碰撞區的直徑（以千米為單位）確定每個符號的大小，則得到的地圖檢視可能如下所示：

![美國的點狀地圖，其中包含以大小進行編碼的標記。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_symbol5.png)

在這種特定情況下，可能很容易會將這些資料點的大小解讀為表示隕石坑的實際占地面積。受眾可能會臆想美國蒙大拿州西南部的大部分地區都被隕石坑損毀了，這是不準確的。實際上，蒙大拿州的隕石坑只是資料來源中較大的隕石坑之一，已進行相應大小設定。

為避免誤解，包括對大小實際表示內容的標注或說明可能會有所幫助。即使它看起來很明顯。

## 另請參閱：

[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)

[指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm)