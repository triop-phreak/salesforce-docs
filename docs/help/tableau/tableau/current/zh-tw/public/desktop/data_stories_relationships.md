---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d1e27b06aba9a5ba77dcd75999406700c96d305c09913a87d55d3bcc71687c6
title: 設定 Tableau 資料故事設定：關係
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02e1f6003ceafbd4980ae6e5864125c41d75964d10b1f0fe4d78e2d47dc160f5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 設定 Tableau 資料故事設定：關係

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

關係設定允許您在有多個度量的 Tableau 資料故事中指派度量之間的關係。要設定關係，您的故事必須具有一個維度和多個度量。更多資訊請參閱[在 Tableau Data Story 中建立自訂度量關係](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_relationship_story.htm)。

關係態有兩種類型：

- 實際與基準
- 當前/最近與上一個期間

如果想知道自己的表現是高於還是低於效能基準，例如在執行配額報告時，請使用實際值與基準。這種關係類型也有助於識別需要額外分析的資料點，因為它們明顯高於或低於您的基準。要使用實際與基準 ，則要比較的度量值必須具有相同的值類型。

如果要查看您的關鍵績效指標 (KPI) 是否隨時間增加、減少或保持一致時，請使用當前/最近與上一個期間。要使用當前/最近與上一個期間 ，則必須使用特定的故事類型。更多資訊，請參閱[為 Tableau Desktop 資料故事選擇正確的故事類型](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_story_types.htm)。

此外，還可以同時使用實際與基準以及當前/最近與上一個期間關係。可視化項中不屬於已設定關係的度量將在單獨的段落中進行介紹。

## 為連續或特定的故事建立實際與基準關係

當一個度量是其他度量的基準時，使用實際與基準關係。例如，您可以將實際銷售額與銷售目標進行比較，這樣您的故事就可以寫出關於您的表現是否超出目標的見解。如果使用這種類型的關係，故事會刪除不必要的內容並關注最重要的內容 - 將指標與其相關基准進行比較。

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)
2. 在儀表板中，按一下資料故事物件左上角的「設定」圖示。
3. 在 Data Story 對話方塊中，按一下「關係」索引標籤。
4. 核取實際與基準方塊。
5. 首先，請選取作為基準的度量。
6. 然後，選取要與基准進行比較的度量。
7. 按一下「儲存」。

## 建立當前/最近與上一個期間的關係

使用當前/最近與上一個期間的關係來比較兩個度量在一段時間內的效能。例如，可以比較兩種產品，看看哪個產品在去年產生的收入最多。

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)
2. 在儀表板中，按一下資料故事物件左上角的「設定」圖示。
3. 在 Data Story 對話方塊中，按一下「關係」索引標籤。
4. 核取當前/最近與上一個期間方塊。
5. 首先選取上一個期間的度量。
6. 然後，選取當前期間的度量。
7. 輸入您正在測量的時期的標籤，例如年份。
8. 選取要測量的期間數。
9. 按一下「儲存」。