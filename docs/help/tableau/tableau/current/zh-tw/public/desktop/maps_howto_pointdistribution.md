---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f84b02951aab30a0a6fdc598296c2ed0c4ac1684044737f436e4e6fffdb6da38
title: 在 Tableau 中建立突出顯示可視資料叢集的地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93167cc23e634a7684a2657f8cf27af17c0217d566d71a18ae053a4427cdb5f7
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau 中建立突出顯示可視資料叢集的地圖

您可以在 Tableau Desktop 中建立地圖，以說明您發現視覺集群，如以下範例所述。這些類型的地圖稱為點分佈圖。

點分佈圖非常適合於顯示資料點位置的分佈情況。

本主題說明如何使用範例建立點分佈圖。請按照本主題中的範例瞭解如何設定資料來源，並組建點分佈圖的檢視。

![含美國東部資料點叢集的地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pointdistribution_maps1.png)

## 您的資料來源

若要建立點分佈圖，您的資料來源應包括以下類型的資訊：

- 所有位置的緯度和經度座標

例如，下表是 Hail（冰雹）資料來源的一個片段，它包含在 Tableau Public 上的 [\[在 Tableau 中建立點分佈圖\] 範例工作簿](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)中。它包含從 1955 年到 2013 年美國各地冰雹風暴的緯度和經度座標的列。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101.5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38.5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92.5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89.6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39.2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39.5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90.0800</td></tr></tbody></table>

## 基本地圖組件

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>欄架</b>：</td><td><i>經度</i>（連續度量，指派的經度地理角色）</td></tr><tr><td><b>資料列架</b>：</td><td><i>緯度</i>（連續度量，指派的緯度地理角色）</td></tr><tr><td><b>標記類型</b>：</td><td><i>自動</i></td></tr></tbody></table>

## 組建地圖檢視

若要按照此範例執行操作，請從 Tableau Public 中下載 [\[在 Tableau 中建立點分佈圖\] 範例工作簿](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)，然後在 Tableau Desktop 中將其開啟。

1. 開啟新工作表。
2. 確保將 **\[Latitude\] （緯度）**地理角色指派給緯度欄位，並將 **\[Longitude\] （經度）**地理角色指派給經度欄位。
    
    有關詳情，請參閱[為欄位指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm#AssignRole)。
3. 在 \[資料\] 窗格中，按兩下 **\[緯度\]** 和 **\[經度\]** 以將它們新增到檢視中。
    
    \[經度\] 和 \[緯度\] 欄位會新增到 \[欄\] 和 \[列\] 架中，並建立具有一個資料點的地圖檢視。
    
    ![美國地圖，用藍點標示密蘇裡州。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pointdistribution_maps2.png)
4. 在 \[欄\] 架上，以右鍵按一下 **\[經度\]** ，並選取 \[維度\] 。
    
    ![下拉式功能表，其中包含用於篩選、格式化和變更平均經度維度的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pointdistribution_maps3.png)
5. 在 \[列\] 架上，以右鍵按一下 **\[緯度\]** ，並選取 \[維度\] 。
    
    地圖檢視會使用資料來源中的每個位置進行更新。
    
    **附註：**您可能需要從檢視中篩選一些資料點。
6. 在 \[標記\] 卡上按一下 \[大小\] ，然後向左移動滑塊。
    
    ![標記卡片滑塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pointdistribution_maps4.png)

您的點分佈圖現已完成。現在，您的資料來源中每個位置的資料點都已繪製在地圖上（除去了您從檢視中篩選的任何資料點）。您現在可以看到大多數冰雹發生在美國的東半部。

![美國地圖，含指示資料點的藍色標記。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pointdistribution_maps5.png)

## 另請參閱：

[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)

[在 Tableau 中建立顯示定量值的地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_symbol.htm)