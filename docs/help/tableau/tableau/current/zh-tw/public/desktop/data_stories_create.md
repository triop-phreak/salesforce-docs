---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05c2a16b1e6cc4bc59d05fe459dcbc85deefba9a60a8cb46459d5c5508a2f661
title: 在儀表板中新增 Tableau Data Story
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfa9e9717461722900794b675925ab2223090afedf91da45f0fc5fbf9b8b3ad8
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在儀表板中新增 Tableau Data Story

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

[建立儀表板](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_create.htm)後，可以將 Data Story 物件添加到儀表板，以顯示使用自然語言編寫的可視化的見解。如今，Tableau 資料故事僅以英文編寫，並提供以下版本：Tableau Cloud、Tableau Server（版本 2023.1 及更高版本），以及 Tableau Desktop。建立 Data Stories 時沒有資料大小限制。但是，如果要分析大量資料，故事生成會在 45 秒後超時。建議將 Data Stories 與具有 1,000 個或更少資料點的可視化一起使用。

**附註：** Tableau Data Stories 會在快顯視窗中開啟，因此請務必允許快顯視窗。若使用全螢幕模式，則 Data Stories 可以在新的索引標籤中開啟。

1. 將 Data Story 物件拖到您的 Tableau 儀表板中。如果還沒有這樣做，請在儀表板中新增工作表，以使用 Tableau Data Stories。  
    ![在儀表板編輯窗格中找到帶有打開書本圖標的 Data Story 物件](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_story_object.png)
2. 在 \[Data Story\] 對話方塊中，首先選擇要寫入的工作表來設定您的故事。按一下**「下一步」**，Tableau 會將所有關聯的工作簿資料傳送到登入的 Tableau Cloud 或 Tableau Server 執行個體。  
    ![使用配備選項的窗格選擇要編寫的工作表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_story_configure_view.png)
3. 選擇要包含在故事中的維度和度量。  
    ![設定窗格，其中包含拖放要包含在故事中的維度和度量的選項](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_story_configure_field.png)
4. 選擇最能描述您資料的故事類型：  
    ![使用配備選項的窗格選擇最適合您資料的故事類型：離散、連續、整體百分比或散佈圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_story_configure_story.png)  
    離散最適合用於定性值，例如名稱或日期，例如條形圖或柱形圖。  
    連續最適合隨時間變化的定量值，例如在折線圖中繪製。  
    整體百分比最適合整體的比例，例如餅圖。  
    散佈圖最適合數值之間的關係，例如散佈圖。
5. 按一下 \[完成\]。

要通過按一下可視化上的不同部分篩選過濾您的 Data Story，請開啟可視化中的選單並按一下 \[當成篩選器使用\]。

生成故事後，按一下 Data Story 物件頂部的\[設定\]，以獲得可幫助您個性化和情境化故事的引導式體驗。有關詳情，請參閱[Tableau 資料故事的組態設定](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_configure_edit.htm)。  

**附註：**如果在 Tableau Data Story 中遇到不一致（例如，故事中的數字與可視化中的不同），這可能是由可視化設定方式所致。嘗試在不同的工作表上新建可視化，然後[使用隱藏的工作表](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_more_data.htm#Use)技術新增 Data Story，以發現潛在問題。