---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44d51d85d82090d1ddd3c80725b76e1a0d303008200b66d94f1abcb65009e3f9
title: 資料類型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94f9ad752e259d5c60658f18d8eec823fda810a9b9d54c414ad083a282fd779c
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 資料類型

資料來源中的所有欄位都具有一種資料類型。資料類型反映了該欄位所存儲資訊的種類，例如整數 (410)、日期 (1/23/2025) 與字串 (「Belgium」)。欄位的資料類型在**「資料」**窗格中使用以下圖示之一標識。

## Tableau 中的資料類型圖示

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">圖示</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">資料類型</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/symbol_text.png" style="text-align: center;" alt="文字或字串值。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">文字（字串）值</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/symbol_date.png" style="text-align: center;" alt="日期值圖示。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日期值</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/symbol_datetime.png" alt="日期和時間值。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日期和時間值</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/symbol_number.png" style="text-align: center;" alt="數值。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">數字值（整數或小數）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/symbol_bool.png" style="text-align: center;" alt="布林值圖示 true。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">布林值（僅限關係資料來源）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/geoicon.png" style="text-align: center;" alt="地球圖示，表示地理角色已套用於欄位。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">地理值（用於地圖）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">影像角色（與影像連結 URL 一起使用）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="結構描述檢視器群組叢集圖示。"></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">叢集群組(用於 <a href="https://help.tableau.com/current/public/desktop/zh-tw/clustering.htm" target="_blank" class="xref">在資料中尋找叢集</a>）</td></tr></tbody></table>

您可以在 **\[資料來源\]** 頁面上或 **\[資料\]** 窗格中變更欄位的資料類型。

## 在 \[資料來源\] 頁面中變更欄位的資料類型

有時，Tableau 會不正確地解釋欄位的資料類型。例如，Tableau 可能會將包含日期的欄位解釋為整數資料類型，而不是日期資料類型。

您可以在 **\[資料來源\]** 頁面上變更曾經作為原始資料來源一部分的欄位（而不是在 Tableau 中建立的計算欄位）的資料類型。

1. 按一下欄位的資料類型圖示（如上表中所示）。
2. 從下拉清單中選取一種新資料類型：
    
    ![已選取字串和預設選項的資料類型下拉式清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datatype0.png)

**提示**：確保在建立擷取之前變更資料類型。否則，資料可能會不正確。舉例來說，如果 Tableau 將原始資料來源中的浮點欄位解釋為整數，並且您在變更欄位的資料類型之前建立擷取，則 Tableau 中組建的浮點欄位的部分精度將被截斷。

有關在 \[資料來源\] 頁面上變更資料類型的資訊，請參閱[「資料來源」頁面](https://help.tableau.com/current/public/desktop/zh-tw/environment_datasource_page.htm)。

## 在 \[資料\] 窗格中變更欄位的資料類型

若要在 \[資料\] 窗格中變更欄位的資料類型，請按一下欄位名稱左側的圖示，然後從下拉清單中選取一種新資料類型。

![下拉式功能表顯示欄位的資料類型，其中選取字串。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datatype2.png)

## 在檢視中變更欄位的資料類型

若要在檢視中變更欄位的資料類型，請在 \[資料\] 窗格中以右鍵按一下（在 Mac 中，Control + 按一下）欄位，選取 \[變更資料類型\] ，然後從下拉清單中選取相應資料類型。

![下拉式功能表，其中選取變更資料類型，並選取字串和預設子選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datatype1.png)

**附註：** 有時，資料庫中資料的精度比 Tableau 可以建模的精度更高。將這些值新增到檢視中時，狀態列的右側將顯示一個精度警告。請參閱[狀態列資訊](https://help.tableau.com/current/public/desktop/zh-tw/environment_workspace.htm#StatusBar)。

## 檔案中資料的混合資料類型

Microsoft Excel、Microsoft Access、或 CSV（逗號分隔值）檔案中的大多數列都包含相同資料類型（布林值、日期、數位或文字）的值。連線到該檔時，Tableau 會在 \[資料\] 窗格的相應區域中為每列建立一個欄位。日期和文字值為維度，數位為度量。

但是，您連線到的檔所包含的列可能具有混合資料類型，例如數位和文字或者數位和日期。連線到該檔時，混合值列將對應到 Tableau 中具有單一資料類型的欄位。因此，包含數字和日期的列可能會對應為數位資料類型（將其設為度量），或者可能會對應為日期資料類型（這種情況下 Tableau 將其視為維度）。

Tableau 按 Excel 資料來源中前 10,000 列和 CSV 資料來源中前 1,024 列的資料類型來確定如何將混合值欄對應為資料類型。舉例來說，如果前 10,000 列中大多數為文字值，那麼整個欄都對應為使用文字資料類型。

**附註：** 空儲存格也可以建立混合值列，因為它們的格式不同於文字、日期或數位。

當 Tableau 確定每個欄位的資料類型時，如果某個欄位中的值與該資料類型不相符，則 Tableau 會採用若干不同方式之一來處理欄位，具體情況視資料類型而定。例如，有時 Tableau 會用 Null 值填充那些欄位，如下表中所示：

| 對應的資料類型 | 欄位中其他資料類型的處理方式。 |
| --- | --- |
| 文字 | 將日期和數位視為文字。不組建 Null 值。 |
| 日期 | 將文字視為 Null 值。按照從 1/1/1900 開始的數位順序，將數位視為日期。 |
| 數字 | 將文字視為 Null 值。將日期視為從 1/1/1900 開始的天數。 |
| 布林值 | 將文字、日期和數位視為 Null。 |

如果在分析資料時使用基於混合值列的欄位遇到困難，則可以執行以下操作之一：

- 對基礎資料來源中的空儲存格設定格式，使它們與列的資料類型相相符。
- 建立一個不包含混合值的新列。