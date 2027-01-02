---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af56ca448adb6aeecf5d706a61fa5ff129c1211972411e2d5841be78a3e8d830
title: 設定 Tableau 資料故事：特性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0bc13e2cb80e95f5dcd16d716675d44b83bc5d3b0ac8c050d1fc5f6b5717646
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 設定 Tableau 資料故事：特性

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

在您的 Tableau 資料故事中，可以設定特性來為您的資料提供內容，從而獲得更有洞察力的故事。例如，在故事中，可以指定在銷售內容中，數字越大越好。但在客戶投訴的情況下，更高的數字是不好的。

## 使用維度和度量特性

故事和數字格式設定會根據度量進行調整。預設情況下，您的故事會將所有度量值描述為數字，並且您的故事不會執行任何額外的計算或套用任何特殊的呈現原則。

1. [在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)。
2. 在儀表板中，按一下資料故事物件左上角的設定圖示。
3. 在資料故事對話方塊中，按一下特性索引標籤。
4. 設定格式，例如數字類型、小數位數和負值。
5. 按一下儲存。

## 瞭解有關度量特性的更多資訊

### 格式設定

若值的格式設定為百分比，那麼故事會描述百分比差異，而不是像故事中數字值那樣的百分比變更。在特性索引標籤中將數字的格式設定為百分比時，資料故事會將數字的值乘以 100，以建立在您的故事中顯示的百分比。

若值的格式設定為貨幣，則可以指定慣用貨幣。還可以指定希望如何設定較大值（大於一百萬的數字）的格式，例如 $130 萬，而不是 $1,300,000.00。

對於數字和貨幣，可以指定希望如何寫入較大值和負值。若選擇將負值寫在括號中，當負值寫在括號中時，可能會在故事中看到巢狀括號。

選擇數字格式時，還可以指定是否要在故事中拼寫小於或等於 10 的數字（而不是使用數字）。

對於小數位數，動態為預設選項。這意味著故事會根據數字的大小四捨五入到不同的小數位數。若百分比值小於 10，則該數字會有兩個小數位數。若百分比值大於 10，則該數字會四捨五入到最接近的整數。還可以指定要使用的小數位數，並在整個故事中始終如一地使用。

### 內容

可以為更大的值賦予意義。例如，較大的銷售額值是好的，但較大的損失值是不好的。

此外，可以選擇如何按總和或平均值彙總值。最佳做法是選擇在視覺效果中使用的同一彙總方法。對於比率度量，選擇平均值，然後透過選取該比率度量的分量度量來定義比率。作為比率分量的度量必須為可求和。

![設定功能表開啟特性索引標籤，彙總設定為平均值，比率已開啟，並已為利潤和銷售額建立比率。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_ratio.png)

對於累積度量（僅適用於連續故事），選擇 **Sum**，然後指明度量已為累積度量。連續故事會描述整個時間序列的度量合計。

### 排序

要對維度值進行排序，請按一下向上/向下箭頭圖示，以根據維度中最早或最新的時間值進行排序。

**附註：**對維度值進行排序僅適用於連續故事。