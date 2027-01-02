---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b89c135164f026c54659d1a882b5431c98f61fabe89df8eb0ef822c90505be27
title: 地圖檢視區參數
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85e8c075cc49c531cad2600e1798e3ddc4c1399d890141cb2c6450baee1674da
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 地圖檢視區參數

## 何謂地圖檢視區？

Tableau 中的地圖檢視區是地圖目前可見的區域。地圖的每個執行個體（無論是在工作表上還是在儀表板上）都有自己的檢視區。可以將檢視區想像為一個大小和圖形可以變化的視窗，讓您可以看到地圖的不同部分。例如，您可以檢視放大特定區域的地圖，也可以檢視縮小以顯示更大地理範圍的地圖。這是同一張地圖，但可以看到的區域不同。

放大特定區域的地圖檢視區。  
  
![放大華盛頓州的地圖檢視區。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/Map_Viewport_zoomed_in.png)

縮小以顯示更多地理資訊的地圖檢視區。  
  
![縮小以顯示美國、加拿大和南美洲部分區域的地圖檢視區。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_viewport_zoomed_out.png)

透過瞭解和使用動態地圖檢視區參數，可以在 Tableau 中建立更具吸引力和互動性的地圖視覺效果。

## 為何要使用動態地圖檢視區參數？

可以在 Tableau 中使用動態地圖檢視區參數，為作為地圖檢視區的矩形設定空間資料值參數。此參數會隨著地圖上的每個縮放和平移動作而自動更新，而不僅僅是在開啟工作簿時更新。使用地圖搜尋功能時，檢視區也會工作。此功能讓您能夠建立更具互動性和回應性的地圖視覺效果。

以下是使用動態地圖檢視區參數的一些方法：

**篩選點**：使用[「交集」計算](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_spatial.htm#intersects)來篩選與目前地圖檢視區產生交集的點。

**調整標記大小**：使用[「面積」計算](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_spatial.htm#area)根據檢視區的大小調整標記大小。

**建立新的地圖多邊形**：使用[空間運算子](https://help.tableau.com/current/pro/desktop/zh-tw/spatial_parameters.htm#spatial-operators)比較不同的地圖多邊形，從而根據目前檢視區產生新的多邊形。

**直接視覺化參數**：可以透過在計算中使用參數來視覺化參數，以查看目前檢視區。

**同步多個地圖**：選取一個地圖作為檢視區，並使用檢視區篩選另一個地圖的資料。這可確保第二個地圖基於第一個地圖中顯示的區域進行更新。

在此影像中，一個地圖被用作檢視區參數。若在紐約地鐵地圖上進行縮放和平移，紐約學校地圖也會同時變更。  
  
![儀表板上的兩個地圖。一個顯示紐約學校，另一個顯示紐約地鐵。它們被放大到相同的層級，並且由於地圖檢視區已同步地圖，當您在其中一個地圖上使用地圖檢視區參數時，另一個地圖也會進行平移和縮放。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/Map_Viewport_Parameter_sync_maps.png)

## 如何建立動態地圖檢視區參數？

1. 在資料窗格中，選取右上角的下拉箭頭，然後選取「建立參數」。
2. 在「建立參數」對話方塊中，為參數命名。
3. 將資料類型設定為空間。
4. 將允許值設定為全部。
    
    附註：清單與動態地圖檢視區參數不相容
5. 在動態值下，展開地圖檢視區功能表，然後選取要用作檢視區的地圖。  
      
    ![建立參數對話方塊，其中資料類型選項設定為空間，允許值選項設定為全部。動態值功能表會展開，以顯示地圖檢視區。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> 提示：若沒有看到要使用的地圖，請前往工作表，以初始化檢視區。然後，可以重新開啟參數對話方塊，您將看到列出的地圖檢視區。

避免透過控制項或動作設定參數值。參數值會隨著地圖上的每次縮放和平移而變更。透過控制項或動作設定的任何值都將被地圖檢視區值覆寫。

要瞭解有關建立參數和在視覺效果上顯示參數控制項的更多資訊，請參閱[建立參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_create.htm)。

要瞭解有關空間參數和運算子的更多資訊，請參閱[空間參數和運算子](https://help.tableau.com/current/pro/desktop/zh-tw/spatial_parameters.htm)。