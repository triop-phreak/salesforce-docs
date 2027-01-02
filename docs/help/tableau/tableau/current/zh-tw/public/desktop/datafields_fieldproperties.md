---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5494aeeb2b7e3444ea29700290ab6a388fb655ab49a1efef27c46ef65e346946
title: 編輯欄位的預設設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datafields_fieldproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datafields_fieldproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bc6a96d32876b947a1dc942c612003208e76ec65a335a84840fcaae9e2e0d2a
description: Edit default field settings like aggregation, number format, color, shape, and sort order.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 編輯欄位的預設設定

將欄位拖到架時，資料將在檢視中以標記來表示。欄位及其標記最初基於其預設設定進行顯示。您可以透過按一下欄位上的下拉箭頭來控制這些預設設定。

\[預設屬性\] 功能表包含彙總、註解、數位格式設定、色彩、形狀和合計（基於欄位類型）的預設設定。

## 為度量設定預設彙總

您可以為任何度量指定預設彙總。在檢視中首次對度量進行匯總時，都會自動使用預設彙總。

1. 在「資料」窗格中以右鍵按一下（在 Mac 上，Control+按一下）任意度量，並選取「預設屬性」\>「彙總」。
2. 在「彙總」清單中選取一個彙總。
    
    ![下拉式功能表顯示資料彙總選項，例如平均值、總和和計數。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/default_aggregation1.png)
    
    無論是在架中為欄位指定彙總，還是在 \[資料\] 窗格中指定預設彙總，都可從多種彙總中進行選取。若要瞭解每種彙總類型，請參閱[Tableau 中的資料彙總](https://help.tableau.com/current/public/desktop/zh-tw/calculations_aggregation.htm)。

## 為特定欄位新增預設註解

欄位可帶有對其進行說明的註解。註解顯示在 \[資料\] 窗格和 \[計算欄位\] 對話方塊中的工具提示中。欄位註解是在資料來源中提供更多資料上下文的一個好方法。構建供他人使用的工作簿時，註解尤其有用。

### 為欄位新增預設註解

1. 在 \[資料\] 窗格中以右鍵按一下（在 Mac 上，Control+按一下）一個欄位，並選取 \[預設屬性\] \> \[註解\] 。
2. 在隨後顯示的對話方塊中寫入註解。註解支援以 RTF 格式在工具提示中進行顯示。
    
    ![客戶名稱的編輯註解視窗，其中包含可編輯的文字欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/comment2.png)
3. 完成後，按一下 \[確定\]。
    
    現在，當您將游標暫留在 \[資料\] 窗格中的欄位上時，將會看到註解。
    
    ![遊標暫留在客戶名稱欄位上，顯示以下註解：客戶的名稱。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/comment3.png)

有各種功能可能會新增到欄位的註解中，例如關聯性資訊和表計算。所有這些資訊都顯示在一個統一的工具提示中。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/unified_tooltip.png "欄位的工具提示，其中包含有關關聯性、資料表計算和使用者註解的資訊")

## 設定預設數位格式

您可以為日期和數位欄位設定預設數位格式。例如，您可能需要使用美元符號和帶兩個小數位的數位來顯示 \[Sales\] 值。或者，您可能需要始終以百分比形式顯示 \[折扣\] 。

若要設定預設格式，請以右鍵按一下（在 Mac 上，Control+按一下）一個日期或數字欄位，並在 \[預設屬性\] 功能表中選取 \[日期格式\] 或 \[數位格式\] 。此時會開啟一個對話方塊，可以在其中指定預設格式。

![變更欄位的預設屬性。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/field_defaultnumberformat.gif)

## 設定預設色彩

在使用維度對檢視進行色彩編碼時，將為欄位的值指派預設色彩。色彩編碼將在使用同一資料來源的多個工作表之間共用，從而有助於產生一致的資料顯示。例如，如果將 \[Western\] 地區定義為綠色，則它將在工作簿中的所有其他檢視中自動顯示為綠色。若要為欄位設定預設色彩編碼，請在 \[資料\] 窗格中以右鍵按一下（在 Mac 上，Control+按一下）該欄位，並選取 \[預設屬性\] \> \[色彩\] 。

有關色彩屬性以及如何在 Tableau 中設定和自訂色彩的資訊，請參閱[調色盤和效果](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties_color.htm)。

## 設定預設形狀

使用維度對檢視進行形狀編碼時，會向欄位的值指派預設形狀。形狀編碼將在使用同一資料來源的多個工作表之間共用，以便產生一致的資料顯示。例如，如果您定義用方塊標記來表示傢俱產品，則在工作簿中的所有其他檢視中都會自動切換為方塊標記。

若要為欄位設定預設形狀編碼，請在 \[資料\] 窗格中以右鍵按一下（在 Mac 上，Control+按一下）該欄位，並選取 \[預設屬性\] \> \[形狀\] 。

## 為分類欄位中的值設定預設排序順序

您可以為分類欄位中的值設定預設排序，以便每次在檢視中使用該欄位時，都會對其值正確排序。例如，假定您有一個 \[Order Priority\] 欄位，其中包含值 \[High\] 、 \[Medium\] 和 \[Low\] 。將這些值放到檢視中時，預設情況下這些值將按 \[High\] 、 \[Low\] 、 \[Medium\] 的順序列出，因為它們是按字母順序顯示的。可以設定一個預設排序，以便這些值始終以正確的順序列出。

若要設定預設排序順序，請以右鍵按一下（在 Mac 上，Control+按一下）一個維度，並選取 \[預設屬性\] > \[排序\] 。然後，使用排序對話方塊指定一種排序。

**附註：**預設排序順序還會控制檢視內篩選器中欄位值的列出方式。

## 此區段的其他文章