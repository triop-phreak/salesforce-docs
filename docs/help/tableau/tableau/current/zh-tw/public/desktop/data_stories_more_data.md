---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4b439d17bcd5a109371587269b9fc50139617f8fcac4eb7a04d46f4dd465b63
title: 為您的 Tableau 資料故事新增更多資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46c633e1dfb223ba4ec2a81b35e12c9ce18d22867d61a4de86d6a890e5eeb914
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 為您的 Tableau 資料故事新增更多資料

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

資料故事目前支援具有兩個維度和一個度量的故事，或者一個維度和最多 10 個度量的故事。如果要想編寫不需要在儀表板中顯示的資料，請使用隱藏表來簡化儀表板。如果想在故事中新增兩個以上的維度，請串連維度或建立多個資料故事並將其堆疊。  
  

## 使用隱藏的工作表

如果有想要包含在 Tableau 資料故事中的資料，且不需要顯示驅動見解的所有資料，則可以使用隱藏的工作表將其他度量和維度引入您的故事中，而不會弄亂儀表板。  
  

1. 將資料故事物件拖到您的儀表板，查看可以在資料故事對話方塊中編寫哪些工作表。在此範例中，有兩個工作表可供編寫。  
      
    ![顯示兩個可用工作表的「資料故事」對話方塊：按國家/地區劃分的旅遊和隨時間變化的旅遊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_story_configure_view.png)

1. 導覽至左側菜單引入另一個資料來源，比如「人口」，選取「浮動」，並將該工作表拖到儀表板上。  
      
    ![顯示三個可用工作表的「資料故事」對話方塊：人口、按國家/地區劃分的旅遊和隨時間變化的旅遊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_hidden_3.png)

使用新發佈的資料來源更新資料故事對話方塊。  

1. 按一下進入「版面配置」，並將大小調整為 1 x 1 以隱藏工作表，但保留故事中的基礎資料。  
      
    ![選取了「浮動」的儀表板窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_hidden_1.1.png)

現在可以使用此隱藏表設定您的故事。  

**附註：**可能需要取消選取其他圖例元素以隱藏工作表。  

## 串連維度

如果您的資料包含三個維度和一個度量，且是「離散故事」，則可以透過建立計算欄位串連（連結在一起）其中兩個維度。  
  

1. 從您要在故事中使用的工作表中，按一下「分析」，並選取「建立計算欄位」。
2. 為該計算欄位命名，並使用以下公式建立您的計算，使用 + 號加入維度。  
    \[維度 1\] + \[維度 2\]  
      
    ![計算方塊中顯示「\[Population 0-14\]+\[Population 15-64\]」](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **提示：**將您的維度拖到「計算欄位」方塊中，並將其放入公式。  

1. 按一下「確定」。
2. 將您的新計算欄位拖到「詳細資料」窗格中，以便可以在您的資料事中存取。

## 堆疊多個資料故事

建立多個資料故事，並將其垂直或水平堆疊在儀表板上，以便編寫更多度量和維度。  

例如，如果要建立一個關於實際收入與基準收入的故事，則可以建立兩個不同的故事， 一個包含實際收入和第一個基準，另一個包含實際收入和第二個基準，並將其進行對比。