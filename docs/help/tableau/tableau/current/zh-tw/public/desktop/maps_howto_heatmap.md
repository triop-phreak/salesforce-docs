---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93d8d723b3c2a8c5d231d6014b1345417d6ba1e4ed2a6046a9b2de44da4fe187
title: 顯示密度或趨勢的地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_howto_heatmap.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_heatmap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30ca859f6713ee08c4827714b591cad16196fe11200c6589f86c9979a3d76f17
description: Create density maps (heatmaps) that reveal concentration of overlapping marks.
---
[跳至主要內容](#main-content)

# 在 Tableau 中建立顯示趨勢或密度的熱度圖

您可以在 Tableau 中建立地圖以顯示可能因地圖上的重疊標記而隱藏的模式或相對集中度。一種常見的地圖類型是密度圖，也稱為熱度圖。Tableau 透過將重疊標記分組來建立密度圖，然後根據群組中的標記數量進行色彩編碼。

密度地圖可協助您識別具有較多或較少資料點的位置。它們在處理包含許多資料點的資料集時最有效，這些資料點在地圖上的標記之間存在大量重疊。

## 您的資料來源

要建立密度圖，您的資料來源應包含點幾何、緯度和經度坐標或位置名稱（如果 Tableau 將其識別為位置名稱）。

Tableau 可以辨識位置名稱並使用指派給 Tableau 地理編碼位置的點位置來建立密度地圖，但是在位置資料非常精確時，密度地圖最有效，例如在有限空間中的位置座標。密度標記最適合特定位置在空間中連續流暢變更的情況，而不是類似于行政區或社區等限制到離散位置的值。

## 基本地圖組件：

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>欄架</b>：</td><td><i>經度</i>（連續度量，指派的經度地理角色）</td></tr><tr><td><b>資料列架shelf</b>：</td><td><i>緯度</i>（連續度量，指派的緯度地理角色）</td></tr><tr><td><b>詳細資料：</b></td><td>包含多個基礎資料點的一個或多個欄位</td></tr><tr><td><b>標記類型</b>：</td><td><i>密度</i></td></tr></tbody></table>

## 組建地圖檢視

您可以在標記類型下拉式清單中選擇「密度」，Tableau 在檢視上計算密度曲面。密度曲面隨著您在剩餘標記上縮放或篩選資料重新計算。使用頁面或小倍數檢視時，將計算整個資料網域的密度，以便進行全面分析。

若要按照此範例操作，請下載[在 Tableau 範例工作簿中建立熱度圖](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/heatmap_taxi_howto/TaxiPickups)（按一下右上方的「下載」），並在 Tableau Desktop 中加以開啟。

1. 開啟新工作表並連線到資料來源。
    
    在此範例使用的資料來源中，欄位會命名為「Pickup Latitude」（收取緯度）和「Pickup Longitude」（收取經度）。確保將「Pickup Latitude」（收取緯度）地理角色指派給緯度欄位，並將「Pickup Longitude」（收取經度）地理角色指派給經度欄位。
    
    有關詳情，請參閱 [\[為欄位指派地理角色\]](https://help.tableau.com/current/pro/desktop/zh-tw/maps_geographicroles.htm#AssignRole) 。
2. 從「資料」窗格中，選取「選取維度」和「選取經度」並拖曳到畫布上。
    
    「經度」和「緯度」欄位會新增到「欄」和「列」架中，並建立具有一個資料點的地圖檢視。
    
    ![紐約市上的一個小藍色資料點。縮小地圖以顯示幾個東海岸州地區。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_density_avg.png)
3. 接著，將不同標記新增至檢視。右鍵按一下（在 Mac 上按住 Control 按一下）ID 並將其拖曳到「標記」卡上的「詳細資訊」上。因為每個收取都有自己的 ID，這個動作可以細分標記並將一個收取與地圖上的其他收取區分開。
    
    新增的欄位包含的數量超過最大 1000 的上限時，會向您發出警告。選取「新增全部成員」。
    
    ![熱度圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_ID.png)
    
    地圖檢視將更新以顯示資料來源中每個收取位置的標記。由於所有位置都位於曼哈頓，地圖將縮並且重點關注紐約曼哈頓。
    
    **附註**：您可能需要從檢視篩選一些資料點以建立所需的縮放層級。
4. 在標記卡片上，透過選取「自動」右側的下拉式功能表，然後選取「密度」將標記類型變更為密度。  
    ![顯示從自動到專門選項等一系列標記類型，如長條圖、線圖、面積圖等的標記類型下拉清單。 ](/tableau/current/zh-tw/public/desktop/zh-tw/Img/marktypes_3.png)
5. 將建立基本密度地圖。  
    ![在曼哈頓租車載客的藍色密度圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_density_density.png)  
    您可以看到市中心是計程車載客最熱門的區域，您可以使用縮放工具進一步調整焦點。放大或縮小時，密度會重新計算。
    
    您可以在密度地圖的任意位置選取一個資料點。這些標記具有預設套用的大小（10 像素）和色彩（藍色）。基礎標記的大小和色彩不可調整。  
    ![曼哈頓地圖，顯示計程車上車熱度圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_density_identifyPoint.png)
    
    縮放地圖以分析資料。選取、工具提示、標籤以及根據檢視縮放中的標記動態顯示所有工作。密度地圖沒有固定不變的顯示，它始終會隨著您縮放重新計算。

## 調整外觀  

您可以調整標記的顏色、濃度和大小，以幫助您分析密度圖上的資料。  

**色彩**：透過從標記卡片選取「色彩」來調整密度地圖的色彩。從十個密度調色盤或任何現有調色盤中進行選擇。密度調色盤專為處理淺色或深色底圖而設計。

![顯示密度色彩調色盤的色彩調色盤下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_density_color.png)

**附註：**如果您的資料來源包含負值，向「色彩」新增量值欄位時，也會顯示負值。使用發散式調色盤讓正值和負值之間清楚區分。

濃度：在「色彩」功能表中，使用「濃度」滑桿增加或減小地圖的明亮度。例如，增加濃度，降低資料中的「最大熱度」，以便顯示更多內容。

在下圖中，低濃度圖設定為 50%，高濃度圖設定為 75%。  
![兩個並排的熱度圖：一個為低熱度，一個為高熱度。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_density_intensity.png)  

**大小**：您可以使用「大小」架調整密度標記的大小。按一下「大小」將會顯示大小滑桿。調整滑桿以增加或減少製作密度圖的標記群組的大小。