---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0629e5f1521f31c88418be8465b104c20e90224702a328a18bd784b0f2a6256
title: 參考線、區間、分佈和盒
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b0e05b3f368e17860efe4046e4aab225d44fee5a466e36a6454b3b6fee025d3
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 參考線、區間、分佈和盒

可以新增參考線、區間、分佈或盒狀圖來識別連續軸上的特定值、區域或範圍。例如，若要分析多種產品的月度銷售額，請包含平均銷售額的參考線以進行比較。

Tableau 支援在檢視中新增任意數量的參考線、區間、分佈和盒狀圖。

## 參考線、區間、分佈和盒的類型

您可以向檢視中的任何連續軸新增參考線、參考區間、參考分佈或（在 Tableau Desktop 中而不是在 Web 上）盒形圖。

- **參考線** — 可以在軸上的常數值或計算值位置新增參考線。計算值可基於指定的欄位。您也可以包括帶有參考線的置信區間。
    
    ![使用參考線顯示三個不同細分市場的銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reflines1.png)
- **參考區間** — 參考區間會在檢視中軸上兩個常數值或計算值之間的標記後方新增陰影區域。
    
    ![使用參考線顯示三個不同細分市場的銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reflines2.png)
- **參考分佈** — 參考分佈會新增陰影漸層來表示值沿著軸的分佈情況。分佈可以用百分比、百分位數、分位數（如本圖所示）或標準差來定義。
    
    ![使用參考線顯示三個不同細分市場的銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reflines3.png)
    
    參考分佈還可用於建立標靶圖。有關具體資訊，請參閱本文後面的[新增一個專案符號圖](#Add_Bullet_Graphs)。
- 盒狀圖 — 盒狀圖（也稱為盒鬚圖）是一種標準化圖形，用於描述值沿著軸的分佈情況。盒形圖顯示四分位元（也稱為鉸鏈）和須。Tableau 提供不同的盒狀圖樣式，其中包含針對鬚值位置和其他詳細資訊的設定選項。
    
    ![對比兩組資料的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/refline_boxplot_modern.png)

## 新增參考線

您可以向檢視中的任何連續軸新增參考線。

**新增參考線：**

1. 將 \[參考線\] 從 \[分析\] 窗格拖到檢視中。Tableau 將顯示可能的目標。選取範圍因項類型和目前檢視而異。
    
    舉一個簡單的例子，放置目的地區域將提供三個選項：
    
    ![拖放參考區間。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_bands_simple_drop_web.png)
    
    此檢視來自 Web 編輯工作階段。在 Tableau Desktop 中，過程是一樣的，但使用者介面看起來有點不同。術語資料表、窗格和儲存格定義項目的範圍：
    
    ![三個長條圖比較 2009 年和 2010 年三個地區的銷售額，顯示整個表格、每個窗格和每個儲存格的平均銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reflines_scope1.png)
    
    對於更複雜的檢視（例如，具有雙軸的檢視），Tableau 會顯示一個展開的置放目標區域：
    
    ![新增參考區間選項，其中包含資料表、窗格和儲存格類型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_lines_notsimple_drop_web.png)
    
    若將項目置放到標頭中的三個較大方塊之一，則會為檢視中的每個連續欄位新增單獨的參考線：
    
    ![隨時間變化的利潤和銷售折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_lines_we2.png)
    
    若將項目置放到與特定連續欄位對齊的下方方塊中，則會將參考線新增至該軸，其中包含指定範圍。
    
    將參考線置放到目標區域時，Tableau 會顯示一個對話方塊：
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本</b></td><td><b>Web 版本</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/addline2.png" style="text-align: center;" alt="包含編輯參考線、參考區間或參方塊選項的對話方塊。"></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/reference_lines_web3.png" alt="用於線、帶或分佈線的編輯線對話框機器人。"></p></td></tr></tbody></table>
2. 對話方塊頂端的參考線選項已選取。
3. 從 \[值\] 欄位中選取一個連續欄位用作參考線的基礎。您還可以選取參數。
    
    無法選取目前不在檢視中的連續欄位作為參考線的基礎。若要使用此類連續欄位，請執行以下操作：
    
    1. 將連續欄位從 \[資料\] 窗格拖到 \[標記\] 卡上的 \[詳細資料\] 目標。
    2. 如有必要，變更連續欄位的彙總。
        
        這不會變更檢視，但可讓您使用該連續欄位作為參考區間的基礎。
    3. 在檢視中按一下參考線，並選取編輯，以重新開啟編輯參考線對話方塊。
4. 選取一個彙總。顯示的彙總取決於選取的連續欄位：
    
    - **總計** — 在儲存格、窗格或整個檢視中所有值的彙總位置放置參考線。在計算平均值的加權平均值而不是平均值時，此選項特別有用。在使用自訂彙總進行計算時，此選項也很有用。總計使用完整資料計算，其行為與在 \[分析\] 功能表中選取一個總計選項相同。
    - **總和** — 在儲存格、窗格或整個檢視中所有值的總和位置放置參考線。
    - **常數** — 在軸上的指定值位置放置參考線。
    - **最小值** — 在最小值位置放置參考線。
    - **最大值** — 在最大值位置放置參考線。
    - **平均值** — 在軸上平均值位置放置參考線。
    - **中位數** — 在中位數值位置放置參考線。
5. 選取要如何標示線條：
    
    - **無** — 選取此選項可不顯示參考線的標籤。
    - **值** — 選取此選項可顯示與軸上參考線的值對應的標籤。
    - **計算** — 選取此選項可顯示作為參考線基礎的欄位的名稱以及執行的任何計算。
    - **自訂** — 選取此選項可在文字方塊中建立自訂標籤。可使用文字方塊右側的功能表插入值（如計算或值）。您也可以直接在框中鍵入文字，以便您可以建立一個值，如 `<Field Name> = <Value>`。
6. 選取想要的工具提示顯示方式。
    - **無** — 選取此選項可不顯示參考線的工具提示。
    - **自動** — 選取此選項可顯示參考線的預設工具提示。
    - **自訂** — 選取此選項可在工具提示中建立自訂標籤。可使用文字方塊右側的功能表插入值（如計算或值）。您也可以直接在框中鍵入文字，以便您可以建立一個值，如 `<Field Name> = <Value>`。
7. 指定是否顯示具有信賴區間的參考線、僅顯示參考線或僅顯示信賴區間。
    
    信賴區間分佈區間會將「母體平均數有 _n_% 的機會落在此範圍內」的區域顯示為陰影，其中 _n_ 是您在右側的下拉式清單中選取的值。您可以選取列出的數字值之一，或選取一個參數：
    
    ![包含各種平均值選項的下拉式功能表，包括 95。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_lines_web4.png)
    
    所選的值越高，區間就越寬。
8. 在 Tableau Desktop 中，您還可以指定線的格式設定選項。
    
    ![包含用於設定線條格式的選項的對話方塊，包括線條類型、色彩和粗細。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addline5.png)
9. 根據需要線上的上方和下方新增填充色。
    
    ![顯示使用 18 種色調（從深黑色到淺藍色）的調色盤填滿線條上方和下方選項的「格式線條」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addline6.png)
    
    顯示參考線和信賴區間時，信賴區間內的陰影會較深，且信賴區間外的陰影會較淺：
    
    ![顯示按地區劃分的網際網路使用中位數以及在置信水平上新增線條的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addline8.png)
    
    僅顯示信賴區間而不顯示參考線時，填滿色彩會被忽略。若稍後決定顯示參考線，則會套用設定。
10. 指定是否 \[為反白顯示或選定的資料點顯示重新計算的線\] 。有關詳情，請參閱[使用重新計算的線比較標記資料](https://help.tableau.com/current/public/desktop/zh-tw/data_explore_analyze_interact.htm#RecalcLines)。

## 新增參考區間

參考區間是位於檢視中的標記之後、軸上兩個常量或計算值之間的陰影區域。您可以向檢視中的任何連續軸新增參考區間。

**新增參考區間：**

1. 將 \[參考區間\] 從 \[分析\] 窗格拖到檢視中。Tableau 將顯示可能的目標。選取範圍因項類型和目前檢視而異。
    
    舉一個簡單的例子，放置目的地區域將提供三個選項：
    
    ![拖放參考區間。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_bands_simple_drop_web.png)
    
    術語資料表、窗格和儲存格定義項目的範圍：
    
    ![三個長條圖比較 2009 年和 2010 年三個地區的銷售額，顯示整個表格、每個窗格和每個儲存格的平均銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reflines_scope1.png)
    
    對於更複雜的檢視（例如，具有雙軸的檢視），Tableau 會顯示一個展開的置放目標區域，如下所示：
    
    ![新增參考區間選項，其中包含資料表、窗格和儲存格類型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_bands_notsimple_drop_web.png)
    
    若將項目置放到標頭中的三個較大方塊之一，則會為檢視中的每個連續欄位新增一組單獨的區間：
    
    ![消費者、企業和家庭辦公室的每月銷售預測。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_bands_web2.png)
    
    但是，若將項目置放到與特定欄位對齊的任何下方方塊中，則會將區間新增至其軸，其中包含指定範圍。
    
    將區間置放到目標區域時，Tableau 會顯示一個對話方塊：
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本</b></td><td><b>Web 版本</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/addband2.png" style="text-align: center;" alt="用於編輯圖表中的參考線、參考區間或參考方塊的對話方塊。"></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/reference_bands_web3.png" alt="用於編輯區間的表單，具有最小值和最大值選項，並且能夠重新計算所選資料的區間。"></p></td></tr></tbody></table>
2. 已經在對話方塊頂端選取了 \[區間\] 區域。
3. 在 \[值\] 欄位中選取兩個連續欄位用作參考區間的基礎。您也可以從下拉清單中選取參數。請勿在兩個區域中選取相同的連續欄位和彙總。
    
    無法選取目前不在檢視中的連續欄位作為參考區間的基礎。若要使用此類連續欄位，請執行以下操作：
    
    1. 將連續欄位從 \[資料\] 窗格拖到 \[標記\] 卡上的 \[詳細資料\] 目標。
    2. 如有必要，變更連續欄位的彙總。
        
        這不會變更檢視，但可讓您使用該連續欄位作為參考區間的基礎。
    3. 在檢視中按一下參考區間，並選取編輯，以重新開啟編輯區間對話方塊，並在值 (自)區域和值 (至)區域中分別選取一個連續欄位。
4. 為每個值選取一個計算。顯示的彙總取決於選取的連續欄位：
    
    - **總計** — 將區間延伸到位於儲存格、窗格或整個檢視中所有值的彙總位置的一個值。在計算平均值的加權平均值而不是平均值時，此選項特別有用。在使用自訂彙總進行計算時，此選項也很有用。總計使用完整資料計算，其行為與在 \[分析\] 功能表中選取一個總計選項相同。
    - **總和** — 將區間延伸到位於儲存格、窗格或整個檢視中所有值的總和位置的一個值。
    - **常數** — 將區間延伸到位於軸上指定值位置的一個值。
    - **最小值** — 將區間延伸到位於最小值位置的一個值。
    - **最大值** — 將區間延伸到位於最大值位置的一個值。
    - **平均值** — 將區間延伸到位於軸上平均值位置的一個值。
    - **中位數** — 將區間延伸到位於中位數值位置的一個值。
5. 選取要如何標示區間：
    
    - **無** — 選取此選項可不顯示參考區間的標籤。
    - **值** — 選取此選項可顯示與軸上區間的值對應的標籤。
    - **計算** — 選取此選項可顯示作為參考區間基礎的連續欄位的名稱以及執行的任何計算。
    - **自訂** — 選取此選項可在文字方塊中建立自訂標籤。可使用文字方塊右側的功能表插入值（如計算或值）。您也可以直接在框中鍵入文字，以便您可以建立一個值，如 `<Field Name> = <Value>`。
6. 選取想要的工具提示顯示方式。
    
    - **無** —選取此選項可不顯示參考區間的工具提示。
    - **自動** — 選取此選項可顯示參考區間的預設工具提示。
    - **自訂** — 選取此選項可在工具提示中建立自訂標籤。可使用文字方塊右側的功能表插入值（如計算或值）。您也可以直接在框中鍵入文字，以便您可以建立一個值，如 `<Field Name> = <Value>`。

1. 在 Tableau Desktop 中，您還可以指定區域的格式設定選項。可以用線標記兩個值，或者為區間選取陰影色彩。
    
    ![用於使用線條和背景色彩選項編輯區間的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addband8.png)
2. 指定是否 \[為反白顯示或選定的資料點顯示重新計算的線\] 。有關詳情，請參閱[使用重新計算的線比較標記資料](https://help.tableau.com/current/public/desktop/zh-tw/data_explore_analyze_interact.htm#RecalcLines)。

## 新增參考分佈

新增參考分佈時，可以指定一個、兩個或更多個值。使用一個值時，結果為一條線；使用兩個或更多值時，結果是一個、兩個或更多區間的集合。

**新增參考分佈：**

1. 將 \[分佈區間\] 從 \[分析\] 窗格拖到檢視中。Tableau 將顯示可能的目標。選取範圍因項類型和目前檢視而異。
2. 選取分佈的範圍。術語資料表、窗格和儲存格定義項目的範圍：
    
    ![三個長條圖比較 2009 年和 2010 年三個地區的銷售額，顯示整個表格、每個窗格和每個儲存格的平均銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reflines_scope1.png)
3. 選取將用於建立分佈的計算：
    
    - **百分比** — 將指定的百分比值之間的區間顯示為陰影。使用逗號來分隔兩個或更多百分比值（例如，`60, 80`），然後指定要為百分比使用哪個度量和彙總。
        
        ![顯示計算百分比 60%、80% 的對話方塊](/tableau/current/zh-tw/public/desktop/zh-tw/Img/distribution6.png)
    - **百分位數** — 將位於指定百分位數位置的區間顯示為陰影。從值下拉式清單中選取_輸入值_，然後輸入兩個或多個數值，並以逗號分隔（例如，`60,80` 或 `25, 50, 75`）。
    - **分位數** — 使用陰影和線條將檢視分為指定數量的動態磚。如果選取此計算，必須同時指定圖塊數（從 3 到 10，包括 3 和 10）。例如，若選取 3，Tableau 會呼叫一般分位數函數並要求 33.33 和 66.66 分位數，從而計算第一、第二和第三三分位數之間的邊界。然後，它將三個三分位數顯示為不同的陰影。
        
        Tableau 使用 R 標準中的估算類型 7 來計算分位數和百分位。
    - **標準差** — 放置線條和陰影，以表示高於和低於平均值的指定標準差數量。如果選取此選項，必須指定因數（標準差的數量）和對樣本還是總體進行計算。
4. 指定要如何標示分佈區間：
    
    - **無** — 選取此選項可不顯示分佈區間的標籤。
    - **值** — 選取此選項可顯示與軸上每個分佈區間的值對應的標籤。
    - **計算** — 選取此選項可顯示作為分佈區間基礎的連續欄位的名稱以及執行的任何計算。
    - **自訂** — 選取此選項可在文字方塊中建立自訂標籤。可使用文字方塊右側的功能表插入值（如計算或值）。您也可以直接在框中鍵入文字，以便您可以建立一個值，如 `<Field Name> = <Value>`。
5. 指定是否 \[為突出顯示或選定的資料點顯示重新計算的區間\] 。有關詳情，請參閱 Tableau Desktop 線上說明中的[使用重新計算的線比較標記資料](https://help.tableau.com/current/public/desktop/zh-tw/data_explore_analyze_interact.htm#RecalcLines)。

## 新增一個專案符號圖

參考分佈還可用來建立標靶圖。標靶圖是一種特殊形式的橫條圖，用於替代儀表板的儀器和計量器。標靶圖通常以定性的績效範圍（如差、滿意和好）來比較一個主度量與一個或多個其他度量。透過新增一個表示定性績效範圍的分佈和一條表示目標值的線，可以建立標靶圖。以下過程使用 \[智慧顯示\] 來簡化此流程。

1. 在 \[資料\] 窗格中選取一個或多個維度以及兩個度量。靶心圖將比較度量值。例如，「預算與實際」、「實際與目標」等等。按一下欄位時按住 Ctrl 鍵，可在資料窗格中選取多個欄位。若使用的是超級市場範例工作簿，則可以選取如下所示的欄位：
    
    ![Superstore 資料集中的維度和度量清單，其中選取了產品類別和子類別，以及利潤和銷售度和度量。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bulletgraph1web.png)
2. 按一下工具列上的 **\[智慧顯示\]** 。
    
    ![突出顯示「訂單日期」維度和「利潤」度量的資料窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/example6b_10.0.png)
3. 在 \[智慧顯示\] 區中，選取 **\[標靶圖\]** 。
    
    ![「顯示」窗格，其中包含多個可用的視覺效果類型選項。已選取靶心圖，文字顯示「對於靶心圖，嘗試 0 個或多個維度，或 2 個度量」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bulletgraph3_10.0.png)

Tableau 會新增一個定義為 \[詳細資料\] 上度量平均值的 60% 和 80% 的參考分佈。它還新增一條標記該度量的平均值的參考線。另一個度量放置在 \[列\] 架上。

![按類別和子類別顯示利潤的靶心圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bulletgraph4.png)

您可以編輯任何一項以變更其定義。例如，您可能需要在分佈區間值集中新增 100%，或在某個常量值處畫一條線。按一下分佈區間的外緣或參考線，然後選取編輯。

## 新增盒形圖

在 Tableau Desktop 中，但不是在 Web 上，您可以將盒形圖新增至連續軸。

使用盒狀圖（也稱為盒鬚圖）來顯示值沿軸的分佈情況。

盒子指明中間 50% 的資料（即資料分佈的中間兩個四分位點）。您可以設定線（稱為_鬚_）以顯示四分位元距 1.5 倍內的所有點（換言之，相鄰盒寬度 1.5 倍內的所有點），或顯示資料最大範圍處的所有點，如下圖所示：

![顯示按性別劃分的平均體重的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot1.png)

檢視中至少包含一個度量時，也可以從「顯示」窗格中使用盒狀圖：

![選取「建立盒狀圖」選項的「顯示」圖表網格選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot2.png)

有關 \[向我顯示\] 的資訊，請參閱[使用 \[顯示\] 啟動檢視](buildauto_showme.htm)。

**新增盒形圖：**

1. 以右鍵按一下（在 Mac 上，Control+按一下）定量軸，並選取 \[新增參考線\] 。
    
    ![圖表軸的內容功能表，其中包含用於編輯軸範圍、選取標記、同步軸、設定軸格式、顯示標題和新增參考線的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addline1.png)
2. 在 \[新增參考線、參考區間或參考箱\] 對話方塊中，選取 \[盒形圖\] 。
    
    ![包含新增線圖、帶狀圖、分佈圖或盒狀圖選項的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot3.png)
3. 在 \[繪圖選項\] 下，指定須的位置：
    
    - 1.5 倍四分位距內的資料 — 將鬚值放置在 1.5 倍四分位距的位置，即比相鄰盒寬度再多出 1.5 倍的位置。這也稱為 \[圖解盒形圖\] 。
    - 資料的最大範圍 — 將鬚值放置在分佈中最遠的資料點（標記）位置。這也稱為 \[骨骼盒形圖\] 。
4. 指定是否 \[隱藏基礎標記(異常值除外)\] ，即，是否隱藏除須範圍之外的所有標記。
5. 透過選取 \[樣式\] 、 \[填充\] 、 \[邊框\] 和 \[字型\] 設定繪圖的外觀。

### 盒形圖替代方案： \[智慧顯示\] 與新增參考線、參考區間或參考箱

使用「顯示」新增盒狀圖與使用「新增參考線」新增盒狀圖的差異在於，使用「顯示」時，盒狀圖為視覺效果，而使用「新增參考線、區間或盒」時，是將盒狀圖新增至現有視覺效果。例如，透過在「顯示」中選取圓形檢視，然後從「新增參考線」中新增盒狀圖，可以建立下列檢視：

![含橘色圓圈的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot4.png)

## 編輯現有參考線、參考區間和參考分佈

您可以編輯現有的線、區間或分佈。為此，請按一下參考線或區間的外緣，並選取編輯，以重新開啟該物件的編輯對話方塊。

![消費者銷售預測的折線圖，有用於調整或刪除最大值的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/reference_lines_web5.png)

## 移除參考線、參考區間或參考分佈

若要移除參考線、區間或分佈，請按一下參考線或區間的外緣，然後選取移除。您也可以將線或區間拖出檢視。