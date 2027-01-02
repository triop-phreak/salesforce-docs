---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7939b49072dffbe6e4783ff73583e331f62d8eaf29100723ba860faf39ca50d7
title: 開始使用資料詮釋
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a907d0c477befaa1129eb327528e2e7de8a1e34bcde09683276be0fafd40185
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 開始使用資料詮釋

探索視覺效果中的標記時，在分析流程中使用「資料詮釋」。「資料指南」窗格開啟並根據當前選取（儀表板、工作表或標記）進行更新時，資料詮釋會自動執行。

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">使用資料詮釋功能</p><ul><li><a href="#RunExD" class="xref">在儀表板、工作表或標記上執行「資料詮釋」</a></li><li><a href="#Drill" class="xref">深入了解詮釋</a></li><li><a href="#ViewFields" class="xref">查看已分析欄位</a></li><li><a href="#TermsToKnow" class="xref">詮釋中的術語和概念</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-tw/explain_data_explanation_types.htm">詮釋類型</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">作者工作簿和控制存取</p><ul><li><a href="https://help.tableau.com/current/public/desktop/zh-tw/explain_data_requirements.htm" target="_blank">使用資料詮釋的要求和注意事項</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-tw/explain_data_control_access.htm" target="_blank">更改資料詮釋設定（僅限作者）</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-tw/explain_data_control_access.htm" class="xref">控制資料詮釋的存取</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-tw/explain_data_enable.htm" class="xref">停用或啟用站點的「資料詮釋」</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-tw/explain_data_explained.htm" class="xref">資料詮釋如何運作</a></li></ul></td></tr></tbody></table>

## 在儀表板、工作表或標記上執行「資料詮釋」

以下是在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中執行「資料詮釋」的基本步驟：

1. 在工作簿中開啟儀表板或工作簿。
2. 在檢視工具列中，選取「資料指南」 ![「資料指南」圖示](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_guide_icon.png) 開啟「資料指南」窗格。
3. 開啟儀表板，「資料詮釋」將分析它的異常值。  
      
    ![偵測到的異常值顯示在儀表板的「資料輔助」中](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_dg_dashboard.png)  
      
    如果在儀表板中選取一個工作表，「資料詮釋」會分析該工作表中的標記以查找異常值。  
      
    ![「資料詮釋」對所選工作表的詳細詮釋。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_dg_sheet.png)  
      
    如果在儀表板中選取一個標記，「資料詮釋」會特定分析該標記以利詮釋。  
      
    ![「資料詮釋」對所選標記的詳細詮釋。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_dg_mark.png)  
      
    按一下相應的詮釋時，詮釋的標記會在視覺效果中醒目提示。

或者，可以在視覺效果中選取一個標記，將游標暫留在該標記上。在工具提示功能表中，選取**「資料指南」** ![「資料指南」圖示](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_guide_icon.png)。  
  
![標記工具提示的圖像，其中選取了「資料指南」圖示](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_tooltip_dg2.png)

在 Tableau Public 中，選取工具提示功能表中的燈泡以執行「資料詮釋」。  
  
![按一下標記工具提示功能表中的燈泡圖示以執行「資料詮釋」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_tooltip_button.png)  
  
分析標記值的可能詮釋顯示在「資料指南」窗格中。選取不同的詮釋名稱以展開詳細資料並開始探索。

### 查看詮釋所需的詮釋資料權限

如果看到「偵測到的異常值」並有聯繫視覺效果所有者的附註，那是因為您需要獲得權限才能查看這些類型的詮釋。選取所有者姓名以使用其電子郵件地址前往其 Tableau 內容頁面。聯繫所有者，讓他們為您提供工作簿或檢視的「詮釋資料」權限。

