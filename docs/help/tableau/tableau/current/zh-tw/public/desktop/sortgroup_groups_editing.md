---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2d5f326d52871825011e76613059b15883ed5dae8f6360f1f9859b9c397f5d3
title: 使用群組為檢視設定色彩
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 545ac1fe29066c2fc8b602e6463a07296028d383e708d7362199b0c679315d4a
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 使用群組為檢視設定色彩

除了更正資料錯誤和合併維度以外，您還可從視覺上判斷相關標記的分組，只需直接選取標記即可。如果使用的散佈圖或檢視沒有可供在定義群組時選取的標題，此方法尤其有用。

1. 按住鍵盤上的 Ctrl 或 Shift 鍵以選取檢視中的一個或多個標記。在 Mac 上，請使用 Shift 鍵。
2. 若要建立群組，請執行以下操作之一：
    
    - 如果是 Tableau Desktop，按一下工具列上的 「群組」按鈕，![回形針附件圖示和內容功能表圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc1.png)，或者以右鍵按一下並選取 「群組」。
    - 對於 Tableau Server 或 Tableau Cloud，按一下工具提示上的 \[群組\] 圖示。
    
    ![含兩組資料點的散點圖，一組位於左下角，一組位於右上角，並含突出顯示的附件圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc14.png)

所選標記將分成一組，而所有其他成員將合併到 \[Other\] 類別中。新的群組欄位將自動新增到 \[色彩\] 。有關使用 \[其他\] 對欄位進行分組的詳情，請參閱[包括其他群組](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_groups_creating.htm#Include)。

![顯示利潤和銷售額之間關係的散點圖，並按子類別細分。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc15.png)

**附註：** 如果 \[色彩\] 中已經存在欄位，則這些欄位將移到 \[詳細資料\] 中並將被群組欄位替換。

當您透過選取標記來建立群組時，這些標記可能表示多個維度。例如，可能有一個散佈圖顯示 \[Sales vs. \[Profit by Region\] （按區域列出的利潤）和 \[Sub-Category\] （子類）。在本例中，所選標記表示 \[Region\] （區域）和 \[Sub-Category\] （子類）維度的成員。當所選內容表示多個維度時，使用 \[群組\] 功能表可以在 \[所有維度\] 或特定維度上進行分組。

![含顯示附件選項的工具提示的散點圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc16.png)

在上例中，5 個所選標記表示地區和以下子類組合。

- West, Copiers（西部，影印機）
- West,Binders（西部，裝訂機）
- West, Accessories（西部，配件）
- East, Copiers（東部，影印機）
- Central, Copiers（中部，影印機）
- South, Art
- South, Envelopes
- South, Labels
- West, Envelopes
- West, Labels

以下各檢視顯示對 \[所有維度\] 、 \[子類\] 和 \[區域\] 上的這些度量進行分組的結果。

<table class="table--plain"><tbody><tr><th>所有維度</th><th>子類</th><th>區域</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/ad-hoc17.png" alt="顯示利潤和銷售額之間關係的散點圖，並按子類別細分。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/ad-hoc18.png" alt="含兩個資料叢集的散點圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/ad-hoc19.png" alt="直觀地表示利潤和銷售額之間相關性，並用色彩編碼區域區別的散點圖。"></td></tr><tr><td style="vertical-align: top;">這 5 個標記將合併在一起，而其餘標記將新增到 [Other] 類別中。</td><td style="vertical-align: top;">與三個子類中的任何一個關聯的所有標記都將合併在一起，而所有其他標記將新增到 [Other] 類別中。</td><td style="vertical-align: top;">與四個區域中關聯的所有標記都將合併在一起，而所有其他標記將新增到 [Other] 類別中。</td></tr></tbody></table>