---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dc8b04df988d637f9a6f1920979779742e22e0d0064b85b64981d2a8a0e15e1
title: 為 Tableau 資料故事選擇正確的故事類型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d8a1c588a86849ab24fe0f7ded478f60e33270b6b495a7e05911a9ac4076fd5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 為 Tableau Desktop 資料故事選擇正確的故事類型

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

[在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)時，為資料選擇正確的故事類型很重要。您是否想要關於一段時間內趨勢的故事？或者您是否想要關於正在比較的兩個值的故事？為幫助您講述正確的故事，本主題會描述不同類型的故事，包括每種故事類型的範例。

## 連續

連續故事最適合分析一段時間內的趨勢或進展。

建立連續故事時，故事會包括有關效能、區段、波動率和趨勢線的內容。故事還會包括針對使用多個維度之故事的貢獻分析和相關性。要使用連續故事，您的工作表必須具有：

- 具有 1-10 個度量的 1 個維度
- 2 個維度和最多 3 個度量

以下範例為針對具有單個維度和多個度量之折線圖的連續故事：

![具有連續故事範例的三個折線圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_continuous.png)

## 離散

離散故事最適合比較值和瞭解每個值中資料的分佈。建立離散故事時，故事會包括有關資料分佈和分組或叢集的內容。故事還會包括針對使用多個維度之工作表的貢獻分析。

想要完成以下事項時，請考慮使用離散故事：

- 瞭解銷售報告中關鍵績效指標 (KPI) 的驅動因素。
- 在資料發現過程中快速識別和瞭解極端值。
- 識別在執行稽核時不容易在視覺中觀察到的趨勢。
- 針對地理分析立即發現複雜的可利用見解。
- 識別並指出關鍵關係，例如銷售額和利潤之間的關係。

要使用離散故事，您的工作表必須具有：

- 具有 1-10 個度量的 1 個維度
- 2 個維度和最多 3 個度量

以下範例為針對具有單個維度和兩個度量之橫條圖的離散故事：

![具有離散故事範例的橫條圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_discrete.png)

## 整體百分比

整個故事的百分比最適合圓形圖。要使用整個故事的百分比，您的工作表必須具有：

- 1 個維度
- 1 個度量

以下範例為使用具有單個維度和單個度量之圓形圖的整個故事的百分比：

![具有整個故事的百分比範例的圓形圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_percent.png)

## 散佈圖

散佈圖故事最適合瞭解兩個度量之間的關係。建立散佈圖故事時，故事會包括有關兩個度量之間的關係（回歸）的內容。故事還會包括有關資料中存在的群組（叢集）的內容。

想要完成以下事項時，請考慮使用散佈圖故事：

- 找出兩個度量之間的關係，以識別影響（回歸分析）。
- 識別和瞭解高於或低於已定義臨界值的極端值。
- 分析您的資料是如何分佈的。

要使用散佈圖故事，您的工作表必須具有：

- 1 個維度
- 2 或 3 個度量

**附註：**建立散佈圖故事時，選取的第一個度量會被視為自變數，第二個度量是因變數。

以下範例為散佈圖故事，該故事使用具有單個維度和兩個度量的散佈圖：

![具有散佈圖故事範例的散佈圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_scatter.png)