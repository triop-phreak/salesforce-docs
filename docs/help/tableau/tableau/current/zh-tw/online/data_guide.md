---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23a1e2dc6f7537b296455fcea3e75c68baaca224dd4e35ffc446b7e969c3f107
title: 使用資料指南探索儀表板
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_guide.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44ef358f9da255cf4cf242492a1c54942323b2985a544f75742b89c4e8554948
description: Use Data Guide to add author descriptions and surface insights about a dashboard for users.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用資料指南探索儀表板

您是否曾發現新的 Tableau 儀表板並想知道資料代表什麼或如何使用？或者，您是否曾經發佈過新的儀表板並希望包含有關如何使用儀表板的說明？

資料指南提供有關儀表板的有用資訊以及有關其背後的資料見解。儀表板 creator 可借助資料指南在儀表板中為終端使用者提供更多解釋性上下文，例如描述和資源連結。資料指南可自動顯示由[資料詮釋](https://help.tableau.com/current/pro/desktop/zh-tw/explain_data.htm)提供支援的見解，以幫助使用者查找異常值，並了解標記的詮釋。詮釋可視化（由資料詮釋提供支援）識別異常值度量及其背後的潛在關鍵驅動因素。

這些與上下文相關的詳細資訊有助於儀表板使用者更輕鬆瀏覽和使用新的儀表板，從而讓使用者更快地找到見解，相信他們正在查看正確的資料，為資料提供上下文，並建立對他們對可視化的理解的信心。

或者，若您有具有 Tableau+ 的 Tableau Cloud 站台，則可以使用 Tableau Agent 的 Dashboard Narrative 功能透過 AI 探索儀表板。有關更多資訊，請參閱[使用 Tableau Agent 建立 Dashboard Narrative（Beta 版）](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard-narratives.htm)。

## 以作者身分自訂資料指南

1. 在儀表板中，選擇編輯按鈕。
2. 在工具列中選擇「資料指南」。
3. 在「資料指南」窗格中，鍵入描述以幫助您的終端使用者了解儀表板的用途。
4. 選取新增連結，然後為連結文字和 URL 輸入描述性標籤。
5. 選擇確定。
6. 選取視覺效果（儀表板中的工作表）。「資料指南」會自動更新，因此您可以為儀表板中的每個視覺效果新增相關描述和其他資源。
7. 鍵入描述，並新增與可視化相關的連結。
8. 選擇確定。

> [!TIP]
> 
> **提示：**要使用「資料指南」編寫自訂替代文字以提高視覺效果的可存取性，請參閱[顯示更多文字並使其有幫助](https://help.tableau.com/v0.0/pro/desktop/zh-tw/accessibility_create_view.htm#show-more-text-and-make-it-helpful)。

## 作為儀表板使用者探索資料指南

1. 從儀表板中，在工具欄中選擇「資料指南」。
2. 閱讀儀表板的描述並探索儀表板作者提供的資源。
3. 展開此儀表板中的資料和檢測到的異常值，了解有關儀表板中使用的基礎資料的更多資訊。
4. 選取視覺效果（儀表板中的物件）。
5. 閱讀可視化項的描述並探索儀表板作者提供的資源。
6. 展開「資料摘要」和「偵測到的異常值」，深入瞭解有關該視覺效果中資料的更多資訊。
7. 選取一個標記（或多個標記），例如圖表上的條形或地圖上的區域，以查看下列內容的相關資訊：「此標記中的資料」和「套用的篩選器」。選取單個標記以查看其值可能的「詮釋」。  
      
    ![簡短的動畫展示按一下儀表板、視覺效果項或標記時「資料指南」如何顯示不同的資訊](/tableau/current/zh-tw/online/zh-tw/Img/data_guide_ovw.gif)

## 探索不同層級的資料指南

預設情況下，「資料指南」會在開啟工作簿時關閉。可以在工具列中開啟資料指南。在資料指南窗格的頂部可以看到您選取的儀表板或可視化項的名稱。作為儀表板作者，您可以為儀表板和組成儀表板的各個可視化編寫描述。

### 了解儀表板層級詳細資訊

在儀表板層級，資料指南可以：

- 顯示儀表板的名稱、作者和最新發佈日期。
- 包括儀表板作者編寫的描述和相關資源的連結，例如視訊或 wiki 頁面。
- 列出儀表板使用的資料來源以及有關資料的詳細資訊，例如使用了哪些維度和度量。
- 顯示儀表板中檢測到的由資料詮釋標識的異常值。有關詳情，請參閱[開始使用資料詮釋](https://help.tableau.com/current/online/zh-tw/explain_data_basics.htm)。  
      
    ![儀表板級別的資料指南窗格](/tableau/current/zh-tw/online/zh-tw/Img/data_guide_dashboard_level.png)

### 了解可視化級別詳細資訊

使用者選取特定視覺效果（儀表闆物件）時，資料指南可：

- 顯示可視化項的名稱。
- 包括儀表板作者編寫的描述和相關資源的連結，例如視訊或 wiki 頁面。
- 列出儀表板使用的資料來源，包括使用的維度和度量。
- 列出視覺效果中使用的已套用篩選器和資料，以便確定資料如何受到使用者互動的篩選器影響。僅顯示使用者可以變更的篩選條件。
- 包含視覺效果中使用的資料摘要，包括資料點的數量和排序詳情。
- 顯示由資料詮釋標識的可視化項中檢測到的異常值。有關詳情，請參閱[開始使用資料詮釋](https://help.tableau.com/current/online/zh-tw/explain_data_basics.htm)。  
      
    ![可視化層級的資料指南窗格](/tableau/current/zh-tw/online/zh-tw/Img/data_guide_viz_level.png)

### 了解標記級詳細資訊

使用者在地圖上選取一個（或多個）標記，例如區域時，資料指南可：

- 顯示標記名稱。
- 列出可視化項中使用的已套用篩選條件及資料，以便您了解包含的內容和排除的內容。
- 顯示由資料詮釋標識的可視化項中檢測到的異常值。有關詳情，請參閱[開始使用資料詮釋](https://help.tableau.com/current/online/zh-tw/explain_data_basics.htm)。
    
      
    ![標記層級的資料指南窗格](/tableau/current/zh-tw/online/zh-tw/Img/data_guide_mark_level.png)

### 取得 Tableau Pulse 指標建議

在 Tableau Cloud 中，使用者選取視覺效果時，資料指南會根據該視覺效果中使用的欄位顯示建議指標。使用者可以選取建議的指標以繼續在 Tableau Pulse 中進行設定。有關詳細資訊，請參閱[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)。

若沒有可以建議的欄位，但視覺效果使用的資料來源是已發佈資料來源，則使用者可以在 Tableau Pulse 中選取要連線的資料來源。若資料指南無法提供指標、欄位或資料來源建議，使用者仍然可以開啟 Tableau Pulse 從頭開始建立指標。

![顯示建議指標的資料指南窗格](/tableau/current/zh-tw/online/zh-tw/Img/pulse_data_guide_bootstrapping.png)

## 控制資料指南的可見性

預設情況下，「資料指南」會在開啟工作簿時關閉。開啟或關閉「資料指南」後，它會對此站台上所有工作簿保持此狀態。在 2023.1 及之後的版本中，站台管理員為所有使用者隱藏「資料指南」。這將從站台上所有工作簿的 Tableau 工具列中移除資料指南按鈕。要隱藏資料指南：

1. 在左側巡覽窗格中，選擇「設定」。
2. 從一般索引標籤，捲動到資料指南的可用性。
3. 選擇隱藏。
4. 選擇儲存。