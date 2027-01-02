---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d1cb7afd003dc08066b924911ab710343ce4cf8920e73087fe71c780ebf288f
title: 在 Tableau Data Story 中建立自訂度量關係
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8239a4d9da4c912cb30ea6ecbaa86d0f9470e36daa1f5d36ed5e9fe4a17f524f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau Data Story 中建立自訂度量關係

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

可以在 Tableau Data Story 中建立關係故事，以查看資料與另一組資料的比較情況。要構建關係故事，必須至少有兩個度量和一個維度。要比較的資料通常分組為一列資料，名稱為“年”或“月”，其值如“2022”或“三月”。

可以[建立簡單計算欄位](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_formulas.htm)，以區分「2022」和「2021」（或 March 和 February），以便比較關係故事中的兩個時間段。  
  

1. 從 Data Story 中要使用的工作表開始。
2. 按一下「分析」，然後選取「建立計算欄位」。
3. 建立計算欄位，例如「當前期間」。  
      
    ![計算欄位如下： If DATETRUNC ('year', \[Year\])= {MAX(DATETRUNC('year', \[Year\]))} THEN \[Number of Records\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **提示：**按照此處顯示的計算欄位結構，但使用您自己的維度或度量名稱（橙色文本）替換。  

1. 建立計算欄位，例如「上一期間」。  
      
    ![計算欄位如下： If DATETRUNC ('year', \[Year\])= DATEADD('year', -1, {MAX(DATETRUNC('year', \[Year\]))}) THEN \[Number of Records\] END](Img/data_stories_calcfield_previous.png)

1. 將新度量拖到「詳細」標記上。
2. 在儀表板中，按一下故事並在 Data Story 中新增兩個度量。  
      
    ![在包含可用維度和度量的「欄位」索引標籤中開啟 Data Story 對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_calcfield_addnew.png)

1. 在儀表板中，按一下資料故事物件左上角的「設定」圖示。
2. 在 Data Story 對話方塊中，按一下「關係」索引標籤。
3. 使用兩個自訂度量設定關係故事。  
      
    ![在「關係」索引標籤中開啟 Data Story 設定對話方塊。已核取「當前/最近 vs 上一期間」方塊。相關的度量是 SUM(Previous Period) 和 SUM(Current Period)。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_set_relationship.png)

1. 按一下「儲存」。

您的故事現在編寫了比較自訂度量的語句。