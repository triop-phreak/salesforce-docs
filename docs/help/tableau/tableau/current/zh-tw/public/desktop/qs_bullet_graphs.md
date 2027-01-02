---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e4b82c51db1f1f836762dc765d3247b0fdf3bdca39399e8c70773851cd538a6
title: 快速開始：項目符號圖表
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5da07aea5b37af0a15eeb4e97e45f7de448fb13bdeab52f1181f70587c838741
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建標靶圖

標靶圖是一種特殊形式的橫條圖，用於替代儀表板的儀器和計量器。項目符號圖表在比較主度量與一個或多個其他度量的效能時十分有用。它由一個形成條形的度量和以帶有分佈區間的參考線表示的第二個度量組成。有關如何構建或閱讀項目符號圖表的詳情，請參閱 Tableau 網站上的[項目符號圖表](https://www.tableau.com/zh-tw/chart/what-is-bullet-graph)。以下是一張顯示入境旅遊與出境旅遊比較的單一項目符號圖表。

項目符號圖表的基本組件如下所示：

- **標記類型**：條形（或自動）
- **欄架**：第一個度量
- **列架**：維度
- **詳情**和**有分佈區間的參考線**：第二個度量

請依照下列步驟建立項目符號圖表：

1. 連線到「世界指標」資料來源。
2. 巡覽到新工作表。
3. 在**資料**窗格中的**開發**資料夾，多重選取欄位入境旅遊和出境旅遊（按住 Shift 鍵可選取多個欄位）。
4. 在工具列的右上角，選取顯示。
5. 在「顯示」中，選取**「項目符號圖表」**。
6. 再次按一下 \[顯示\] 將其關閉。
7. 從**「資料」**窗格中，將「區域」拖曳至「列」資料架。
    
    圖表將更新為如下所示：
    
    ![含代表各地區入境旅遊的靶心圖的視覺效果。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bullet_graph2.png)

### 檢查您的工作！查看以下的步驟 3 - 7：

![在 Tableau 中建立靶心圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bullet_graph1.gif)

附註：在 Tableau 2020.2 和更新版本中，「資料」窗格不會再以標籤顯示「維度」和「度量」。欄位依照資料表或資料夾列示。

### 交換參考線欄位

有時您可能需要交換參考線欄位。例如，入境旅遊顯示為參考分佈，而不是條形。

要交換兩個度量，請以右鍵按一下（在 Mac 上，control + 按一下）軸並選取 \[交換參考線欄位\] 。

![突出顯示「交換參考線欄位」選項的靶心圖內容功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bulletgraph3_qs.png)

### 編輯分佈

以右鍵按一下（在 Mac 上，control + 按一下）檢視中的軸並選取 \[編輯參考線\] ，然後選取要修改的參考線之一。

![「編輯參考線、參考帶或參考方塊」對話方塊，其中選取計算值選項以顯示已設定平均預算銷售額的 60% 和 80% 百分比。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bulletgraph4_qs.png)