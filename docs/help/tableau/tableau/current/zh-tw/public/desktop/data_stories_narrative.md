---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 310a5110fedb7fbf9901d9cf788b1de00ccacce26ed529e948c00833952b2b92
title: 設定 Tableau 資料故事設定：記述
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41be1b211207ba75b8b1ccbb53f85c1911943ff0372d1bb92000d8a32ee99064
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 設定 Tableau 資料故事設定：記述

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

您可以自訂 Tableau 資料故事的記述設定。具體來說，您可以指定故事中分析細節的詳細程度和層級，並且可以新增您資料的特有術語。這些設定可幫助您編寫使用正確語言的故事，並為您的儀表板提供正確的詳細層級。

## 設定詳細程度

詳細程度可指定寫入故事中的長度和分析細節。如果您選擇高，那麼您的故事將具有更長的見解和更多的符合邏輯的分析。如果您選擇低，那麼您的故事會更簡潔，細節更少。

如果您允許檢視者變更詳細程度，則已發佈儀表板的檢視者可以在資料故事物件中變更詳細程度。如果較廣的對象使用您的儀表板，他們的檢視者想要區分故事的詳細層級，這就會有幫助。

## 設定向下切入

向下切入包括兩個維度，向下切入描述與儀表板的每個維度關聯的圖形。

假設您有一個儀表板，按產品類別列出每月銷售額。將您的故事設定為同時寫入「**時間」**和「**類別」**維度。在這種情況下，這個故事包括對每個類別的見解，該見解描述了它在時間維度中和跨**時間**維度的效能。

通過設定向下切入的最大數值，您可以控制故事中包含多少見解。向下切入見解也可按照指派給度量特性的含義進行排名。隨著向下切入次數的減少，效能最低的度量（被賦予不良含義的度量）將被消除。

## 新增維度詞彙

新增詞彙後，您可以定義每個度量和維度在故事中的標記和引用方式。

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)
2. 在儀表板中，按一下資料故事物件左上角的「設定」圖示。
3. 在「資料故事」對話方塊中，按一下「記述」索引標籤。
4. 展開維度以查看它將如何以單數和復數形式書寫。
5. 按一下「新增詞彙」為您的故事新增另一個變體用於描述您的維度。
6. 按一下「儲存」。

您的故事使用（隨機）您在撰寫有關維度時新增的詞彙。

## 管理度量標籤

與維度類似，您可以管理故事中用於度量的標籤。

1. 在「記述」索引標籤中，展開度量查看其標籤。
2. 輸入用於度量的新標籤。
3. 按一下「儲存」。