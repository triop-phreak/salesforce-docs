---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b39c2e92d265665b34eed5f6d3632ad009b6e19a4feaaf5e3b5fe8af4d3a4a4d
title: 使用密度標記（熱度圖）組建
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_density.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_density.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b69cf882ec2a31a3889e8306d248185debda09e9ab1b58a942415f4e43c0cce
description: Build a density mark heatmap to reveal patterns in dense, overlapping data points.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 使用密度標記（熱度圖）組建

使用密度圖表視覺化含有多個重疊標記的密集資料模式或趨勢。Tableau 透過將重疊標記分組來執行此操作，然後根據群組中的標記數量進行色彩編碼。

密度地圖可協助您識別具有較多或較少資料點的位置。

在 Tableau 中，您可以使用密度標記，透過在欄架上放置至少一個連續量值，在列架上放置至少一個維度或量值（反之亦然），然後新增一個欄位至標記卡片以建立圖表。

**附註**：當與包含多個資料點的資料來源搭配使用時，密度圖效果最好。

密度圖的基本組件如下所示：

- **標記類型**：密度
- **「列」或「欄」架**：至少一個連續量值，且至少一個量值或維度
- **標記卡**：至少一項連續測量

密度圖表使用 密度 標記類型。預設情況下，Tableau 將使用自動標記類型。

若要顯示密度圖如何讓 Tableau 中的重疊標記具有意義，我們將從具有大量標記的散點圖開始，並將其重新建立為密度圖。

若要使用密度圖按日期查看訂單，請遵循下列步驟：

1. 從 \[開始\] 螢幕的 **\[儲存的資料來源\]** 區段開啟**\[世界指標\]**資料來源。
    
    ![已儲存資料來源的列表，其中選取了「世界指標」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_world.png)
2. 從健康情況資料夾，將**「嬰兒死亡率」**拖曳到欄架。Tableau 將此度量彙總為總和並建立水準軸。
3. 將 **\[女性預期壽命\]** 拖曳到 **\[列\]** 架。現在，您具有單標記散點圖：
    
    ![含一個標記的散點圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_onepoint.png)
4. 嬰兒死亡率和預期壽命都列為**「總和」**，而非平均值。以滑鼠右鍵按一下這兩個測量測量，並將度量值（總和）變更為**「平均值」**。
    
    ![測量（求和）功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_average.png)
5. 將**「國家/地區」**維度拖到標記卡片的**「詳細資料」**中。
    
    現在您的檢視中有更多標記。檢視中的標記數量現在等於此資料集合中的不同國家/地區數量。如果您暫留在一個標記上，則可以查看國家/地區名稱、女性預期壽命和嬰兒死亡率。
    
    ![含工具提示的散點圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_circlemarks.png)
    
    我們建立了一個基本散佈圖，但是檢視中有大量重疊標記，很難看到標記最密集的位置。
6. 在 **\[標記\]** 卡片上，從功能表選取 **\[密度\]** 以將此散佈圖變更為密度圖。
    
    Tableau 透過名為核心的重疊標記建立了密度圖，並對核心重疊進行了顏色編碼。重疊的資料點越多，色彩越深。
    
    ![顯示平均嬰兒死亡率與平均女性預期壽命之間相關性的散點圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_bluedensity.png)
    
    Tableau 預設選取藍色調色盤，但是您可以從十個密度調色盤或任意現有調色盤中進行選擇。
7. 從 **\[標記\]** 卡片選取 **\[色彩\]**，從功能表選取 **\[密度多色淺色\]**。
    
    ![密度標記類型的色彩選項](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_colorpalette.png)
    
    調色盤的名稱指示其是否設計用於深色或淺色背景的圖表。因為我們的圖表是淺色背景，所以我們選擇了「淺色」調色盤。這會變更圖表上的調色盤。更集中的區域將顯示紅色，而沒有重疊標記的區域將顯示綠色。
    
    **附註：**色彩圖例無法用於密度標記。
8. 在 \[色彩\] 功能表中，使用 \[濃度\] 滑桿增加或減小密度標記的明亮度。例如，增加密度或明亮度，降低資料中的「最大熱度」，以便顯示更多內容。
    
    ![套用至視覺效果的密度調色盤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_colors.gif)
9. 從標記卡片選取 **\[大小\]** 以調整密度核心的大小。
    
    ![編輯標記大小](/tableau/current/zh-tw/public/desktop/zh-tw/Img/kernel.gif)

有關詳情，請參閱[變更檢視中標記的類型](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_marktypes.htm)和[在 Tableau 中建立顯示趨勢或密度的熱度圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_heatmap.htm)。