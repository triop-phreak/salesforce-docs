---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 841219a202d942dab6cd6a6c79d6a78341df0de33450d5acfaa5613bb64bc89c
title: 設定 Tableau 資料故事：驅動因素
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88e102b01e7c7114736bedcfc2d1c6f6430baeccd0004dc58134d2599a2a8e31
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 設定 Tableau 資料故事：驅動因素

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

假設您的月銷售額顯著增加。是什麼推動了銷售額的增長？什麼可能會減損（抵消）這些增加的銷售額？在資料故事中設定驅動因素可以回答這些問題。

在資料故事中，驅動因素會對總價值做出貢獻。抵消因素會減損總價值。您會在離散和連續故事中找到有關驅動因素和抵消因素的見解。這些見解可讓您輕鬆準確地瞭解資料中發生了什麼以及原因。

## 設定維度驅動因素

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)。
2. 在儀表板中，按一下資料故事物件左上角的設定圖示。
3. 在資料故事對話方塊中，按一下驅動因素索引標籤。
4. 從維度驅動因素區段，選取對您的分析影響最大的驅動因素類型：  
    對於計數，設定貢獻者和抵消者的最大數量。  
    對於個別 %，設定描述個別貢獻者和抵消者的臨界值。  
    對於累積 %，設定根據貢獻者和抵消者的合計價值對其進行描述的臨界值。
5. 按一下儲存。

## 瞭解維度驅動因素類型

- 計數可指定故事中調用的實體（貢獻者和抵消者）數量。例如，使用計數可查看資料中的前三個貢獻者和抵消者。
- 個別 % 可設定臨界值，高於該臨界值的值將包含在您的故事中。例如，使用個別 % 可說明您只想描述佔總值超過 5% 的實體。
- 累積 % 可設定實體合計佔總價值的百分比臨界值。例如，使用累積 % 可說明您想描述貢獻佔總價值 90% 的實體。在此範例中，實體按數量級順序寫入，直到這些實體的累積價值佔總值的 90%。

## 使用從屬貢獻者

要使用從屬貢獻者，必須有第二個維度，而不是時間。使用從屬貢獻者時，描述的每個驅動因素也會有關於其從屬貢獻者的詳細資訊和驅動因素。例如，若要分析門店銷售額，從屬貢獻者將為部門內的一個類別。從屬貢獻者允許進行更深入的分析。但從屬貢獻者也可以包含大量資訊，以適合用於您故事中的一個句子。

## 設定指標驅動因素

對於由其他子類別度量組成的度量，驅動因素分析可以詮釋每個度量對頂層價值的影響。例如，物料成本和運營成本佔總成本的一部分。

要使用指標驅動因素，必須有多個度量用於指標分析。然後，可以指明每個度量之間的關係。

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)。
2. 在儀表板中，按一下資料故事物件左上角的設定圖示。
3. 在資料故事對話方塊中，按一下驅動因素索引標籤。
4. 從指標驅動因素區段，首先選擇作為另一個度量的子類別的度量。
5. 然後，選擇作為主要類別的度量。
6. 按一下儲存。

> [!TIP]
> 
> **提示：**詳細程度設定也適用於驅動因素。透過變更故事的詳細程度設定，可以調整撰寫見解的方式。若使用高詳細程度，將在括號中看到更多資訊。若使用低詳細程度，則會取得關於驅動因素的更簡潔的書面見解。有關詳細資訊，請參閱[設定 Tableau 資料故事設定：記述](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_narrative.htm)。

![按一下資料故事物件中的設定圖示、設定維度驅動因素、設定指標驅動因素和儲存的動畫。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_drivers.gif)