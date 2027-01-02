---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52b12c08b467644896dd53277b6e2798b6631558c4447d21e6a5317cf134f1fb
title: 設定文字格式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_fonts_beta.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_fonts_beta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4dc973e4d05ee171feb3b7d925c58b8925a89e92104224714eb33c1dffc7380
description: Format text including fonts, alignment, tooltips, titles, and captions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 設定文字格式

選取恰當的字型可以讓您的視覺效果更加出色。不管是要變更字型大小、位置、色彩還是方向，Tableau 都能為文字提供了各種各樣的自訂選項。

在此層級進行格式設定變更時，所做變更只會應用於您正在處理的檢視。請參閱[在工作簿層級設定格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_workbook.htm)，以瞭解如何進行適用於工作簿中的每個檢視的變更。

若要存取工作表層級的格式設定，請選取 \[格式\] 功能表，然後選取要設定格式的檢視部分，如 \[字型\] 或 \[邊框\] 。

> [!TIP]
> 
> **提示**：此內容僅適用於設定文字格式。若需要操作文字內容，請參閱[字串函數](https://help.tableau.com//current/pro/desktop/zh-tw/functions_functions_string.htm "Tableau 說明中的字串函數連結")。

## 設定字型格式

若在 Tableau Server 或 Tableau Cloud 中工作，請選取格式，然後從功能表中選擇要設定格式的元素。可以選擇格式化單個標題、說明文字、圖例、篩選器和集合、熒光筆和參數。還可以在「格式」功能表中清除工作表格式設定。

若在 Tableau Desktop 中工作，請選取格式 > 字型。 \[設定字型格式\] 控制窗格將開啟。此控制窗格讓您能自訂檢視中的文字。

工作表

在工作表層級編輯字型會將您所做的變更應用於檢視中除 \[標頭\] 和 \[工具提示\] 欄位之外的所有文字欄位。

附註：Tableau 將 \[工作表\] 格式設定視為新的預設值，對任何其他欄位（例如標題、區或標頭）所做的任何變更將覆寫 \[工作表\] 格式。

![為工作表設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_worksheet.gif)

窗格

在此處調整字型將影響 Tableau 顯示視覺效果結果的窗格檢視。  
![為窗格設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_pane-.gif)  

標頭

選取此選項以調整檢視中標頭的字型。標頭顯示視覺效果中使用的維度。

![為標頭設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_header.gif)

工具提示

在此處調整字型會將變更應用於工具提示中的所有文字以及將游標懸停在檢視中的標記上時彈出的欄位。如果要對工具提示中的欄位進行更多控制，請參閱[設定文字格式](#Format_tooltips)。

![為工具提示設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_tooltip.gif)

標題

選取此格式設定選項可快速調整 \[標題\] 的外觀。有關詳情，請參閱[設定文字格式](#Format_titles,_captions,_and_legend_titles)。

![為標題設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_title.gif)

\[合計\] 窗格

在區層級調整合計的字型將變更小計和總計。有關設定合計的資訊，請參閱[在視覺效果中顯示合計](https://help.tableau.com/current/public/desktop/zh-tw/calculations_totals_grandtotal_turnon.htm)。

![為「總計」窗格設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_Total_pane.gif)

\[合計\] 標頭

在標頭處調整合計的字型將變更檢視中 \[合計\] 和 \[總計\] 標籤的外觀。

![為「總計」標頭設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_total_header.gif)

\[總計\] 窗格

選取此選項以調整檢視中總計結果的字型。

![為總值窗格設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_grandtotal_pane.gif)

\[總計\] 標頭

選取此選項以調整檢視中總計標籤的字型。

![為總值標頭設定字型格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_grandtotal_header.gif)

列和欄文字格式設定

如果列和欄架上都有維度，您可以透過 \[格式設定\] 窗格上的 \[列\] 和 \[欄\] 索引標籤獨立設定字型的格式。

![字型格式設定對話方塊，其中包含設定列和欄字型格式的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_fonts_rows_columns.png)

字型格式設定選項僅適用於選取的 \[標頭\] 、 \[合計\] 和 \[總計\] 。

## 設定文字對齊格式

Tableau 使用視覺最佳實踐來確定檢視中文字的對齊方式，但也可以自訂文字對齊方式。例如，您可以變更標題文字的方向，使其以水準（預設）方式顯示，而不是以垂直（向上）方式顯示。

若要設定文字對齊格式，請選取 \[設定格式\] \> \[對齊\] 開啟文字對齊窗格。

![設定字型對齊方式格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_alignment2.gif)  

對於每個文字區域，可以指定以下對齊選項：

**水準** - 控制文字是靠左對齊、靠右對齊還是居中對齊。

**垂直對齊** - 控制文字是靠上對齊、居中對齊還是靠下對齊。

**方向** - 旋轉文字，使其水準排列（預設）、自上而下排列（向上）或自下而上排列（向下）。

**換行** - 控制長的標題是換行到下一行還是縮短。它不控制視覺效果中的文字標記。

附註：如果儲存格不夠大，無法顯示多列文字，則啟用換行不會有明顯效果。如果出現這種情況，可以將遊標暫留在儲存格上，直至出現雙向箭頭，然後按一下並向下拖動以擴大儲存格。

在確定何時開始或結束分行符號時，Tableau 遵循區域標準。

## 設定工具提示的格式

工具提示是將指標暫留在檢視中的一個或多個標記上時出現的詳情。工具提示還提供一些便利工具，用於快速篩選或移除所選內容、選取具有相同值的標記或檢視基礎資料。可以編輯工具提示，使它同時包含靜態和動態文字。還可以修改在自動工具提示中包含的欄位。

**編輯工具提示：**

1. 選取 \[工作表\] \> \[工具提示\] 。工具提示是針對每個工作表指定的，可使用 \[編輯工具提示\] 對話方塊頂端的格式設定工具來設定其格式。使用該對話方塊頂端的 \[插入\] 功能表可新增動態文字，如欄位元值、工作表屬性等。
    
    ![編輯工具提示對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/richtext2.png)
2. 使用 \[編輯工具提示\] 對話方塊頂端的格式設定工具。
3. （可選）使用該對話方塊頂端的 \[插入\] 下拉清單可新增動態文字，如欄位值、工作表屬性等。
    
    使用 \[插入\] 功能表上的 \[所有欄位\] 選項可以新增檢視中使用的所有欄位名稱和值。插入 \[所有欄位\] 參數會隨檢視的變更而更新工具提示。您也可以使用 \[所有欄位\] 選項來排除欄位。
4. （可選）選取 \[包括命令按鈕\] 選項以在工具提示中顯示篩選和 \[檢視資料\] 選項。舉例來說，包括命令按鈕會在工具提示的底部新增 \[只保留\] 、 \[排除\] 和 \[檢視資料\] 按鈕。這些命令按鈕將在 Tableau Desktop 中提供，以及在將檢視發佈到 Web 時或在行動裝置上檢視檢視時提供。
5. （可選）選中 \[允許按類別選取\] 核取方塊，以透過按一下工具提示中的離散欄位來選取檢視中具有相同值的標記。有關詳情，請參閱[工具提示](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Tooltips)。

## 編輯工作表標題、說明和圖例標題

1. 執行以下操作之一：
    
    - 在 Tableau Server 或 Tableau Cloud 上，按兩下要變更的項目。
    - 在 Tableau Desktop 上，以右鍵按一下（在 Mac 上，Control+按一下）要變更的項，並選取 \[編輯 <項>\] ，例如， \[編輯標題\] 。
    - 在工作表中，將遊標暫留在標題上，按一下右側的下拉箭頭，並從上下文功能表中選取 \[編輯標題\] 或 \[編輯說明\]。
2. 在 \[編輯\] 對話方塊中，修改文字並設定字型、大小、樣式、色彩和對齊。使用 \[插入\] 功能表可新增動態文字，諸如工作表屬性和欄位值。按一下 \[**OK**\] （確定）。
    
    ![標示為「編輯標題」的對話方塊，其中包含工作表名稱的可編輯文字欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/title3.png)
    
    若要將標題重設為預設設定，請按一下 \[重設\]。