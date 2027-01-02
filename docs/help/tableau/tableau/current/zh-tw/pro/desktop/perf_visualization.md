---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2935122268abdf237f97fcfd4a1e17a2d531d7cb4548c5d418f2ac60b5a6e0c
title: 加快視覺效果的速度
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/perf_visualization.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/perf_visualization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fb80a729f5ac444a2e74e9022cbf2e2173b1da9519d026d64dcfbc2f555c3da
description: Make visualizations faster by reducing scope, filters, and marks.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 加快視覺效果的速度

您做了大量的工作以製作您的視覺效果 - 檢視、儀表板或故事 - 闡明一個觀點或講述一個故事。您不想在等待載入視覺效果時失去您的受眾群體。透過遵循本主題中的準則，您可以提高視覺效果的速度。

## 縮小範圍

無論您是建立檢視、儀表板還是故事，往往會將很多資訊打包到您的視覺效果中，因為向檢視新增更多欄位和計算以及向工作簿新增更多工作表非常輕鬆。但結果是呈現視覺效果可能會變得越來越慢。

請記住，每個工作表都會針對資料執行一個或多個查詢，所以工作表越多，呈現視覺效果需要的時間就越長。

利用 Tableau 旨在為您的使用者提供互動式視覺效果這一事實，如果可以的話，請將資料指派給多個視覺效果。設計您的視覺效果時要講究原則 - 工作表和資料來源越少，視覺效果的執行速度就越快。

## 限制檢視中顯示的篩選器數

檢視中所顯示的篩選器（以前稱為快速篩選器）是 Tableau 的非常強大的一項功能，您可以使用此功能為您的使用者建立大量的互動式視覺效果。檢視以下螢幕截圖中右邊反白顯示的篩選器：

![選定值篩選器。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/perf_interactive_filters.png)

將互動式篩選器新增到檢視時，檢視中的每個篩選器都需要一個查詢以填充選項。如果您將大量的互動式篩選器新增到您的儀表板，則可能會導致儀表板需要較長時間來呈現。

而且，如果您對篩選器使用 \[顯示相關值\] ，那麼每次變更其他篩選器時，篩選器都需要一個查詢以更新顯示的值。請慎用此功能。

## 減少檢視上的標記數量

雖然對 \[太多標記\] 的定義沒有嚴格的規定，但是一定要知道更多標記意味著需要更多的處理能力和記憶體來呈現它們。透過檢視 Tableau Desktop 視窗左下角的狀態列，您可以找到標記的數量。注意大型交叉表和具有複雜的自訂多邊形的地圖。請記住，檢視上的資料點太多也可能會造成資訊過多，從而減少視覺分析價值。

若要避免此問題，請編譯相關檢視並將它們與動作篩選器連線，以便在您瀏覽資料時，可以從概覽檢視轉到粒度更細的檢視。確保從 \[詳細資料\] 架中移除任何不需要的維度。您也可以嘗試在不同類型的檢視中顯示您的資料以瞭解最有效的資訊。

## 縮放而不篩選

當使用者放大具有大量標記的視覺效果時，Tableau 不會篩選出您看不見的標記。變化的是資料檢視，而不是標記總數。如果只需要資料的一個子集，請篩選掉不需要的資料。