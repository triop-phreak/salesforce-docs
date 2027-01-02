---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7a60f8e7eece9c236345fb9188a6c244902aa834a9f707e58c3b816b780e012
title: 重塑儀表板的形象
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65a4fb800bebffab36a2ba9af9311d7ec7443bebee80ca8c237dff6ac2e7c311
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 重塑儀表板的形象

Tableau Desktop 在其預設格式設定中內置了視覺化最佳做法，使您的視覺效果從一開始就看起來很出色。但您可能希望變更儀表板的格式設定 — 例如，與組織的品牌保持一致。

本文將指導您逐步完成名為 Citywide Bike Share 的虛擬組織的儀表板重塑品牌形象的程序。這家組織的品牌色彩包括藍綠色、橙色和灰色，其字型包括 Century Gothic。整體外觀淡雅整潔，當然，風格也與腳踏車相關！

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">之前</th><th style="text-align: left;">之後</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/formatting_rebrand_before.png" alt="演示芝加哥共享單車客戶行為的地圖、長條圖和折線圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/formatting_rebrand_after.png" alt="用於編輯主要刻度線和次要刻度線的對話方塊。"></td></tr></tbody></table>

## 變更標題的字型和字型色彩

字型和色彩通常是組織品牌的重要部分。對儀表板中的標題進行快速、大規模變更的最快方式是在工作簿層級對標題進行變更。對於格式設定而言，工作簿是最大的容器。

1. 按一下 \[設定格式\] \> \[工作簿\] 。
2. 在 \[設定工作簿格式\] 窗格中的 \[字型\] 下進行變更。
    
    這裡我們已將字型變更為 Century Gothic，並將字型色彩變更為藍綠色。我們選取了變更工作簿中的每個標題，但您也可以變更單獨標題的外觀。
    
    ![演示芝加哥共享單車客戶行為的重新格式化的地圖、長條圖和折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand1.png)
    
    如果要使用的字型預設情況下在 Tableau 中不存在，您可以新增該字型。有關詳情，請參閱[使用自訂字型](https://help.tableau.com/current/public/desktop/zh-tw/formatting_create_custom_fonts.htm)。

## 變更標記色彩

標記代表檢視中的資料。在這個重塑形象方案中，標記顯示公共腳踏車地點。變更標記色彩是向受眾傳達組織品牌的另一種方式。對於某些類型的標記，您還可以新增光環（即環繞標記的一個彩色環形）並設定其格式。

1. 轉到儀表板上的一個檢視，並從該檢視的快顯功能表中按一下 \[轉到工作表\] 。
2. 在檢視中，按一下 \[標記\] 卡上的 \[色彩\] 。
3. 選取新的色彩。
    
    這裡我們已將 \[Chicago Ride Share\] （芝加哥公共腳踏車）地圖中的標記變更為使用灰色，並帶藍綠色光環：
    
    ![演示芝加哥共享單車客戶行為的重新格式化的地圖、長條圖和折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand2.png)
4. 為儀表板中的每個檢視重複上述步驟。

如果要使用的色彩不可用，您可以建立自己的自訂調色盤。有關詳情，請參閱[建立自訂色彩調色盤](https://help.tableau.com/current/public/desktop/zh-tw/formatting_create_custom_colors.htm)。例如，這裡我們透過建立自訂發散調色盤變更了橫條圖中的色彩。

![演示芝加哥共享單車客戶行為的重新格式化的地圖、長條圖和折線圖，顯示了不同的色彩對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand3.png)

現在，只需對字型和標記色彩進行少許變更，儀表板品牌形象便已逐漸成形。

![演示芝加哥共享單車客戶行為的重新格式化的地圖、長條圖和折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand4.png)

## 自訂工具提示

當您將滑鼠指標暫留在標記上時，將出現工具提示。預設情況下，大多數檢視都會出現工具提示。透過工具提示可以非常方便地增強品牌形象，並講述更精彩的故事。

下面是地圖工具提示的預設外觀：

![套用於不同配色方案的重新格式化的地圖和工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand6.png)

1. 轉到檢視的工作表，並按一下 \[工作表\] \> \[工具提示\] 。
2. 確認工具提示具有您想要顯示的詳細資料。您可以變更字型、順序、措辭、對齊方式和色彩。
    
    對於此重塑品牌形象方案，我們減少了顯示在工具提示中的項數，使使用者能夠更輕鬆地快速看到他們最感興趣的內容。我們還改變了一些專案的措辭，並新增了橙色作為適合品牌形象的對比色。
    
    ![提示對話方塊不同格式的兩個編輯工具。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand5.png)
    
    下面是地圖工具提示現在的外觀：
    
    ![套用於不同配色方案的重新格式化的地圖和工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand7.png)

## 新增影像或標誌

新增您自己的影像也能將組織的品牌帶入工作簿。例如，您可以匯入標誌，並在儀表板的頂端使用該標誌，而不是顯示預設儀表板標題。

移除標題並新增影像：

1. 在 \[儀表板\] 窗格中，透過清除左下角的 \[顯示儀表板標題\] 核取方塊來停止顯示儀表板標題。
    
    ![取消選取「顯示儀表板標題」選項的物件窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand10.png)
2. 將 \[影像\] 物件拖到想要顯示標誌的區域。您可能還需要調整或移除其他儀表板物件。
    
    ![將影像拖曳到儀表板上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand13.gif)  
    按一下影像可重播。
    
    這是我們重塑了品牌形象的最終工作簿：
    
    ![演示芝加哥共享單車客戶行為的重新格式化的地圖、長條圖和折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_rebrand14.png)