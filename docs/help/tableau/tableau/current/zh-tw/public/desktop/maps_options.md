---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f90a57139451211aa5f6b06cd0e145e46528ec9296109b305d96b15f01fe39e
title: 自訂地圖的外觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28c754e3289241b1e325de74fd3823cb8a68ff0d355600c18df429af958adb30
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 自訂地圖的外觀

本文介紹如何在 Tableau 中自訂地圖檢視的外觀。

**附註：**本文中的許多工作使用 **\[地圖層\]** 窗格。若要開啟此窗格，請選取 **\[地圖\]** \> **\[地圖層\]** 。在較早版本的 Tableau 中，選取 \[地圖\] \> **\[地圖選項\] 。**

## 選取 Tableau 背景地圖樣式

當您連結至 Tableau 背景地圖時，系統備有以下六種內置背景地圖樣式可供您選擇：正常、淺色、深色、街道、戶外和衛星。您會看到以下樣式：

<table><tbody><tr><td><span class="uicontrol">普通</span></td><td><span class="uicontrol">淺色</span></td><td><span class="uicontrol">黑色</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/map_options_normal.png" alt="Tableau 中使用普通背景地圖樣式的地圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/map_options_grey.png" alt="Tableau 中使用淺色背景地圖樣式的地圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/map_options_dark.png" alt="Tableau 中使用深色背景地圖樣式的地圖。"></td></tr><tr><td><span class="uicontrol">街道</span></td><td><span class="uicontrol">戶外</span></td><td><span class="uicontrol">衛星</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/map_options_streets.png" alt="使用 Tableau 中的街道背景地圖樣式顯示該地區的街道的地圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/map_options_outdoors.png" alt="使用 Tableau 中的戶外背景地圖樣式顯示該區域地形的地圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/map_options_satellite.png" alt="使用 Tableau 中的衛星背景地圖樣式顯示該區域的衛星視圖的地圖。"></td></tr></tbody></table>

**若要選取 Tableau 背景地圖樣式，請執行以下操作：**

1. 選取 \[地圖\] \> \[地圖層\] 。
2. 在工作區左側的 \[地圖層\] 窗格的 \[背景\] 下，按一下 \[樣式\] 下拉式功能表，然後選取背景地圖樣式。

![地圖圖層窗口，其中包含用於設定背景樣式和顯示圖層的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layers2.png)

有關內置 Tableau 背景地圖的詳情，請參閱[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)。

## 匯入您自己的背景地圖

如果內置的 Tableau 背景地圖樣式不符合您的需求，則可以從 Web 地圖服務 (WMS) 伺服器或 Mapbox 地圖匯入自己的背景地圖。

匯入您自己的背景地圖：

1. 選取 \[地圖\] \> \[背景地圖\] \> \[地圖服務\] 。
2. 在 \[地圖服務\] 對話方塊中，按一下 \[新增\] ，然後選取新增 WMS 伺服器或 Mapbox 地圖。
3. 按照提示將Tableau 連線到您選取的地圖服務。
    
    有關詳情，請參閱[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_wms.htm)或[使用 Mapbox 地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_mapbox.htm)。
4. 完成後，按一下 **\[關閉\]** 。
5. 選取 \[地圖\] \> \[背景地圖\] ，然後選取要使用的背景地圖。
    
    地圖將會更新以包括您選取的背景地圖。

## 新增靜態背景影像

除了匯入您自己的背景地圖之外，您還可以將靜態背景影像新增到工作簿中並在其中繪製資料。例如，您可以獲取 Google 地圖影像並在其中繪製資料。

有關詳情，請參閱以下主題：

