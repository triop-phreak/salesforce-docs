---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 552c9dc5200cde75d01a5fbcf33c1bd218911fb8756eea7cf584d92dbe52eb3e
title: 復原和重做
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91a3372842db5f8ceeb4ce47cd729003ef7d67bfd5db0c74c6ccc17242d85f0d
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

![在編輯工具列中突出顯示「撤銷」和「重做」按鈕。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/undo_desktop.png)

以下則是在 Tableau Cloud 與 Tableau Server 中顯示的方式：

![水平橫條圖。突出顯示「撤銷」和「重做」按鈕。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/undo_browser.png)

如果瀏覽器視窗較窄，則按鈕會顯示如下：

![水平橫條圖。突出顯示使用箭頭表示的撤銷和重做按鈕。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/undo_browser_collapsed.png)

## 我看不到這些按鈕的工具列

那麼您還有幾項選擇。您可以使用上方的[鍵盤快捷鍵](#Keyboard)，或者執行以下操作：

- 如使用 Tableau Desktop，請依序選取「視窗」\>「顯示工具列」。

接下來，請放膽在 Tableau 盡情做出所需變更，然後再靠復原和重做調整到您滿意為止吧！