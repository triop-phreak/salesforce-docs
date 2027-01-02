---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74d4590196dd3469e3aa8c8f700fd7a1b6f3f98024ed1f492b964d8f33aeb5df
title: 關閉自動更新以提升效能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4593e067d1bf186268180d616b70eb7b911c1d66388474af6804cd3689dbcd8b
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 關閉自動更新以提升效能

將欄位置於架上時，Tableau 會透過查詢資料來源來組建結果檢視。在建立涉及許多欄位的複雜資料檢視時，這些查詢可能會很耗時。若要提高效能，您可以在撰寫檢視時關閉自動更新，然後在完成後查詢資料來源。

## 工作表的自動更新

若要關閉工作表的更新，請按一下工具列的「暫停自動更新」按鈕 ![已選取自動查詢圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/autoqueries_selected.png)。也可以按鍵盤上的 F10（在 Mac 上按 Option-Command-0），開啟和關閉自動更新。

關閉自動更新時，只要按一下工具列的「執行更新」按鈕 ![重新整理圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/runquery.png) 或按 F9（Mac 為 Shift-Command-0）以更新檢視。

### 在自動更新關閉時識別無效狀態

自動更新停用時，可能會進入無效狀態。發生這種情況時，檢視的色彩會變淡，並且會停用無效命令。按一下工具列上的「執行更新」時，檢視和命令會再次變為可用。

例如，以下的檢視已停用自動更新。當我們將「Profit」的彙總從總和變更為平均值時，檢視的色彩將變淡，以表示目前檢視無效。

![將自動更新已關閉的檢視與將利潤彙總從總和變更為平均值後的相同檢視進行比較。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/manage_queries1.png)

## 篩選條件的自動更新

在變更篩選條件時，即使您關閉了工作表自動更新，Tableau 也會繼續查詢資料來源來更新檢視。在處理很大的資料集合時，這種連續的查詢動作可能會使效能降低，因此 Tableau 也會允許您選取暫停篩選條件的自動更新。如果暫停篩選條件的自動更新，您可以根據需要進行任意多次變更，而不必等待 Tableau 每次更新篩選條件。

若要暫停篩選條件的自動更新，請按一下工具列上「暫停自動更新」按鈕的下拉箭頭，並選取「自動更新篩選條件」以清除核取標記。

若要恢復篩選條件的自動更新，請按一下工具列上「暫停自動更新」按鈕的下拉箭頭，並再次選取「自動更新篩選條件」。您也可以按一下工具列上的「執行更新」![重新整理圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/runquery.png) 按鈕來隨時手動更新檢視。

## 自動更新如何影響儀表板窗格和故事

可基於每個檢視設定自動更新。這意味著您的儀表板窗格中有些檢視可以自動更新，而有些檢視不自動更新。類似地，您的本文中有些本文點可以自動更新，而有些本文點不自動更新。但當儀表板窗格或本文發佈到 Tableau Server 時，自動更新要麼不影響本文或儀表板窗格中的任何參與檢視，要麼影響所有檢視。