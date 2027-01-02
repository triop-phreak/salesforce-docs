---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b78f92a259122fa7e8a6fe609bddc54c3b6e09d27d200803689c2961ed06421e
title: 反白顯示工具列按鈕
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 010b70f7fd83ea3e8f6cb3cf04fa1265949686acc47dae78bf29d3bbe73860dc
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 反白顯示工具列按鈕

新增反白顯示動作的另一種方法是使用工具列中的反白顯示按鈕。類似於圖例反白顯示，工具列按鈕使您可以反白顯示檢視中的相關標記的集合，並且其作用與雙向反白顯示的作用相同。若要啟用反白顯示功能，可在工具列功能表中選取要反白顯示的欄位。下拉清單會顯示檢視中的有效欄位。然後在檢視中選取用來檢視相關資料的標記。

![從工具列存取的突出顯示功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlightaction10.png)

例如，下麵的檢視按 \[Region\] （區域）顯示 \[Sales\] （銷售額）與 \[Profit\] （利潤）的對比情況。如果為 \[Ship Mode\] （裝運模式）啟用反白顯示，則在選取某個標記時，所有透過該標記的裝運模式裝運的其他標記將反白顯示。在本範例中，可以快速檢視美國透過 Second Class 裝運的所有產品。

![熒光筆過去常常在視覺效果查看透過二等艙運輸的所有產品。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlightaction11.png)

透過工具列功能表還可以對 \[所有欄位\] 或 \[日期和時間\] 進行反白顯示。如果選取 \[所有欄位\] ，在確定相符記錄時，會考慮檢視中的所有欄位；如果選取 \[日期和時間\] ，會考慮檢視中的所有日期和時間欄位。

在 Tableau Desktop 使用 \[反白顯示\] 工具列按鈕時， \[動作\] 對話方塊中會建立一個動作。可修改該動作以建立更進階的反白顯示行為。有關編輯動作的詳情，請參閱[建立進階反白顯示動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_advanced.htm)。

最後，可以使用工具列按鈕停用整個工作簿或僅當前工作表的反白顯示。這些選項僅停用圖例反白顯示。它們不會停用手動反白顯示標記或使用螢光筆控制項的功能。

利用工具列按鈕關閉反白顯示時，反白顯示圖示會在圖例上處於隱藏狀態，並且 \[反白顯示選定項\] 功能表選項在圖例上下文功能表中顯示為灰色。

![停用工具列突出顯示的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlightaction12.png)