- [在您的檢視中使用背景影像](https://help.tableau.com/current/public/desktop/zh-tw/bkimages.htm)
- [新增 Google 地圖和 OpenStreetMap 影像作為 Tableau 中的背景影像](https://help.tableau.com/current/public/desktop/zh-tw/bkimages_maps.htm)
- [尋找背景影像座標](https://help.tableau.com/current/public/desktop/zh-tw/bkimages_coordinates.htm)

## 顯示或隱藏地圖層

如果您使用的是 Tableau 背景地圖，或者是包含自訂圖層的 WMS 地圖或 Mapbox 地圖，則可以在背景地圖上顯示或隱藏圖層，以自訂建構地理空間資料框架的背景元素。例如，您可以覆蓋地圖上的街道和高速公路或郡/縣邊界以提供資料上下文。

**新增或減去地圖層：**

1. 選取 \[地圖\] \> \[地圖層\] 。
2. 在 \[地圖圖層\] 窗格的 \[地圖圖層\] 部分下，選取一個或多個地圖圖層。
    
    **附註：**某些地圖層僅在特定縮放層級上可見。如果地圖層在當前縮放層級不可用，它將顯示為灰色。  
      
    若要使用不可用的層，請進一步放大到檢視中。

![地圖圖層窗格，其中選取了基礎、土地覆蓋、國家/地區邊界、國家/地區名稱、州/省邊界和州/省名稱。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/buildmap2.png)

部分地圖圖層是為搭配特定樣式使用而建立。以下是可用的不同地圖圖層的說明。部分圖層僅限於使用特定地圖樣式時提供。

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>層名稱</th><th>描述</th><th>以地圖樣式顯示</th></tr></thead><tbody><tr class="Body-Body1"><td>底圖</td><td>顯示包括水域和陸域的底圖。</td><td>全部</td></tr><tr class="Body-Body2"><td>土地覆蓋</td><td>遮蓋自然保護區和公園以便為地圖提供更大深度。</td><td>全部，衛星除外</td></tr><tr class="Body-Body2"><td>地形</td><td>顯示地面垂直高度變化的地勢起伏。</td><td>全部，衛星除外</td></tr><tr class="Body-Body1"><td>海岸線</td><td>顯示海岸線。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>街道，高速公路，路線</td><td>標記公路和高速公路以及小城市街道。此層還包括公路和街道名稱。</td><td>全部</td></tr><tr class="Body-Body1"><td>淺色國家/地區邊界</td><td>以淺灰色顯示國家/地區邊界輪廓和名稱。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>淺色國家/地區名稱</td><td>以淺灰色顯示國家和地區名稱。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body1"><td>國家/地區邊界</td><td>以深灰色反白顯示國家和地區邊界。</td><td>全部</td></tr><tr class="Body-Body2"><td>國家/地區名稱</td><td>以深灰色反白顯示國家和地區名稱。</td><td>全部</td></tr><tr class="Body-Body1"><td>淺色州/省界</td><td>以淺灰色顯示省/市/自治區邊界和名稱。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>淺色州/省名稱</td><td>以淺灰色顯示省/市/自治區名稱。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body1"><td>州/省界</td><td>以深灰色反白顯示州/省邊界。</td><td>全部</td></tr><tr class="Body-Body2"><td>州/省名稱</td><td>以深灰色反白顯示州/省名稱。</td><td>全部</td></tr><tr class="Body-Body1"><td>郡/縣邊界</td><td>亮顯二級行政邊界和美國縣邊界。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>郡/縣名稱</td><td>亮顯二級行政名稱和美國縣名稱。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body1"><td>郵遞區號邊界</td><td><p>標記美國和選定國家/地區的郵遞區號和郵遞區號邊界。必須放大才能看到此層。</p></td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>郵遞區號標籤</td><td>顯示美國和選定國家/地區的郵遞區號和郵遞區號邊界標籤。必須放大才能看到此層。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body1"><td>地區代碼邊界</td><td>標記美國地區代碼邊界。必須放大才能看到此層。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>地區代碼標籤</td><td>顯示美國地區代碼標籤。必須放大才能看到此層。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body1"><td>美國都市邊界 (CBSA)</td><td>標記美國都市統計區域和都市區域邊界。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>美國都市名稱 (CBSA)</td><td>顯示美國都市統計區域和都市區域的標籤。</td><td>淺色、深色、正常</td></tr><tr class="Body-Body2"><td>水域標籤</td><td>顯示水體的標籤。</td><td>全部</td></tr><tr class="Body-Body2"><td>城市</td><td>顯示城市的標籤。</td><td>全部</td></tr><tr class="Body-Body2"><td>景點</td><td>顯示學校、公園、墓園、企業和重要建築等景點的標籤。此層依賴於縮放層級。</td><td>全部</td></tr><tr class="Body-Body2"><td>社區</td><td>顯示城市社區的標籤。必須放大才能看到此層。</td><td>全部</td></tr><tr class="Body-Body2"><td>地鐵和火車站</td><td>顯示地鐵和火車站的名稱。必須放大才能看到此層。</td><td>全部，衛星除外</td></tr><tr class="Body-Body1"><td>建築占地面積</td><td>視情況顯示建築物的輪廓。必須放大才能看到此層。</td><td>衛星、街道、戶外</td></tr><tr class="Body-Body1"><td>門牌號碼</td><td>無論是否有建築占地面積，都可顯示建築物的門牌號碼。必須放大才能看到此層。</td><td>街道、戶外</td></tr><tr class="Body-Body1"><td>等高線</td><td>以公尺為單位，顯示用以標示垂直地勢高度變化的線段。此圖層依附於縮放層級。</td><td>戶外</td></tr></tbody></table>

## 新增美國人口統計資料的圖層

如果您使用的是 Tableau 背景地圖，則可以開啟顯示美國人口普查資訊的各種預定義資料層。這些圖層中的資料是取用來自美國人口普查局所收集的人口統計資料。

**附註：** 地圖資料層僅可用於美國的地點  
  
若要為美國以外的地點新增資料層，您可以連線到包含所需人口資訊的 WMS 伺服器。有關詳情，請參閱[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_wms.htm)。

**若要向地圖檢視中新增美國資料層，請執行以下操作：**

1. 選取 \[地圖\] \> \[地圖層\]
2. 在 \[地圖圖層\] 窗格的 **\[資料層\]** 下面，執行以下操作：
    
    - 按一下 **\[層\]** 下拉式功能表並選取一個資料層。
    - 按一下 \[依據\] 下拉式功能表，然後選取按 **\[州/省\]** 、 **\[郡/縣\]** 、 **\[郵遞區號\]** 或 **\[區塊群組\]** 對資料分層。
    - 按一下 \[使用\] 下拉式功能表選取一種色彩方案。

![描繪美國地圖的視覺效果，其中資料點與突出顯示的「資料圖層」窗格重疊，以顯示地圖上的資料點使用藍綠色色譜按州顯示人口。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/buildmap4.png)

選取資料層之後，會將其作為地圖的陰影新增，並會顯示一個圖例來說明各層的色彩。若要隨時隱藏或顯示此圖例，請選取 \[地圖\] \> \[地圖圖例\] 。

## 變更標記類型

預設情況下，當您將地理欄位新增到檢視時，Tableau 會建立點點陣圖。您可以將其變更為多邊形（填充）地圖或密度圖 (熱度圖)。

**附註：**填充地圖在城市或郵遞區號層級不可用。

若要將點點陣圖變更為填充地圖或折線圖，請執行以下操作：

- 在「標記」卡上，按一下「標記類型」下拉式清單，然後選取「地圖」。
    
    ![選取了地圖標記類型的「標記」卡下拉清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_marks.png)

若要將點點陣圖變更為熱度圖（密度圖）：

- 在 \[標記\] 卡上，按一下 \[標記類型\] 下拉清單，然後選取 \[密度\] 。
    
    ![標記類型下拉清單，其中突出顯示密度標記類型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/density_densitymark.png)

## 新增詳細資料層級

您每為地圖新增一個詳細資料層級，您的資料就會變得越細化。例如，您可以在州/省層級檢視肥胖率，或者您可以向下切入查詢至郡/縣層級，如以下範例所示。新增或減少詳細資料層級會改變地圖的組成。

![美國地圖，各州以不同的綠色和黃色陰影呈現。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize7.png) ![美國地圖，各州以不同的綠色和黃色陰影呈現。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize8.png)

若要向檢視中新增詳細資料層級，請執行以下操作：

- 從 \[維度\] 中，將地理欄位拖到 \[標記\] 卡上的 \[詳細資料\] 。

## 新增色彩

您可以透過以下兩種方式將色彩新增到地圖檢視中：您可以按類別對位置進行著色，也可以按數量對位置進行著色。

**若要按類別對地圖上的位置進行著色，請執行以下操作：**

- 從 **\[資料\]** 窗格中，將度量拖到 \[標記\] 卡上的 \[色彩\] 。
    
    下圖顯示了按以下區域著色的美國中的每個州：西部、中部、南部和東部。 \[Region\] （區域）度量位於 \[標記\] 卡的 \[色彩\] 上。
    
    ![按地區劃分的美國地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize3.png)

若要按數量對地圖上的每個位置進行著色，請執行以下操作：

- 從 **\[資料\]** 窗格中，將度量拖到 \[標記\] 卡上的 \[色彩\] 。
    
    下圖顯示了按所達到的銷售額著色的美國中的每個州。 \[Sales\] （銷售額）度量位於 \[標記\] 卡的 \[色彩\] 上。
    
    ![簡單的美國填充地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize2.png)

有關色彩的詳情，請參閱[調色盤和效果](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties_color.htm)。

## 新增標籤

您可以將標籤新增到您的位置以提供更多上下文。例如，您可以為地點名稱和銷售額新增標籤。

若要為資料新增標籤，請從 **\[資料\]** 窗格中將一個維度或度量拖到 \[標記\] 卡上的 \[標籤\] 。

標籤將出現在位置的中心（如果是多邊形），或位置的一側（如果是資料點）。

您可以新增多個標籤。

![含國家/地區標記的地圖，以表示國家/地區名稱和銷售額百分比。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize10.png)

## 調整資料點的大小

您可以調整資料點的大小以比較和對比資料點，或者使較小的資料點更容易看到。

若要統一調整資料點的大小，請執行以下操作：

- 在 \[標記\] 卡上按一下 \[大小\] ，然後向左或向右調整滑塊。
    
    ![標記尺寸滑塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize5.png)

若要定量調整資料點大小，請執行以下操作：

- 從 \[度量\] 中，將欄位拖到 \[標記\] 卡的 \[大小\] 上。
    
    ![描繪了城市地區的美國中西部點圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize4.png)

## 建立自訂工具提示

您可以建立自訂工具提示，以便在您的受眾將游標暫留在您的位置或按一下它們時，顯示有關它們的其他資訊。您可以鍵入自己的資訊以顯示所有標記，或新增一個將用每個標記的特定資訊更新的欄位。

![美國地圖，其中顯示了新墨西哥州科爾法克斯縣的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_customize6.png)

**若要向工具列中新增欄位，請執行以下操作：**

- 從 \[資料\] 窗格中，將欄位拖到 \[標記\] 卡上的 \[工具提示\] 。

**編輯工具提示：**

1. 在 \[標記\] 卡上，按一下 \[工具提示\] 。
2. 在 \[編輯工具提示\] 對話方塊中，按照想要的外觀樣式來設定工具提示的格式。

有關自訂工具提示的詳情，請參閱[設定工具提示的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_titlecaption.htm#Format_tooltips)和[向標記中新增工具提示](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties.htm#TooltipProp)。

## 另請參閱：

[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)

[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_wms.htm)

[使用 Mapbox 地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_mapbox.htm)

[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)