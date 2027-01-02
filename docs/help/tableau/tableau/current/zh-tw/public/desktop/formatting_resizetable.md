---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61e1bd871cf6f08b2d7fc22720390f2b5210196b55df725d0905e77a03bee1f6
title: 調整表和儲存格的大小
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83c18f7fd920e9eb9b79b27417e930c04af8568e5605c3ce0f75133b01b124ee
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 調整表和儲存格的大小

您可以變更構成表的列、欄和儲存格的大小。調整表大小的最佳方法取決於檢視類型以及要調整大小的表元件。

## 使用命令來調整列和欄的大小

1. 從 Tableau Desktop 的工作表中，選取格式 > 儲存格大小。  
    在 Tableau Cloud 或 Tableau Server 中的工作表中，展開「調整」功能表並選取儲存格大小。  
    ![適用於網絡適用選項的功能表。](https://help.tableau.com/current/public/desktop/zh-tw/Resources/Images/Formatting_web_fit_menu.png "展開的「調整」功能表，具有儲存格大小選項。")
2. 選取 \[增高\] 、 \[縮短\] 、 \[加寬\] 或 \[變窄\] 命令。若要快速應用這些命令，請參閱[調整列和欄大小的快速鍵 (Tableau Desktop)](https://help.tableau.com/current/public/desktop/zh-tw/shortcut.htm#Shortcuts_rows_columns)。

例如，在下面的檢視中，我們使用 \[加寬\] 和 \[增高\] 命令來提高檢視的可讀性。

![顯示按地區和季度細分的銷售資料的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cellsize1.png)

**附註：** 對於給定欄位，所有成員都具有相同寬度和相同高度。您無法調整單個欄位成員的大小。

## 手動調整列和欄的大小

手動調整列和欄標題或軸的寬度或高度大小：

1. 將游標放在標題或軸的垂直或水準邊框上。
2. 在看到大小調整游標 ![水平拖曳圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/symbol_horizdrag.png) 時，按一下並左右或上下拖動邊框。

![描繪如何拖放邊框至右邊或左邊，以手動調整資料欄大小的圖形。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_manual1.png)

**附註**：在 Web 編輯中，包含太多資料的資料表不會顯示調整大小游標。若要解決此問題並調整欄大小：篩選資料（例如右鍵按一下並僅保留單一值），根據需要調整欄大小，然後移除篩選器。

## 調整整個表的大小

透過在\[儲存格大小\]功能表上選取\[增大\] 或\[縮小\]，可以增大或減小整個表的大小。例如，若要在下面顯示的檢視中增大欄的寬度和列的高度，可以選取\[儲存格大小\] > \[增大\]。此選項將以視覺上適合的方式增大區的寬度和高度。請注意，在調整表的大小時，列標題的大小會水準增加。

## 調整儲存格的大小

可在 Tableau 中建立的任何表都具有作為其基本元件的儲存格。對於文字表，儲存格是您所需要的。儲存格是列和欄的交叉點，並且是顯示文字的地方。

不過，根據所構造的檢視，標識儲存格不是始終可能或者有用，例如，散佈圖就是這樣。

如果維度同時是 \[列\] 和 \[欄\] 架的內部欄位，則操作儲存格來改進資料檢視會十分有用。在這種情況下，您可在 \[設定格式\] \> \[儲存格大小\] 功能表中的兩種快捷方式中進行選取：

- 方形儲存格 — 調整檢視以使儲存格的縱橫比為 1:1。這會產生方形儲存格，這種儲存格對於熱度圖很有用。
- 文字儲存格 — 調整檢視以使儲存格的縱橫比為 3:1。這種儲存格對於文字表很有用。

例如，您可能會看到如下應用了 \[方形儲存格\] 和 \[文字儲存格\] 的文字表。文字儲存格會強制使用 3:1 的儲存格縱橫比，並組建易於閱讀的簡潔表。

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>方形儲存格</b></td><td><b>文字儲存格</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/cellsize4.png" alt="按區段和訂單年份顯示銷售額的資料表。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/cellsize6.png" alt="顯示各個細分市場和年份的銷售資料的資料表。"></td></tr></tbody></table>

透過在 \[設定格式\] \> \[儲存格大小\] 功能表中選取 \[方形儲存格\] ，可對下面顯示的熱度圖進行修改。這會強制使用 1:1 的儲存格縱橫比，並組建一個易於分析的簡潔表。也可以使用 \[標記\] 卡上的 \[尺寸\] 滑塊來調整每個標記的大小。

![顯示 2012 年至 2015 年各細分市場及季度銷售額的熱圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cellsize5.png)

變更儲存格大小後，可以使用 Ctrl+B 和 Ctrl+Shift+B 來減小或增加表的大小，同時保持儲存格縱橫比不變。在 Mac 上，鍵擊方式是 Command-B 和 Shift-Command-B。