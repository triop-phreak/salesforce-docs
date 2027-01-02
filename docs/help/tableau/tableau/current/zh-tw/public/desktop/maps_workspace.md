---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6339519020db609505ac67b7f44af727e532716505c54342f95dfd97af3ad0f1
title: Tableau 中的地圖工作區
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd0f16d6b4268e0014e2f02f5ae8204fa00d49b03a5e8443c8c2bc38e6badfc1
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Tableau 中的地圖工作區

Tableau 中的地圖工作區由以下元素組成。

  

![標示 6 個點的地圖工作區。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace1.png)

## ![1 號圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace_number1.png) \[資料\] 窗格

\[資料\] 窗格將位置資料組織為維度和度量。通常，位置欄位（例如國家/地區、市/縣和城市名稱）應該是維度，而緯度和經度欄位應該是度量。不過，在某些情況下，緯度和經度欄位也可能是維度。

在 \[資料\] 窗格中，位置欄位旁邊的地球圖示表示已為該欄位指派了地理角色。有關詳情，請參閱[指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm)。

![含指向已套用地理角色欄位的標註資料窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace2.png)

**A**：地球圖示 - 指明欄位為地理欄位，並且可由 Tableau 自動對應。

**B**：位置欄位 - 這些分類欄位（通常是位置名稱）可在 \[維度\] 下找到。Tableau 通常可識別這些欄位。

**C**：緯度和經度組建欄位 - 如果資料來源中有地理欄位，Tableau 通常會組建緯度和經度欄位。您可以使用這些欄位來構建地圖，或者可以包括自己的緯度和經度欄位。

## ![2 號圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace_number2.png) \[標記\] 卡

您在 \[標記\] 卡中控制地圖檢視的粒度和視覺細節。在 \[標記\] 卡中，您可以將位置拖到 \[詳細資料\] 來增加更多粒度，將欄位拖到 \[色彩\] 、 \[大小\] 或 \[標籤\] 來增加視覺細節，或者將地圖類型從點點陣圖變更為多邊形地圖。

![其標註指向可以在其中變更標記類型、新增標籤或新增詳細資料的區域的「標記」卡。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace3.png)

**A**：將位置欄位新增到 \[詳細\] 資訊來建立地圖並為檢視增加粒度。

**B**：為點點陣圖選取 \[自動\] 標記類型，並為多邊形（填充）地圖選取 \[地圖\] 標記類型。

**C**：將欄位新增到 \[色彩\] 、 \[大小\] 和 \[標籤\] 以變更檢視中標記（資料點）的視覺細節。

## ![3 號圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace_number3.png) 檢視工具列

檢視工具列包含瀏覽地圖資料可能需要的許多工具。

![地圖工作區工具列。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace4.png)

**A**：使用地圖搜尋圖示在地圖檢視中搜尋位置。

**B**：使用加號和減號圖示放大和縮小地圖。

**D**：使用縮放區域圖示在地圖中的特定區域中縮放。

**E**：使用平移圖示在地圖中平移。

**F**：使用選取工具選取矩形、圓形或繪製出的區域內的資料點。您也可以使用圓形選取工具來測量距離。有關詳情，請參閱[在地圖中測量資料點與位置之間的距離](https://help.tableau.com/current/public/desktop/zh-tw/maps_measure_distance.htm)。

## ![4 號圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace_number4.png) \[地圖\] 功能表

\[地圖\] 功能表包含若干特定於地圖的選項：

- 選取 \[**地圖**\] > \[**背景地圖**\] 以新增地圖服務（例如 Mapbox 或 WMS 伺服器），或在工作簿中已有的背景地圖之間切換。有關詳情，請參閱[匯入您自己的背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm#Import)。
- 選取 \[**地圖**\] > \[**背景影像**\] 以向地圖中新增靜態影像，而不是背景地圖。
- 選取 \[**地圖**\] > \[**地理編碼**\] 以將 Tableau 無法識別的位置匯入工作簿。有關詳情，請參閱[Tableau 無法識別和在地圖上繪製的地理編碼位置](https://help.tableau.com/current/public/desktop/zh-tw/custom_geocoding.htm)。
- 選取 \[**地圖**\] > \[**編輯位置**\] 對位置資料進行編輯，以與 Tableau 地圖資料相符。有關詳情，請參閱[編輯未知或不明確的位置](https://help.tableau.com/current/public/desktop/zh-tw/maps_editlocation.htm)。
- 選取 \[**地圖**\] > \[**地圖層**\] 以自訂背景地圖樣式、新增或移除地圖層，或者新增美國資料層。有關詳情，請參閱[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)。
- 選取 \[**地圖**\] > \[**地圖選項**\] 以控制使用者是否能夠平移和縮放、搜尋位置或使用檢視工具列。有關詳情，請參閱[自訂使用者與地圖的對話模式](https://help.tableau.com/current/public/desktop/zh-tw/maps_customize_interaction.htm)。

## ![5 號圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace_number5.png) \[欄\] 和 \[列\] 架

您將緯度和經度欄位放在 \[欄\] 和 \[列\] 架中。經度放在 \[欄\] 架上，緯度放在 \[列\] 架上，不管它們是您的經緯度欄位，還是 Tableau 建立的組建欄位。

![Tableau 工作表上的「列」與「欄」架。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace5.png)

## ![6 號圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_workspace_number6.png) 地圖視覺效果

這是您的地圖。在您變更地圖時，視覺效果將更新。此視覺效果是動態的，並且可與之交互。將游標暫留在標記上可瞭解有關每個位置的詳情。您可以使用 \[標記\] 卡上的 \[工具提示\] 按鈕來編輯出現的工具提示中顯示的資訊。有關詳情，請參閱 [向標記中新增工具提示](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties.htm#TooltipProp)和[在工具提示中建立檢視（工具提示內部視覺效果）](https://help.tableau.com/current/public/desktop/zh-tw/viz_in_tooltip.htm)。

  

除了地圖工作區中可用的選項之外，Tableau 還提供了許多用於分析資料的其他選項。您可以[建立自訂領地](https://help.tableau.com/current/public/desktop/zh-tw/maps_custom_territories.htm)、[篩選檢視中的資料](https://help.tableau.com/current/public/desktop/zh-tw/filtering.htm)、[設定參數](https://help.tableau.com/current/public/desktop/zh-tw/parameters_create.htm)、[建立集](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_sets_create.htm)，以及執行更多操作。

## 另請參閱

[Tableau 地圖入門指南](https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_maps.htm)