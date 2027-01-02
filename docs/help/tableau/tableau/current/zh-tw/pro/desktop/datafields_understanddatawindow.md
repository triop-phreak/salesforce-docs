---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30abbc810ce7f20e05fe4db56d76149d157cddc7d6b67fe42f56087834d50492
title: 使用「資料」窗格中的資料欄位
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 000ac43710b103c242f2eb7be0938e7173f03ad2f54d8468d639f15be0533211
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用「資料」窗格中的資料欄位

Tableau 會在工作區左側的「資料」窗格中顯示工作簿的資料來源連線和資料欄位。

**附註**：有關如何開始創建視覺化項的詳情，請參閱[入門](https://help.tableau.com/current/pro/desktop/zh-tw/gettingstarted_overview.htm)。有關可對 \[資料\] 窗格中的欄位進行自訂的多種方式的詳情，請參閱[在「資料」窗格中組織和自訂欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_dwfeatures.htm)以及[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)。

## \[資料\] 窗格的區域

連線到資料並建置資料來源後，連線和欄位會顯示在「資料」窗格中工作簿的左側。有關連接到資料的詳情，請參閱[連線到資料並準備資料](https://help.tableau.com/current/pro/desktop/zh-tw/data.htm)。

當前資料來源會顯示在 \[資料\] 窗格頂端。如果有多個連接，請按一下連接將其選中，並開始處理該資料。

透過將欄位從 \[資料\] 窗格新增到檢視中來組建視覺效果。有關詳情，請參閱[透過將欄位拖到檢視中來開始組建視覺效果](https://help.tableau.com/current/pro/desktop/zh-tw/buildmanual_dragging.htm)。

欄位可以按表（按資料來源表分組）或按資料夾（按資料夾分組）進行組織。每個資料表或資料夾的灰色線上方會顯示維度，下方則顯示度量。在某些情況下，表或資料夾可能只會包含維度，或僅包含開頭的度量。

- 如果導出欄位的所有輸入欄位都來自同一個表，則導出欄位會連同原始欄位一起列出。
- 集合會連同其原始欄位一起列在表中。
- 參數是工作簿的全域參數，會顯示在「參數」區域中。
- 不屬於特定資料表的欄位會顯示在資料表下方的「一般」區域中。其中包括：彙總計算、使用多表欄位的計算、度量名稱和度量值。
- 在 2024.2 及更高版本中：欄位名稱與檢視中使用的任何欄位無關聯時，它們會在「資料」窗格中以淺灰色文字顯示。您仍然可以在視覺效果中使用這些欄位進行分析，但非關聯欄位在分析中的評估方式與關聯欄位不同。若您正在[使用具有多事實關係的資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_mfr_multiple_base_tables.htm "連結到關於多事實關係資料模型的說明主題")，則可能會看到此行為。

當前選定資料來源中可用的欄位在 \[資料\] 窗格中的資料來源下面。可以在工作表中的「資料」窗格和「分析」窗格之間切換。有關 \[分析\] 窗格的詳情，請參閱[將進階分析套用於檢視（\[分析\] 窗格）](environ_workspace_analytics_pane.htm)。

![資料窗格，顯示工作簿的資料來源連線和資料欄位。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environ_data_pane_allfields.png)

「資料」窗格中來自單一表資料來源的欄位

「資料」窗格包含：

- **維度欄位** — 包含定性值（例如名稱、日期或地理資料）的欄位。您可以使用維度進行分類、分段以及揭示資料中的詳情。維度影響檢視中的詳細層級。維度的例子包括日期、客戶名稱和客戶細分市場。
- **度量欄位** — 包含數字定量值的欄位，可度量。您可以向度量應用計算以及對其進行彙總。將度量拖到檢視中時，Tableau（預設情況下）會向該度量應用一個彙總。度量的示例包括：銷售額、利潤、員工數、溫度、頻率。
    
    有關維度和度量的概念的詳情，請參閱[維度和度量（藍色和綠色）](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm)。
- **計算欄位** — 若完整資料不包含回答問題所需的所有欄位，則可以使用計算在 Tableau 中建立新欄位。這些欄位稱為計算欄位，並作為資料來源的一部分儲存。
    
    有關導出欄位的詳情，請參閱[使用計算建立自訂欄位](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields.htm)。
- **集** — 您定義的資料子集。集是基於現有維度和所指定的條件的自訂欄位。有關詳情，請參閱[建立集合](https://help.tableau.com/current/pro/desktop/zh-tw/sortgroup_sets_create.htm)。
    
    來自 MS Analysis Services 伺服器或 Teradata OLAP 連接器的命名集也顯示在 Tableau 的 \[資料\] 窗格的此區域中。您可與這些命名集進行交互，對話模式與您同 Tableau 中的其他自訂集交互的方式相同。
- **參數** — 可在公式中用作預留位置或取代計算欄位和篩選器中的常數值。有關詳情，請參閱[建立參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_create.htm)。

**附註：** 對於多維資料集資料來源，會在創建資料庫時將欄位顯式定義為維度或度量。對於關係資料來源，Tableau 將自動組織欄位。預設情況下，包含文字、日期或布林值的欄位是維度，而包含數值的欄位是度量。

預設情況下，資料來源中定義的欄位名稱會顯示在「資料」窗格中。您可以重命名欄位和成員名稱、創建分層結構，以及將欄位組織為群組和資料夾。有關詳情，請參閱[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)、[在「資料」窗格中組織和自訂欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_dwfeatures.htm)以及[建立階層](https://help.tableau.com/current/pro/desktop/zh-tw/qs_hierarchies.htm)。

## 欄成為檢視中的度量和維度欄位

資料來源包含欄位。對於您連接到的關係資料來源，欄位由表或檢視的欄確定。每個欄位都包含一個唯一的資料屬性，如客戶名稱、銷售總額、產品類型等。

對於多維資料集（多維）資料來源，欄位由多維資料集的維度和度量確定。在 Tableau 中，只支援 Windows 中的多維資料集資料來源。

下面是 Excel 工作表中的欄位的一個示例。

![範例資料。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/sample_data1.png)

在工作表中構建視覺化項時，這些欄以欄位的形式出現在 \[資料\] 窗格中。有關詳情，請參閱[\[資料\] 窗格的區域](#Areas)。

每個欄位都有一種資料類型（如果需要可以更改）和一個角色：離散維度、連續維度、離散度量或連續度量。有關詳情，請參閱[資料類型](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_datatypes.htm)以及[維度和度量（藍色和綠色）](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm)。

每個欄位還包括一些預設設定，例如預設彙總。有關詳情，請參閱[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)和[Tableau 中的資料彙總](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_aggregation.htm)。

## Tableau 自動創建的欄位

「資料」窗格還可以包含一些並非來自原始資料的欄位：度量名稱和度量值、記錄數、緯度和經度。

### \[度量名稱\] 和 \[度量值\]

- 「度量值」欄位包含從您的資料中收集到一個具有連續值的欄位中的所有度量。從 \[度量值\] 卡中拖出個別度量欄位，從檢視中將其刪除。
- 「度量名稱」欄位包含從您的資料中收集到一個具有離散值之欄位中的所有度量的名稱。

有關如何在視覺化項中使用度量值與度量名稱的詳情，請參閱[度量值與度量名稱](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_understanddatawindow_meavalues.htm)。

### 表計數

從 Tableau 2020.2 開始，資料來源中的每個表都具有「計數」欄位，其格式為 _NameofTable_(Count)。表計數欄位是自動產生的導出欄位。

表計數 = 每個表的記錄數量總和

若要查看表的計數，請將「計數」欄位拖曳至檢視中。若要查看所有資料表的計數，請選取每個資料表的「計數」欄位，然後在「顯示」中按一下「文字表」。  

您無法對表的「計數」欄位建置計算，而只能進行彙總。

### 記錄數量（2020.2 版之前）

若「記錄數」欄位在早期版本的 Tableau 視覺效果中使用，您可能會看到該欄位。

在 2020.2 版之前的 Tableau 中，「記錄數量」欄位是自動產生的導出欄位，會設定為數字 1。該數字與資料來源中的每一列關聯。將「記錄數」欄位新增至檢視中，即可顯示資料來源中所有列的總和計數（即記錄數）。您可以使用 \[記錄數\] 欄位來獲取各種維度值的快速計數。檢視記錄數可以說明您確定資料聯接是否按預期方式工作。

### 緯度和經度（產生）

Tableau 將欄位解譯為地理資料時，它會自動對資料進行地理編碼，並包含緯度（產生）和經度（產生）欄位。可以使用這些欄位來覆寫活動地圖中的資料。有關如何使用這些欄位的詳情以及在 Tableau 中構建地圖的最佳做法，請參閱[Tableau 中的地圖和地理位置資料分析](https://help.tableau.com/current/pro/desktop/zh-tw/maps.htm)、 [指派地理角色](https://help.tableau.com/current/pro/desktop/zh-tw/maps_geographicroles.htm)以及 [Tableau 支援用於構建地圖檢視的位置資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_data.htm)。

## 在 \[資料\] 窗格中執行常見工作

**若要選取資料來源連接進行分析**，請在 \[資料\] 窗格中按一下資料來源連接名稱。有關詳情，請參閱[巡覽資料窗格中的資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/multipleconnections_navigateconnections.htm)。

![顯示已連線資料來源的資料窗格。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environment_datapane_selectds.png)

若要檢視資料來源的內容功能表，請按一下頂端功能表中的「資料」，然後在清單中選取資料來源。有關詳情，請參閱[編輯資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/howto_connect.htm)。

若要在 \[資料\] 窗格中搜尋欄位，請按一下放大鏡圖示，然後在文字方塊中鍵入內容。有關更多詳情，請參閱[尋找欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_dwfeatures.htm#Find)。

若要檢視基礎資料，請按一下「資料」窗格頂端的「檢視資料」圖示。

![「檢視資料」圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/View_Data_Icon.png)

有關詳情，請參閱[檢視基礎資料](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_viewdata.htm)。

![「檢視資料」視窗，顯示檢視中的完整資料。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environ_workspace_datawindow2.png)

若 Tableau 將欄位錯誤地分類為維度或度量，您可以對其進行轉換並變更其角色。

**若要將度量轉換為維度**，請將度量拖曳到灰色線上方**「資料」**窗格中存在其他維度的位置。有關更多詳情，請參閱[將量值轉換為維度](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_convertdimtomeas.htm)。

## 變更資料欄位以適合您的需求

將欄位拖到檢視中時，它將具有某些預設設定和特徵。您可以自訂已經在檢視中的欄位（僅針對欄位的該執行個體）。或者，您也可以在「資料」窗格中變更其設定，讓欄位使用這些設定。

您可以控制欄位在檢視中的定義，具體情況取決於您想如何使用該欄位資料。

附註：若要在將欄位拖到檢視中之前更改其默認設定，請以右鍵按一下該欄位（在 Mac 上按住 Control 並按一下）。隨後您可以透過其上下文功能表編輯其設定和預設屬性。

有關可對 \[資料\] 窗格中的欄位進行自訂的多種方式的詳情，請參閱[在「資料」窗格中組織和自訂欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_dwfeatures.htm)以及[編輯欄位的預設設定](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm)。

## 關係資料與多維資料集資料

接下來顯示的是關聯式資料來源和多維資料集資料來源的「資料」窗格。請注意，這兩個資料來源的窗格看起來基本相同，欄位在其中都組織為維度與度量。但是，多維資料集資料來源包含維度的分層結構。例如，請注意，多維資料集的 \[資料\] 窗格中的 \[Employee\] （員工）維度包含分層成員，例如 \[Manager Name\] （經理名稱）和 \[Employee Dept\] （員工部門）。

關係資料來源沒有內置的分層結構。不過，關係資料來源通常具有帶固有分層結構的相關維度。例如，資料來源可能具有 \[Country\] 、 \[State\] 和 \[City\] 欄位。可以將這些欄位組合到一個名為 \[位置\] 的分層結構中。可以透過在 \[資料\] 窗格中拖放來組合關係分層結構。有關詳情，請參閱[建立階層](https://help.tableau.com/current/pro/desktop/zh-tw/qs_hierarchies.htm)。

**附註：** 在 Tableau 中，只支持 Windows 中的多維資料集（多維）資料來源。

![兩個並排的資料窗格。一個列出所有維度，另一個顯示分組的維度。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/schema4.png)

包含關係資料（左圖）與多維資料集資料（右圖）的 \[資料\] 窗格

透過按一下箭頭，可以展開或折疊關係和多維資料集的 \[資料\] 窗格中的分層結構。透過按一下 \[資料\] 窗格右上角的最小化按鈕 ![瞭解資料視窗圖示，由兩個箭頭表示，一個指向上方，另一個指向下方。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/datafields_understanddatawindow_relational1.png)，可以完全隱藏 \[資料\] 窗格。

有關多維資料集資料來源的資訊，請參閱[多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm)。