如果您是工作簿的所有者，有關設定權限的詳細資訊，請參閱[控制誰可以使用「資料詮釋」，以及他們可以看到什麼](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_control_access.htm#Control)。

### 使用資料詮釋的小技巧

- 不能選取多個標記進行相互比較。
- 檢視必須包含使用 SUM、AVG、COUNT、COUNTD 或 AGG（導出欄位）彙總的標記。
- 當資料詮釋無法分析所選標記的類型時，會顯示訊息以說明原因。有關詳情，請參閱[無法使用資料詮釋的情況](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_requirements.htm#NotAvailable)。
- 分析的資料必須擷取自單一主要資料來源。「資料詮釋」功能不適用於混合或 Cube 資料來源。
- 當與「資料詮釋」一起使用時，有哪些特性使資料來源變得更加有趣，詳情請參閱[使用資料詮釋的要求和注意事項](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_requirements.htm)。

## 深入了解詮釋

1. 在「資料指南」窗格中，選取詮釋名稱以查看詳情。
    
    選取詮釋以展開或縮小詳情。
2. 滾動查看更多詮釋詳細資料。
3. 將滑鼠停在詮釋中的圖表上以查看更多不同資料點的詳細資料。選取\\「開啟」 ![開啟「檢視」圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_openviewicon.png) 圖示以查看視覺效果的更大版本。
    
    開啟檢視進行編輯的 Creator 或 Explorer，可以選取「開啟」 ![開啟「檢視」圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_openviewicon.png) 圖示，開啟視覺效果的新工作表並進一步探索資料。
    
    **附註**：具有編輯權限的 Creator 和 Explorer 也可以控制「資料詮釋」設定。有關詳情，請參閱[控制資料詮釋的存取](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_control_access.htm)。
4. 將滑鼠停在「說明」圖示上![「資料詮釋」說明圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_helpicon.png)查看說明工具提示以得到詳細說明。選取「說明」圖示 ![「資料詮釋」說明圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_helpicon.png) 保持工具提示開啟。選取**「深入瞭解」**連結開啟相關說明主題。

## 查看已分析欄位

1. [在儀表板、工作表或標記上執行「資料詮釋」](#RunExD)。
2. 在「資料指南」窗格中，在**「探索基礎值」**的下方，選取目標度量名稱。  
    ![詳細說明已分析標記的資料詮釋，其中突出顯示的文本描述了高於預期行程距離總和 8,800 的值。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_viewfields1.png)
3. 選取窗格底部的_欄位數_連結。  
    ![關於所分析標記的「資料詮釋」詳細資訊，其中醒目提示的文字為「23 個欄位中的 14 個」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/explaindata_viewfields2.png)

作者可以選擇打開「資料詮釋設定」來控制分析中包含哪些欄位。有關詳情，請參閱[變更用於統計分析的欄位](https://help.tableau.com/current/public/desktop/zh-tw/explain_data_lm_status.htm#IncludeExcludeFields)。

## 詮釋中的術語和概念

詮釋中經常出現以下術語和概念。使用「資料詮釋」的上下文來熟悉它們的含義會很有幫助。

什麼是標記？

標記是一個可選取的資料點，它總結了資料中的一些基礎記錄值。標記可以由單個記錄或集合在一起的多個記錄組成。Tableau 中的標記可以多種不同的方式顯示，例如線形、形狀、條形和儲存格文字。

Tableau 根據檢視中欄位的交集獲取構成標記的記錄。

**分析標記**是指儀表板或工作表中由「資料詮釋」分析的標記。

有關標記的詳情，請參閱[標記](https://help.tableau.com/current/pro/desktop/zh-tw/view_parts.htm#Marks)。

預期是什麼意思？

標記的預期值是視覺效果中基礎資料預期值範圍的中位數。預期範圍是統計模型為分析標記預測的第 15 個和第 85 個百分位數之間的數值範圍。Tableau 每次對選定標記執行統計分析時都會確定預期範圍。

如果期望值摘要指出標記_低於預期_或_高於預期_，表示彙總的標記值落在統計模型針對標記預測的標記值範圍之外。如果期望值摘要指出標記_稍低_或_稍高_於預期，或是_落在自然變異範圍中_，表示彙總的標記值落在預測標記值範圍內，但低於或高於中位數。

有關詳情，請參閱[什麼是預期範圍？](https://help.tableau.com/current/pro/desktop/zh-tw/explain_data_explained.htm#ExpectedRangeLM)。

什麼是維度和量值？

資料庫中的每列名稱都是一個欄位。例如，「產品名稱」和「銷售額」每個都是欄位。在 Tableau 中，對資料進行分類的「產品名稱」等欄位稱為維度；具有可量化資料的「銷售額」等欄位稱為量值。當將量值拖曳到檢視中時，Tableau 預設會彙總量值。

某些詮釋描述了基礎記錄值和這些值的彙總，可能如何影響分析標記的值。其他詮釋可能會提到分析標記跨維度的值分佈。

當在標記上執行「資料詮釋」時，分析會考量未顯示在檢視中資料來源的維度和量值。這些欄位稱為未可視化維度和未可視化量值。

有關維度和量值的詳情，請參閱[維度和量值](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm)。

什麼是匯總或彙總？

彙總是指加總值或總計值。每當將量值拖曳到列、行、「標記」卡選項或檢視上時，Tableau 都會自動彙總，例如 SUM 或 AVG。例如，量值顯示為 SUM (Sales) 或 AVG (Sales) 來指示如何彙總量值。

要使用「資料詮釋」，視覺效果必須使用以 SUM、AVG、COUNT、COUNTD 或 AGG 彙總的量值。

有關彙總的詳情，請參閱 [Tableau 中的資料彙總功能](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_aggregation.htm)。

什麼是記錄值？

記錄是資料庫表中的一列。列包含與每個欄位相對應的值。在此範例中，「類別」、「產品名稱」和「銷售額」都是欄位（或行）。「家具」、「落地燈」和 「$96」是值。

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">類別</td><td style="font-weight: bold;">產品名稱</td><td style="font-weight: bold;">銷售額</td></tr><tr><td>家具</td><td>落地燈</td><td>$96.00</td></tr></tbody></table>

什麼是分佈？

分佈是資料所有可能值（或區間）的清單。它還指出每個值出現的頻率（出現頻率）。