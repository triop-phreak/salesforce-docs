---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c430f39b5f144c476e274bec2691c6401ff5432483e068c0f7da358472ba0d58
title: 在 Tableau 資料故事中使用表計算
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc2540768e122d4d28d8a00ecb4f8eeb63fd8ab237cbcc83170cbe3517a4d985
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau 資料故事中使用表計算

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

除用於建立表計算的度量之外，還可以將表計算用作 Tableau 資料故事中的度量。

1. 在「標記」卡中，按一下欄位右側開啟功能表，然後按一下「快速表計算」。  
      
    ![滑鼠右鍵按一下「標記」卡中的欄位開啟功能表。已選取「快速表計算」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_quick_tablecalc.png)

1. 建立表計算後，將其拖到“數據”窗格中的“度量”並重命名。  
      
    ![將計算從架子拖到數據窗格的動畫。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_tablecalc_1.gif)

1. 將您的原始度量（例如 Sales）拖回「列」櫃子，然後將您的新計算（例如 Sum of Sales）拖到工具提示中。您的可視化可保持不變，但現在可以存取新度量。  
      
    ![將度量拖到櫃子上的動畫。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_tablecalc_2.gif)

1. 移至儀表板，並將「資料故事」物件拖到儀表板上。建立故事時會出現這兩種度量。