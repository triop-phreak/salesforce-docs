---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dceca4b1d1c2b76f2a272e2029829c8bf459d0d1ca442b165f032bb43e8cc0b
title: 建立簡單的計算欄位
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6349b709a7aa2c8b1fb9169769afcb154cf4b68df4ec0d5a0da97a0a64c1da0a
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立簡單的計算欄位

有時，您的資料來源不包含分析所需要的欄位（或欄）。例如，您的資料來源可能包含帶有 \[Sales\] （銷售額）和 \[Profit\] （利潤）值的欄位，但不包括帶有 \[Profit Ratio\] （利潤率）值的欄位。如果是這種情況，您可以使用 \[Sales\] （銷售額）和 \[Profit\] （利潤）欄位中的資料為 \[Profit Ratio\] （利潤率）建立一個計算欄位。

本主題說明如何使用範例建立簡單的計算欄位。

## 步驟 1：建立計算欄位

1. 在 Tableau 內的工作表中，選取 \[分析\] \> \[建立計算欄位\] 。
2. 在開啟的計算編輯器中，為此計算欄位指定一個名稱。在本範例中，該計算欄位名為**Profit Ratio（利潤率）**。

## 步驟 2：輸入公式

1. 在「計算編輯器」中輸入以公式：
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    公式使用函數、欄位和運算子的組合。要瞭解有關在 Tableau 中建立公式詳情，請參閱[在 Tableau 中編寫計算](https://help.tableau.com/current/public/desktop/zh-tw/functions_operators.htm)和[Tableau 中的函數](https://help.tableau.com/current/public/desktop/zh-tw/functions.htm)。
2. 完成後，按一下 **\[確定\]**。新的計算欄位將新增至「資料」窗格，並在資料類型圖示前面使用「=」表示這是一個計算欄位。

您現在可以在檢視中使用計算欄位。

## 檢查您的工作！觀看如何在動作過程中建立一個簡單的計算欄位：

## 另請參閱

[Tableau 中的計算入門](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_create.htm)

[在 Tableau 中編寫計算](https://help.tableau.com/current/public/desktop/zh-tw/functions_operators.htm)

[Tableau 中的函數](https://help.tableau.com/current/public/desktop/zh-tw/functions.htm)

[在 Tableau 中建立詳細層級運算式](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_lod.htm)

[使用表計算轉換值](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations.htm)