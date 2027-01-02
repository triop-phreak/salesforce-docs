---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1deefdc42442572ba06d9dc55fc5b65883625ac3f57faf3597d320254fcf8b2
title: 視覺化最佳做法
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a78b32569e96e23212e8ee5061c3073a2c0453f4fd59572e22398172befbeb85
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 視覺化最佳做法

視覺效果中的字型、色彩、網底、對齊方式、邊框和格線是分析以及您講述的故事的重要一部分。Tableau 產品的設計意圖是，使您能夠建立預設情況下使用視覺化最佳做法的美觀的視覺效果，而無需考慮像字型和色彩這樣的事情 - 除非您想考慮。

如果您真的想要自訂，則幾乎可以控制在工作表上看到的一切內容的外觀。本文概觀了在您自訂時要牢記心中的視覺化最佳做法和提示，涵蓋從理想的工作流到如何最大限度利用工具提示的一切內容。

## 從最大到最小的格式

變更工作的外觀時，請使用「最大到最小」的工作流程。首先在工作簿層級設定字型和標題的格式，然後移到工作表層級。儲存檢視的各個部分上次使用的設定格式。工作簿可能是用於設定變更格式的最大「容器」，先在該層級進行變更將為您節省時間。

![從巡覽工具列到「設定工作表格式」功能表的格式化路徑。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_workbook1.png)

有關詳情，請參閱[在工作簿層級設定格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_workbook.htm)、[在工作表層級設定格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_worksheet.htm)和[設定文字和數位元的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific.htm)。

## 有目的地變更色彩

如果您想要變更您的視覺效果所使用的色彩，則 Tableau 可使這項工作變得輕鬆：只需按一下 \[色彩\] 卡，然後按一下 \[編輯色彩\] 即可。例如，或許您想要強調一項重要的發現。您可以將中色與鮮豔的單一色彩搭配使用，以反白顯示想要讓 Viewer（檢視者）附註：的內容。如果想要相符您的公司品牌，您可以建立一個自訂的調色盤。有關步驟，請參閱[建立自訂色彩調色盤](https://help.tableau.com/current/public/desktop/zh-tw/formatting_create_custom_colors.htm)。

當您變更色彩時，請牢記下列最佳做法。

#### 離散欄位和分類調色盤

離散欄位是欄位值唯一的欄位。例如，客戶名稱。Tableau 會自動將離散欄位與_分類_調色盤關聯，分類調色盤中具有旨在相互區分但仍然也可作為整體在視覺效果中適當搭配的色彩。

![可使用「編輯色彩」視窗選取資料項目並套用調色盤。選取紫色。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/color4.png)

#### 變更單個欄位的色彩

選取分類調色盤之後，可以手動變更與特定欄位相關聯的色彩。

1. 從 \[編輯色彩\] 對話方塊，按兩下（在 Mac 上， 按住 Control + 按一下）\[選取資料項目\] 面板中的任意欄位。
2. 作業系統的調色盤將開啟，讓您為所選項目定義新的色彩。

#### 連續欄位和定量調色盤

對於連續欄位，欄位的值是整體（如一段時間的銷售額）的一部分。Tableau 會自動將這些欄位與_定量_調色盤關聯，在定量調色盤中，色彩的變化是連續的或在一定範圍內。如果欄位的值為正值，單一色彩範圍最佳：

![銷售總和圖例項目顯示藍色範圍，從 545 美元起的低端淺藍色到 105,643 美元結束的高端深藍色。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/color5.png)

如果既有正值也有負值，請選取雙色範圍：

![選取「自動調色盤」編輯利潤度量視窗的色彩。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/color6.png)

## 限制色彩

正確使用的色彩可以增強分析。太多的色彩可能會使您的使用者視覺疲勞並妨礙分析。在下圖中，堆積橫條圖代表行動電話訂閱，趨勢線是隨時間變化的 Internet 使用量。在第一個影像中， \[年\] 在 \[色彩\] 架上。請附註：，在所有其他色彩中挑出趨勢線是很難，而在只有兩種色彩的第二個影像中發現趨勢線很輕鬆。

![儀表板的色彩值太多。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_best_practice2.gif)  
按一下影像可重播。

## 使用優化連線可讀性的字型  

Tableau 字型中的字型旨在與資料視覺效果搭配，並且針對小字型易讀性進行了優化。預設情況下，Tableau 會使用它們。

![顯示在「字型」功能表中可供選擇的不同字型之功能表，其中突出顯示了 Tableau 字型系列。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_font_best_practices.png)

如果您需要使用不同的字型，請選取一個線上優化可讀性的欄位，例如：

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## 使用工具提示補充您的故事  

查看儀表板的使用者會憑直覺使用其滑鼠來瀏覽標記，這會顯示工具提示。對於大多數檢視，預設情況下會顯示工具提示，工具提示是補充您的資料故事的一種很好的方式。透過按一下 \[工作表\] \> \[工具提示\] ，可以自訂工具提示。

例如，以下是關於網站資料頁檢視的檢視工具提示：

![折線圖上的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/tooltip_best_practice1.jpg)

以下是一個範例，說明如何對上述工具提示進行重寫和格式設定，以反白顯示對檢視此檢視的人員重要的事項：

![折線圖上的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/tooltip_best_practice2.jpg)

您也可以重寫工具提示以講述一個小故事。例如，以下是有關義大利中的石油鑽井平台數的工具提示。

![折線圖上的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/tooltip_best_practice3.jpg)

在下面的範例中，工具提示被重寫為一個句子，關鍵元素以粗體顯示以吸引檢視者的注意力。

![折線圖上的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/tooltip_best_practice4.jpg)

## 考慮您的軸

預設情況下，Tableau 中的軸範圍將根據視覺效果中的資料自動進行調整。篩選和其他動作可能會變更軸範圍。如果您嘗試在兩個檢視之間建立特定比較，則變更軸範圍可能會使使用者難以進行分析。如果確實是這樣，則可以將軸設定為一個特定的固定範圍。有關如何執行此操作的步驟，請參閱[範例：使用不同軸範圍（統一、獨立、固定）](https://help.tableau.com/current/public/desktop/zh-tw/formatting_editaxes.htm#Examples)。

如果您正在處理範圍非常大的資料，則固定軸可能不實用。如果確實是這樣，請將格線新增到您的視覺效果中。當軸自動調整時，格線可以幫助使用者保持方向感。有關詳情，請參閱[設定線條格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_worksheet.htm#Format_lines_)。