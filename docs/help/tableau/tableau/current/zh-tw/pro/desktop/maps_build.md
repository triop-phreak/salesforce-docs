---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10c683a259327a9f974a3a436a8b9c949feebc11fea2ca0ebe6987309b881c29
title: Tableau 中的對應
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_build.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f4097b871376c06dc2ded65d3ecb8304d47abaf684a3163f3b7cb5d94111be1
description: Understand mapping concepts and the types of maps you can build in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Tableau 中的地圖概念

如果要按地理位置分析資料，則可以在 Tableau 中的地圖上繪製資料。本主題解釋了為什麼以及何時應將資料放在地圖視覺效果上。它還介紹了您可以在 Tableau 中建立的一些地圖類型，以及指向示範如何建立每種地圖的主題的連結。

如果您不熟悉 Tableau 中的地圖，那麼這是開始學習的好地方。

## 為何將資料放在地圖上？

將您的資料放在地圖上有很多原因。也許您的資料來源中有一些位置資料？或者也許您認為地圖真的可以讓您的資料很受歡迎？這兩個都是建立地圖視覺效果的足夠好的理由，但一定要記住，地影像任何其他類型的視覺效果一樣有特定用途：它們可以回答空間問題。

您在 Tableau 中製作地圖是因為您有空間問題，您需要使用地圖來瞭解資料中的趨勢或模式。

但什麼是空間問題呢？下面可能是一些例子：

- 哪個市/縣的農貿市場最多？
- 美國的肥胖率高發區在哪裡？
- 我所在城市的每條地鐵線路中哪個地鐵站是最繁忙的地鐵站？
- 風暴隨著時間的推移往哪裡移動？
- 人們按照當地的自行車共用排程在哪裡借出和歸還自行車？

所有這些都是空間問題。但是，地圖是回答它們的最好方式嗎？

## 應在何時使用地圖表示資料？

如果您有空間問題，那麼地圖檢視可能是回答此問題的好方法。然而，情況可能並不總是這樣。

例如，上一個清單中的第一個問題：哪個市/縣的農貿市場最多？

如果您有一個資料來源，其中包含每個市/縣的農貿市場清單，則可以建立一個地圖檢視，如下所示。您能輕易地說出紐約和加利福尼亞的區別嗎？哪一個有更多農貿市場？

![美國地圖，其中的圓圈表示各州的農夫市集。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_build3.1.png)

如果您改為建立橫條圖將會怎樣？現在是不是很容易發現具有最多農貿市場的市/縣？

![表示美國各州農夫市集的橫條圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_build4.1.png)

上述範例是不同類型的視覺效果能夠比地圖更好地回答空間問題的多種情況之一。

所以您什麼時候知道是否應該使用地圖檢視？

一個通用規則是問問自己，使用另一種視覺效果是否可以更快或更輕鬆地回答您的問題。若答案是肯定的，那麼地圖檢視可能不是您正在使用的資料的最佳視覺效果。如果答案是否定的，請考慮以下因素：

回答問題的地圖既具有適當的資料表示形式，又具有吸引人的資料表示形式。換句話說：資料沒有誤導性，同時地圖很吸引人。

若地圖很漂亮，但資料具有誤導性，或者不夠深入，那麼您就會面臨人們誤解您的資料的風險。這就是為什麼建立準確且誘人地表示資料的地圖很重要的原因。

## 可在 Tableau 中構建什麼類型的地圖？

使用 Tableau，您可以建立以下通用地圖類型：

