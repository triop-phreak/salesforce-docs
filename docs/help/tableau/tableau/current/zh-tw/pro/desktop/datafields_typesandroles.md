---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c30bd4e58adb1f5f9a9a4748c1bd3941d768e314272ee1d271f49739953cda1d
title: 維度和度量（藍色和綠色）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: addb56b6e97cd7bebd8cce7363900826c3ab1b932da9b619f7c1a1ae2ad6d6d4
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[跳至主要內容](#main-content)

# 維度和度量（藍色和綠色）

Tableau 會根據欄位所包含的資料類型，在「資料」窗格中將每個欄位識別為維度或度量。可以使用這些欄位來建置分析。

如需相關資源與影片，請參閱[維度和度量對比連續和離散變數](https://www.tableau.com/zh-tw/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089)。

## 關於資料欄位角色和類型

資料欄位由資料來源中的欄組成。每個欄位都會被自動指派一個資料類型（例如整數、字串或日期）和一個角色：離散維度或連續度量（或不太常見的是連續維度或離散度量）。

- _維度_會對資料進行分組或分段。維度通常包含定性值（例如名稱、日期或地理資料）。可以使用維度對資料進行分類。維度影響檢視中的詳細層級。
- _度量_會進行彙總。度量通常包含可以測量的數字、定量值。將度量拖曳到檢視中後，Tableau 會在欄位中套用彙總。
    - 若要詳細瞭分解合，請參閱[Tableau 中預定義彙總的清單](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_aggregation.htm#AggFuncs)和[Tableau 中的彙總函式](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_aggregate_create.htm)。

### 藍色欄位與綠色欄位

Tableau 在檢視中會以不同方式表示資料，取決於欄位是離散欄位還是連續欄位。_連續_和_離散_是數學術語。

- _連續_是指「形成一個完整的整體，沒有中斷」。這些欄位的色彩為綠色。將連續欄位放置在「列」或「欄」架上時，會在檢視中建立一個軸。
- _離散_意為「各自分開且不同」。這些欄位的色彩為藍色。將離散欄位放置在「列」或「欄」架上時，會在檢視中建立標頭。

### Tableau 中可能的欄位類型

此表顯示了檢視中四種不同類型欄位的範例。若要深入瞭解這些欄位類型之間的區別，請觀看[維度和度量與離散和連續](https://www.tableau.com/zh-tw/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089)訓練影片（3 分鐘）。

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>離散維度</td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/discrete_dim.png" alt="標有「產品名稱」的藍色按鈕"></td></tr><tr><td>連續維度*</td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/continuous_dim.png" alt="綠色連續維度秘訣。"></td></tr><tr><td>離散度量</td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/discrete_meas.png" alt="標有「SUM（利潤）」的藍色按鈕"></td></tr><tr><td>連續度量</td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/continuous_meas.png" alt="綠色連續測量秘訣。"></td></tr></tbody></table>

\*資料類型為字串或布林值的維度不能為連續維度。日期是最常見的連續維度。

### 辨識度量

欄位為度量時，視覺提示是檢視中欄位的執行個體 ("pill") 已與函數進行彙總。彙總會在欄位名稱之前指明，例如 `AVG([Age])`。

但是存在以下例外：

- 日期通常具有粒度指標，例如 `WEEK([Order Date])` 中的「週」，即使它們是維度。
- 維度有時可以與特定彙總（例如 CNT 或 ATTR）進行彙總，從而有效地將它們轉換為度量。
- 資料表計算是度量。它們會顯示一個三角圖示，可能有也可能沒有彙總： ![](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/field_tablecalc.png "帶有三角形圖示的綠色欄位指示器")
- 若整個檢視被分解，那麼根據定義，這些欄位都是維度。有關詳細資訊，請參閱[如何分解資料](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_aggregation.htm#DisAggData)。
- 若您使用的是多維資料來源，則欄位會在資料來源中進行彙總，但彙總不會顯示在膠囊上。
    - 使用多維資料集（多維）資料來源時，變更資料角色的選項會受到限制。在 Tableau Desktop 中，多維資料集僅在 Windows 上受支援。可以將某些度量從連續變更為離散，但一般來說，無法變更多維資料集資料來源中欄位的資料角色。有關詳細資訊，請參閱[多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm)。

> [!TIP]
> 
> **提示**：可以為欄位設定預設彙總以及其他屬性和設定。有關在資料窗格中自訂欄位的詳細資訊，請參閱：[在「資料」窗格中組織和自訂欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_dwfeatures.htm)、[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)和[使用「資料」窗格中的資料欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_understanddatawindow.htm)。

## 檢視中使用的連續和離散欄位的範例

有關在離散和連續之間轉換欄位的詳情，請參閱[在離散和連續之間轉換欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_convertdisctocont.htm)。

在左側的範例中，由於數量欄位為**連續**欄位，因此它會沿著檢視底部建立一個水平軸。綠色欄位和軸可幫助您瞭解其為連續欄位。

在右側的範例中，**數量**欄位為離散欄位。它會建立水平標頭，而不是軸。藍色欄位和水平標頭可幫助您瞭解其為離散欄位。

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;"><b>連續</b>數量欄位</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><b>離散</b>數量欄位</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/cont_disct_1.png" alt="銷售額與數量的折線圖。"></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/cont_disct_2.png" alt="按數量劃分的銷售額橫條圖。"></td></tr></tbody></table>

在兩個範例中， \[**Sales**\] （銷售額）欄位都設定為 \[**連續**\] 。它會建立一個垂直軸，因為它為連續欄位，並且位於「列」架上。若它位於「欄」架上，則軸將是水平的。SUM 彙總表示它是一個度量。

**數量**欄位名稱中沒有彙總函數，則表示它是一個維度。

## 檢視中的維度欄位

通常，將維度區域中的欄位新增至具有藍色背景的檢視時，它們為離散欄位。日期維度和數值維度可能為離散維度或連續維度，所有度量都可能為離散度量或連續度量。

將離散維度欄位拖曳至「列」或「欄」時，Tableau 會建立欄標題或列標題。

![含傢俱、辦公用品和技術列標題的類別維度](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dim_meas1.png)

將維度拖曳到列或欄後，可以將該欄位變更為度量。按一下該欄位，選擇「度量」，然後選取彙總。現在檢視包含連續軸，而不是欄標頭或列標頭，並且欄位為綠色：

![水平橫條圖，顯示三個類別計數的連續軸](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dim_meas2.png)

日期維度可能為離散維度或連續維度。包含字串或布林值的維度不能為連續維度。

Tableau 不會彙總維度。有關 Tableau 可執行的不同類型彙總的論述，請參閱[Tableau 中預定義彙總的清單](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_aggregation.htm#AggFuncs)。

在 Tableau 查詢中，檢視中的維度的 SQL 表示形式為 \[Group By\] 子句。

## 維度會對檢視中的詳細層級產生怎樣的影響

檢視中的詳細層級是指檢視中維度和度量資料的資料細微性。

將維度新增到列或欄時，檢視中標記的數量可能會增加。

若要瞭解為何新增維度會增加檢視中標記的數量，請執行以下操作：

1. 將 \[Segment\] （細分市場）拖到 \[欄\] 。
    
    Tableau 視窗底部的狀態列顯示檢視中現在有三個標記：
    
    ![資料來源索引標籤，顯示 3 個標記和一個 1 列 3 欄的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/add_dims1.png)
    
    這些標記包含預留位置文字 `Abc`，因為您此時只是在建置檢視的結構。
2. 將 \[Region\] （區域）拖到 \[欄\] 。
    
    現在有 12 個標記。 \[Segment\] （細分市場）中的三個值乘以 \[Region\] （區域）中的四個值，結果為 12。
3. 將 \[Ship Date\] （\[發貨日期\]）拖到 \[列\] 。
    
    現在總計為 57 個標記（三個細分市場乘以四個區域，再乘以五年，結果為 60，但三種可能的組合沒有資料）。
    
    我們可以繼續在列和欄中新增維度，這樣會看到標記的總數繼續增加。透過「標記」卡上的屬性（例如「色彩」或「大小」）對維度進行編碼可增加標記數量，而不會新增標頭。這種使用維度來決定標記細分的方式稱為設定_詳細資料層級_。
    
    將維度新增到 Tableau 中的以下任何位置會對詳細層級產生影響：
    
    ![在空的 Tableau 儀表板中突出顯示與 LOD 運算式相關的工具架和視覺效果部分。突出顯示的區域是頁面、列、行、圖面區域以及標記卡中的以下標記：色彩、大小、標籤、詳細資訊和路徑。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/calculations_lod_shelves.png)
4. 檢視現在包含 57 個單獨的 `Abc` 實例 — 檢視都是結構，沒有內容。將銷售額拖曳至文字以查看值。現在可以認為檢視是完整的：
    
    ![含逐年按細分市場和區域劃分的銷售額總和的文本表的Tableau 工作表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/add_dims2.png)

### 說明

- 有時，向檢視新增度量可以增加檢視中的標記數量。例如，銷售額位於列上時，標記數量為 57。但是，若也將利潤放置到列上，標記數量就會增加到 114。但這與變更檢視的詳細資料層級不同。
- 檢視中的標記數量並不總是與每個維度的成員數量相乘相同。標記數量可能較低的原因有多種。若要強制顯示每個可能的組合的標記，您可以顯示缺失值。有關如何顯示缺失值的詳細資訊，請參閱[顯示或隱藏缺少的值或空列和空欄](https://help.tableau.com/current/pro/desktop/zh-tw/missing_values.htm)。
    
    ![軸的內容功能表，其中包含僅保留、排除、隱藏、向下切入、格式化、旋轉標籤、顯示標題和顯示缺失值的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/add_dims3.png)

## 檢視中的度量欄位

將度量拖曳到檢視時，預設會對其進行彙總。彙總類型會根據檢視類型而變更。請始終檢查彙總，並在必要時進行變更。有關詳細資訊，請參閱[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)中的 \[變更預設彙總\] 。有關彙總的更多詳細資訊，請參閱[Tableau 中的資料彙總](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_aggregation.htm)。

將連續欄位從資料窗格拖曳至「列」或「欄」時，Tableau 會為該欄位建立一個連續軸。

![按傢俱、辦公用品和技術類別顯示銷售額的水平長條圖](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dim_meas3.png)

如果按一下欄位並將其變更為 \[離散\] ，值將變為列標題。

![按類別分列的離散銷售資料表](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dim_meas4.png)

Tableau 會繼續彙總欄位的值。即使欄位現在為離散，但它仍然是度量，而 Tableau 預設情況下會對度量進行彙總。

若 Tableau 將欄位錯誤地分類為維度或度量，您可以對其進行轉換並變更其角色。若度量不應該彙總（例如數字 ID），請將該欄位轉換為維度。

有關相關詳細資訊，請參閱[將量值轉換為維度](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_convertdimtomeas.htm)。

有關在離散和連續之間轉換欄位的詳情，請參閱[在離散和連續之間轉換欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_convertdisctocont.htm)。

## 連續和離散欄位如何變更檢視

_連續_和_離散_是數學術語。連續意指「構成一個不間斷的整體，沒有中斷」；離散意指「各自分離且不同」。

欄位可以是連續的，也可以是離散的。將綠色欄位拖曳到「欄」或「列」時，其值是連續的，Tableau 會建立一個軸。將藍色欄位拖曳到「欄」或「列」時，其值是離散的，Tableau 會建立欄或列標頭。

### 連續欄位生成軸

若欄位的值是可以相加、求平均值或以其他方式彙總的數字，則首次連線到資料來源時，它會作為度量欄位新增至「資料」窗格中。Tableau 假定這些值是連續的。

將連續欄位拖曳到「列」或「欄」時，Tableau 會顯示一個軸。軸是一個顯示最小值和最大值之間的值的度量線。尺規和類比溫度計是具有這種意義上的軸的實體物件範例。

儘管連續軸上有值標籤（下圖中的 0、0.5、...3.0），但資料標記不必與這些刻度標記對齊。例如，在此圖中，藍色橫條圖在水平軸上延伸到 6.940，而不是剛好 7.0。

![描繪 IMDb 平均分數的長條圖](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dim_meas5.png)

連續欄位的可能值的數量無法預計。舉例來說，如果有一個名為 \[Rating\] （評級）的欄位，並且初始值為 1、3、3.5、3.6 和 4，即五個離散值。但是，若您將「評級」引入「列」，則彙總值是第六個值 (3.02)，在將該欄位新增至檢視之前該值並不存在。若您隨後套用篩選器消除了兩個初始值，則平均值會變更為不同的值。然後您變更了彙總，...您就明白了。可能值的數量即使不是無限的，也是巨大的。

欄位包含數字這一事實並不自動表明這些值是連續的。郵遞區號是一個典型的範例：雖然它們通常完全由數字組成，但它們實際上是不應相加或求平均值的字串值。若 Tableau 將此類欄位作為度量指派給「資料」窗格，請將其拖曳到維度區域，以將其變更為維度。

### 離散欄位建立標題

若欄位包含非數字值，則會在「資料」窗格中將其識別為維度。Tableau 將值視為離散。

當您將離散欄位拖到 \[欄\] 或 \[列\] 上時，Tableau 會建立標題。離散欄位的單獨值將成為列或欄標題。

### 篩選器上的離散欄位與連續欄位

- 將離散維度欄位置放到「篩選器」架時，Tableau 會提示您選擇要在檢視中包含離散欄位的哪些成員。
    
    ![篩選器設定對話方塊中的「一般」索引標籤。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cont_disct4.png)
- 將 \[日期\] 欄位放在 \[篩選器\] 上時，結果可能為離散篩選器或連續篩選器。有關詳細資訊，請參閱[篩選日期](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#FilterDates)。
- 將連續度量置放在篩選器上時，Tableau 會首先提示您為篩選器選擇彙總。
- 當您將連續維度放在 \[篩選器\] （而不是 \[日期\] ）上時，Tableau 將提示您指定要如何對連續的值範圍進行篩選。

有關篩選各種類型的欄位的詳細資訊，請參閱[將維度、量值和日期欄位拖到「篩選條件」架](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#Drag)。

### 色彩上的離散欄位與連續欄位

將離散欄位拖放到「標記」卡中的「色彩」上時，Tableau 會使用類別調色盤，並為欄位的每個值指派一種色彩。

將連續欄位拖曳到「色彩」上時，Tableau 會使用具有連續色彩範圍的量化圖例。

有關調色盤的詳細資訊，請參閱[調色盤和效果](https://help.tableau.com/current/pro/desktop/zh-tw/viewparts_marks_markproperties_color.htm)。