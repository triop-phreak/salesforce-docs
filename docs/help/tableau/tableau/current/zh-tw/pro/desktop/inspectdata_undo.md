---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e33b5bda288f8adc78169129d2773185b180d6bda7abffeb637b02975fb7f9cc
title: 復原和重做
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6ffda73df3f1871a881593984cd2cd08272d43c52d32ed17edfa4421d133326
description: Use undo and redo to step through actions in Tableau Desktop and the web.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 復原和重做

您可以無限次數地復原和重做 Tableau Desktop 中的幾乎所有動作，以及 Tableau Cloud 和 Tableau Server 中的內容檢視和製作模式。例如，您可以快速返回之前檢視的工作表，也可以反覆還原您對正在編輯的資料來源所做的變更。

Tableau 會在結束之前，將復原和重做紀錄儲存在所有工作表中，但不會儲存不同工作階段之間的紀錄。

## 鍵盤快速鍵

要快速復原或重做變更，請使用以下鍵盤快捷鍵：

- 在 Windows 上，按下 Ctrl+Z 可復原，按 Ctrl+Y 則可重做。
- 在 macOS 上，按 Command+Z 可復原，按 Command+Shift+Z 則可重做。

## 復原和重做按鈕

在 Tableau Desktop、Tableau Cloud 和 Tableau Server 的左上角，您可以點擊「復原」和「重做」按鈕。

以下是這些按鈕在 Tableau Desktop 中的顯示方式：

![在編輯工具列中突出顯示「撤銷」和「重做」按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/undo_desktop.png)

以下則是在 Tableau Cloud 與 Tableau Server 中顯示的方式：

![水平橫條圖。突出顯示「撤銷」和「重做」按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/undo_browser.png)

如果瀏覽器視窗較窄，則按鈕會顯示如下：

![水平橫條圖。突出顯示使用箭頭表示的撤銷和重做按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/undo_browser_collapsed.png)

## 我看不到這些按鈕的工具列

那麼您還有幾項選擇。您可以使用上方的[鍵盤快捷鍵](#Keyboard)，或者執行以下操作：

- 如使用 Tableau Desktop，請依序選取「視窗」\>「顯示工具列」。
- 如需取得 Tableau Cloud 或 Tableau Server 的嵌入式檢視，請要求內容擁有者使用「工具列」[網址參數](https://help.tableau.com/current/pro/desktop/zh-tw/embed_list.htm)取消隱藏工具列。

接下來，請放膽在 Tableau 盡情做出所需變更，然後再靠復原和重做調整到您滿意為止吧！