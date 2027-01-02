---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d11bfb00cc9b9f80161f7709807ed7c2e41151c89f6b4174ab5b70213aa2ca64
title: 設定欄位和欄位標籤的格式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b74246f5ca6262bd9663974fde0ee4bdcbd6860d887660a8d753d6affcdd652
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 設定欄位和欄位標籤的格式

您可以設定檢視中特定欄位以及單獨欄位標籤的格式。以這種方式完成格式設定後，您的格式設定變更將僅限於檢視中顯示欄位的位置，或僅限於單獨的標籤。

## 設定欄位格式

在以下的檢視中， \[Month(Order Date)\] 欄位已設定了格式，因此標題使用藍色 Tableau Semibold 字型。請注意，這不會影響 Profit 軸上的標題值。

![為欄位選取藍色選項的色彩選擇器功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/field1.png)

**設定特定欄位的格式：**

1. 以右鍵按一下（在 Mac 上，Control + 按一下）該欄位並選取 \[設定格式\] 。
    
    ![含用於格式化「行」功能區上的欄位選項的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/field2.png)
    
    \[設定格式\] 窗格將開啟，顯示所選欄位的設定。
2. 在 \[設定格式\] 窗格中進行變更。
    
    對於離散欄位（例如 \[Region\] （區域）或 \[Customer Name\] （客戶名稱）），可以為區和標題區域指定字型和對齊方式屬性。對於連續欄位（如 \[Profit\] （利潤）或 \[Sales\] （銷售額）），可以為區和軸設定字型屬性並設定數位格式和刻度線色彩。有關其他軸選項的詳細資料，請參閱[編輯軸](https://help.tableau.com/current/public/desktop/zh-tw/formatting_editaxes.htm)。檢視會隨著變更而更新，以便您快速檢視檢視的色彩和格式。

## 設定欄位標籤格式

欄位標籤是指示用於建立檢視的資料欄位的列和欄標題。預設情況下，Tableau 會顯示欄位標籤，但是可以選取隱藏它們。當欄位標籤顯示時，它們會出現在檢視的三個不同部分中：列、欄和角落。下面的檢視顯示上述每個欄位標籤類型的範例。

![視覺效果中突出顯示的類別和區域/訂單日期欄位標籤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/field_label1.png)

您可以設定每個欄位標籤類型的字型、陰影、對齊方式和分隔符號的格式。

**設定特定欄位標籤的格式：**

1. 在檢視中以右鍵按一下（在 Mac 上，Control + 按一下）該欄位標籤，並選取 \[設定格式\] 。
2. 在 \[設定格式\] 窗格中，指定字型、陰影和對齊方式欄位標籤的設定。

**附註：** 列或欄架上有多個維度時，欄位標籤在表中彼此相鄰地顯示。每個欄位標籤都使用正斜杠與其他標籤分隔。在 \[設定格式\] 窗格中指定其他分隔符號。