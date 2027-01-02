---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f270c133f53077e2fc97504b689a15e037c74c8fa0cdccd519d372247642c7e
title: 資料問答使用情況
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c22128f1fc3f4a1b6b59160cebc05ad7ecb034933b3511044de91bde8a8f38f
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[跳至主要內容](#main-content)

# 資料問答使用情況

**「資料問答」與「指標」的重要變更**

Tableau 「資料問答」與「指標」功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau AI 和 Tableau Pulse 如何重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-gpt)

「資料問答使用情況」檢視是一個預先建立的儀表板，允許網站或伺服器管理員查看和瞭解網站的資料問答使用模式和價值。管理員可以查看對資料問答參與度的增長情況，並可以監視內部訓練或推廣使用的結果。儀表板會突出顯示資料問答的主要使用者、資料來源和資料來源擁有者，以及一些標題價值指標。

![展示「資料問答」一段時間內使用和採用、使用者數量、查詢和資料來源的儀表板。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_ask_data_usage.png)

若要啟用資料問答，請參閱[為網站停用或啟用「資料問答」(Ask Data)](https://help.tableau.com/current/server-linux/zh-tw/ask_data_enable.htm)。

## 探索儀表板

「資料問答使用情況」檢視會提供整個網站上資料問答的相關資訊。可以使用以下指標來瞭解使用者參與度，並幫助推動在組織中採用自助服務分析。

![22 個使用者、177 個查詢和 930 個資料來源證明了「資料問答」的使用情況。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_ask_data_usage_top.png)

在儀表板頂部，三個標題指標會提供網站上資料問答的概觀。

- 資料問答的使用者數 - 會顯示網站上資料問答的使用者總數。
- 資料問答查詢數 - 會顯示網站上發出的資料問答查詢總數。
- 資料問答使用的資料來源數 - 會顯示資料問答使用的資料來源總數。

![兩個折線圖顯示不同使用者和不同資料來源擁有者隨時間的成長。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_ask_data_usage_middle.png)

在儀表板中間，兩個折線圖會顯示一段時間內資料問答的使用情況。

- 一段時間內的不同使用者 - 會顯示一段時間內資料問答使用者的不同數量。
- 一段時間內的不同資料來源擁有者 - 會顯示一段時間內資料來源擁有者的不同數量。

![三張條形圖展示了頂級資料使用者、資料來源和資料來源擁有者的資訊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_ask_data_usage_bottom.png)

在儀表板的底部，三個橫條圖會列出資料問答的主要使用者、主要資料來源和主要資料來源擁有者。

- 資料問答的主要使用者 - 會列出資料問答的主要使用者以及每位使用者發出的查詢總數。
- 資料問答的主要資料來源 - 會列出資料問答的主要資料來源以及為每個資料來源發出的查詢總數。
- 資料問答的主要資料來源擁有者 - 會列出資料問答的主要資料來源擁有者以及每位使用者擁有的資料來源總數。