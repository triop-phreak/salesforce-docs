---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa849decfb8ff3aeaa88aaa70b5de1746f4e9985b5c5170a91a419b62517501d
title: 顯示、隱藏和格式化標記標籤
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/annotations_marklabels_showhideworksheet.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/annotations_marklabels_showhideworksheet.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc06a0ba82b5a7551d7d1fc19daf94886b2e00082bbf04792660e1d3809fc3e3
description: Show, hide, and format mark labels to display field values directly on marks in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 顯示、隱藏和格式化標記標籤

可以向視覺效果中的標記新增標籤。標籤可以顯示該標記中已表示的資料，或者可以將其他欄位新增到「標記」卡上的「標籤」架中。

標籤與註釋並不完全相同（註釋更像是註解，而不是標籤）。有關註釋的更多資訊，請參閱[新增註解](https://help.tableau.com/current/public/desktop/zh-tw/annotations_annotations_add.htm)。

## 開啟或關閉標籤

要在視覺效果中顯示標記標籤，請執行以下動作之一：

- 在工具列中選取「標記標籤」按鈕 ![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/icon_label_text.png)
- 在「標記」卡上，選取「標籤」，然後選取「顯示標記標籤」。
- 將欄位拖到「標記」卡上的「標籤」架上。
    
    **附註**：若標記類型為文字（包括自動文字），「標籤」架可能會顯示**文字**，而不是**標籤**。  
    ![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/label_as_text.png)

要關閉標籤，請再次選取「標記標籤」按鈕或清除「顯示標記標籤」選項。

### 使用特定欄位作為標籤

若您沒有指定使用哪個欄位作為標籤，Tableau 將使用預設欄位。要將特定欄位設定為標籤，請將所需欄位拖到「標記」卡上的**「標籤」**架上。

## 變更顯示的標籤

預設情況下，除非標籤重疊，否則會標示所有標記。若附近有太多標記，重疊通常會難以辨認，但若您願意，可以開啟重疊。

在「標記」卡上，按一下**「標籤」**。核取允許標籤與其他標記重疊選項。

### 設定**要標示的標記**

**要標示的標記**區段可為顯示的標籤提供更細緻的設定。

並非所有選項在任何時候都可用。有些選項（例如列尾）僅在視覺效果的結構支援時才會顯示。對話方塊的外觀會有所不同，具體取決於您是否使用 Tableau Desktop 或在瀏覽器中進行 Web 編輯。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中的標籤選項：全部</td><td>Web 編輯中的標示選項：最小/最大值</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/label_options.png" alt=""></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/label_options_webeditmaxmin.png" alt=""></td></tr></tbody></table>

在「標記」卡上，按一下**「標示」**。選取選項： 

- **全部標記**。標示視覺效果中的全部標記。（預設）
- **最小/最大值**。僅標示視覺效果中欄位的最小值和最大值。此設定會出現其他選項：
    - 範圍：可以標示整個表格、每個窗格、每個儲存格或每列/每個圓形圖的最小值/最大值。
    - 欄位：設定使用哪個欄位的最小值/最大值。
    - 選項：可以選擇僅標示最小值或最大值，或兩者。
- **列尾**。標示所有列的結尾。若只想標示開頭或結尾，請使用其他選項。
- **選定標記**。在視覺效果中選取一個或多個標記時，會顯示標籤。
- **反白顯示的標記**。僅標示檢視中反白顯示的標記。反白顯示可以透過多種方式進行：
    - 選取圖例中的成員
    - 在視覺效果中選取一個或多個標記（這與「選定標記」選項的行為相同）
    - 使用熒光筆。有關如何使用螢光筆的詳情，請參閱[在上下文中反白顯示資料點](https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_highlighter.htm)。
- **最近的標記**。標示檢視中最近的標記。檢視中存在日期欄位時，可以標示與檢視中最近的日期或時間相對應的所有標記。與「最小/最大值」一樣，此設定有一個範圍選項。

### 顯示和隱藏個別標記標籤

您可能只想顯示個別標記的標籤，或隱藏特定的重疊標記標籤。

在視覺效果中，右鍵按一下要顯示或隱藏其標記標籤的標記，選取「標記標籤」，然後選取以下選項之一：

- 自動：選取此選項可開啟和關閉標籤，具體取決於檢視和標籤下拉式功能表中的設定。
- 始終顯示：選取此選項可顯示標記標籤。
- 從不顯示：選取此選項可隱藏標記標籤。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/label_marklabel_intheview.png)

顯示和隱藏標記僅指該特定標記。標記表示特定維度成員的交集。若在視覺效果中新增或移除維度，標記會發生變更，標籤設定也會重設。這也會影響基於成員變更的計算（如 TODAY()）建置的標記。

## 設定標記標籤的格式

有多種格式設定選項可幫助您調整標籤的外觀。可以自訂文字、調整字型屬性，並設定對齊方式。這些選項僅在 Tableau Desktop 中可用。

### 編輯標籤文字

**附註**：在編輯標籤文字之前，「標籤」架上必須有一個欄位。

1. 在「標記」卡上，按一下「標籤」。
2. 在開啟的對話方塊中的**「標籤外觀」**下，按一下**「文字」**旁邊的更多選項按鈕 \[![](https://help.tableau.com/tableau/current/zh-tw/public/desktop/zh-tw/Img/prep_moreoptions_icon.png)\]。
3. 編輯文字。
    - 可以在此文字編輯器中編輯字型和對齊方式的各個方面，但要取得更完整的選項，請使用「標籤」對話方塊本身（請參閱下面各節）。
    - 可以使用編輯器中的「插入」按鈕向標籤新增更多欄位，但只有新增到「標籤」架的欄位在該下拉式清單中可用。
4. 選取「確定」。

### 編輯標籤字型

1. 在「標記」卡上，按一下「標籤」。
2. 在開啟的對話方塊中的**「標籤外觀」**下，按一下**「字型」**下拉式清單。在此，您可以：
    - 選取字型、大小和強調。
    - 選取標籤的色彩：
        - 要選取特定的色彩，請從「選項」中按一下色彩。
        - 若要使標籤與其標記的色彩匹配，請按一下**「匹配標記色彩」**。
    - 透過移動功能表底部的滑塊來調整標籤的不透明度。

### 編輯標籤對齊方式

1. 在「標記」卡上，按一下「標籤」。
2. 在開啟的對話方塊中的**「標籤外觀」**下，按一下**「對齊方式」**下拉式清單。在此，您可以： 
    - 以水平方式對齊標籤（左、中、右）。
    - 變更文字的方向。
    - 以垂直方式對齊標籤（下、中、上）。
    - 將換行設定為自動、開啟或關閉。

#### 手動移動標記標籤

標籤出現後，可以將其拖動到新位置。例如，在堆疊橫條圖中，標記標籤自動置於每個條的中心。但是，可能需要錯開標籤，使較長的條不致發生重疊。

選取標記標籤，然後在不鬆開滑鼠按鈕的情況下，將標籤拖動到所需位置。

![線條圖上點的六個資料標籤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datalabels8.png)