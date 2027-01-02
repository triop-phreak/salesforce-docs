---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 196af5b3a03e9b799c0e88f59fe184663cdf000a7229e9310c9298266ebffd25
title: 建立有效儀表板的最佳做法
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69758253bc83a80a98205e049208c4ceb5636a7f10de07f5c9c7d4b351fe10d0
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 建立有效儀表板的最佳做法

精心設計的儀表板可以協調組織的工作，說明發現關鍵的見解，並加快決策速度。使用本主題獲取關於在 Tableau 中建立有效儀表板的最佳做法的提示。

## 您的目標是什麼？

### 瞭解您的目標和受眾群體

最佳視覺效果具有明確的目的，並且適用於其預期受眾。對於此儀表板，您想要說些什麼？您是要介紹結論還是介紹關鍵問題？

除了要知道您想要說什麼之外，還要知道您要對誰說，這很重要。您的受眾是非常瞭解還是不熟悉此主題？他們將需要哪種線索？進入設計階段之前思考這些問題可以幫助您建立成功的儀表板。

### 利用最常檢視點

大多數 Viewer（檢視者）會從網頁左上方開始瀏覽 Web 內容。知道您的儀表板的主要目的後，放置您的最重要的檢視時，一定要使其佔有或跨越您的儀表板左上角。在下面的儀表板中，作者決定讓地圖檢視包含關鍵資訊。

![美國地圖、按州劃分的利潤長條圖以及詳細說明各細分市場利潤和按子類別平均利潤的銷售額的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_best_practices3.png)

## 針對現實世界設計

### 按最終顯示大小創作

預設情況下，Tableau 儀表板設定為使用固定大小，如果您保留此設定，請務必按照將要檢視的大小來組建您的視覺效果。您也可以將 \[大小\] 設定為 \[自動\] ，這會使 Tableau 根據螢幕大小自動適應視覺效果的總體尺寸。這意味著，如果您設計的儀表板為 1300 x 700 像素，Tableau 會調整其大小以適應較小的顯示器，有時這會導致檢視或捲軸變得擁擠。範圍大小調整功能有助於避免這種情況。

![用於在儀表板上選擇固定或相對大小的功能表，並提供裝置預覽選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/sizing3.png)

如果使用 Tableau Desktop 建立儀表板，則也可以針對特定的裝置版面配置進行設計，例如，在平板電腦上，儀表板包含一組檢視和物件，而在手機上則顯示另一組檢視和物件。請參閱[針對不同裝置類型建立儀表板窗格配置](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_dsd_create.htm)來瞭解相關步驟。

### 限制檢視數

一般情況下，將儀表板中包括的檢視數限制為兩個或三個是一個好主意。如果您新增的檢視太多，則詳細資料中可能會丟失視覺清晰度和重點。如果發現故事範圍需要超過兩個或三個檢視，則始終可以建立更多的儀表板。

發佈儀表板後，檢視太多也可能會干擾您的儀表板效能。有關效能的詳情，請參閱[加快視覺效果的速度](https://help.tableau.com/current/pro/desktop/zh-tw/perf_visualization.htm)。

![限制儀表板中的檢視數。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_best_practice1.gif)  
按一下影像可重播。

## 新增交互功能以鼓勵探索

### 顯示篩選器

篩選器可幫助使用者指定在檢視中顯示哪些資料。

為欄位啟用篩選器：

- 在 Tableau Desktop 中 — 在 \[資料\] 視窗中以右鍵按一下欄位，並選取 **\[顯示篩選器\]** 。
- 在 Tableau Server 或 Tableau Cloud 中 — 在工具列中按一下 \[顯示/隱藏卡\] \> \[篩選器\] 。

您可以為不同類型的資料自訂每個篩選器。例如，您可以將篩選器顯示為多選的核取方塊、單選的選項按鈕或下拉清單等。您可以包括搜尋按鈕、顯示所有欄位的選項、空控制項等。您還可以編輯篩選器的標題，為您的 Viewer（檢視者）提供有關如何與資料交互的清楚說明。

![顯示家具、辦公用品和技術的不同類別和子類別的細分利潤的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/best-practice-viz-design7.png)

### 啟用反白顯示

您可以使用工具列上的 **\[反白顯示\]** 按鈕來設定各檢視之間的反白顯示。開啟反白顯示後，在一個檢視中選取資料會反白顯示其他檢視中的相關資料。您可以為所有欄位開啟反白顯示，也可以選取特定欄位。有關可用於反白顯示資料的不同方法的詳細資料，請參閱[反白顯示動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight.htm)。

您也可以顯示螢光筆，允許客戶基於他們輸入或選取的內容反白顯示部分檢視。

顯示螢光筆：

1. 轉到檢視所在的工作表（或從儀表板中選取 \[轉到工作表\] ）。
2. 以右鍵按一下要醒目提示的欄位（必須是離散欄位），並選擇 \[顯示螢光筆\] ：
    
    ![按區段顯示利潤的資料表，其中已展開內容功能表，並且選取並突出顯示了「顯示螢光筆」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_best_practices4.png)
    
    在螢光筆中，您的使用者將能夠選取或輸入詞條以在檢視中反白顯示資料：
    
    ![顯示按部門劃分的利潤的資料表，並在突出顯示的子類別設定選項中輸入搜尋文字。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_best_practices5.png)