- [比例符號地圖](#Proportional)
- [面量圖（填充地圖）](#Choropleth)
- [點分佈圖](#Point)
- [密度圖（熱度圖）](#Density)
- [流線圖（路徑圖）](#Flow)
- [蜘蛛圖（起點-終點圖）](#Spider)

### 比例符號地圖

比例符號地圖非常適合顯示各個位置的定量資料。例如，您可以標繪世界各地的地震，並按震級來確定它們的大小。

有關比例符號地圖的詳情，以及若要瞭解如何在 Tableau 中建立這些地圖，請參閱[在 Tableau 中建立顯示定量值的地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_symbol.htm)。

![顯示地震震央和板塊邊界的地圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_symbol6.png)

### 面量圖（填充地圖）

面量圖在 Tableau 中也稱為填充地圖，非常適合顯示比例資料。例如，如果您想看一看美國每個縣的肥胖率，則可以考慮建立一個面量圖，看看您是否可以發現任何空間趨勢。

有關面量圖的詳情，以及若要瞭解如何在 Tableau 中建立這些地圖，請參閱[在 Tableau 中建立顯示比例或彙總資料的地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_choropleth.htm)。

![美國的等值統計圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps1.png)

### 點分佈圖

當您要顯示近似位置並且要尋找可視資料叢集時，可以使用點分佈圖。例如，如果您想檢視去年美國所有冰雹的發生地，則您可以建立一個點分佈圖，看看是否可以發現任何叢集。

有關點分佈圖的詳情，以及若要瞭解如何建立它們，請參閱[在 Tableau 中建立突出顯示可視資料叢集的地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_pointdistribution.htm)。

![美國的點分佈圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_build7.png)

### 密度圖（熱度圖）

要顯示視覺資料叢集的趨勢時，可以使用密度圖，也稱為熱度圖。例如，如果您想要找出出租車載客最多的曼哈頓地區，您可以建立密度地圖以查看哪些地區最熱門。

有關密度地圖的詳情，以及若要瞭解如何在 Tableau 中建立這些地圖，請參閱[在 Tableau 中建立顯示趨勢或密度的熱度圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_heatmap.htm)。

![顯示曼哈頓計程車上車和下車地點的熱度圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_symbol7.png)

[回到頁首](#top2)

### 流線圖（路徑圖）

您可以使用流線圖連線地圖上的路徑，並檢視隨時間發生的事件的地點。例如，您可以跟蹤一段時間內世界各地的主要風暴的路徑。

有關流線圖的詳情，以及若要瞭解如何在 Tableau 中建立這些地圖，請參閱[在 Tableau 中建立顯示隨時間變化的路徑的地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_flow.htm)。

![美國的流程圖（或路徑圖）。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_build8.png)

### 蜘蛛圖（起點-終點圖）

您可以使用蜘蛛圖來顯示起點位置和一個或多個終點位置的對話模式。例如，您可以連線地鐵站之間的路徑以在圖上繪製路徑，或者可以跟蹤從起點到一個或多個終點的自行車共用車道。

有關蜘蛛圖的詳情，以及若要瞭解如何在 Tableau 中建立這些圖，請參閱[在 Tableau 中建立顯示起點和終點之間的路徑的地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_origin_destination.htm)。

![蜘蛛圖中的線路群組。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_build9.png)

![起點-目的地地圖，其中包含從海岸線上的某一點延伸出來的藍色線路。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/spidermap1.png)

## 用於幫助您入門的資源

在 Tableau 中開始構建地圖檢視之前，請檢視以下某些資源：

### 將地理位置資料匯入到 Tableau 中

- [依據空間檔案建立 Tableau 地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_shapefiles.htm)：如果您具有 Esri Shapefile、Mapinfo 表或 KML 檔案，請從此處開始。
- [Tableau 無法識別和在地圖上繪製的地理編碼位置](https://help.tableau.com/current/pro/desktop/zh-tw/custom_geocoding.htm)：若有 Tableau 無法辨識的資料，請從此處開始。
- [混合地理資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_customgeocode_ex_datablend.htm)：如果您有要與其他資料來源混合的地理位置資料，請從此處開始。

### 設定地理欄位的格式

- [指派地理角色](https://help.tableau.com/current/pro/desktop/zh-tw/maps_geographicroles.htm)：將地理資料匯入 Tableau 後，需要對該資料進行格式設定，以便在 Tableau 中使用。

## 另請參閱

[自己動手： 組建地圖檢視](https://help.tableau.com/current/pro/desktop/zh-tw/buildexamples_maps.htm)

[自訂地圖的外觀](https://help.tableau.com/current/pro/desktop/zh-tw/maps_options.htm)

[使用 Mapbox 地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_mapsources_mapbox.htm)

[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/pro/desktop/zh-tw/maps_mapsources_wms.htm)