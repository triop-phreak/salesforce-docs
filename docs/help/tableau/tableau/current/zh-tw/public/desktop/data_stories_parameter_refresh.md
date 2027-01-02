---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a4896c33a78eaa0dfb4eac148a4733c1c344abc8f8074badac8713f471bacf1
title: 重新整理 Tableau 資料故事中的參數
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5907a2b6b24c4ecb66ae209b6bb0de2b2c3e2a4961d214cac8d70f3a9517cb15
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 重新整理 Tableau 資料故事中的參數

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

如果已在儀表板中新增參數並正在使用資料故事，您會注意到按一下參數可以重新整理您的可視化，但不會重新整理故事。發生這種情況是因為參數不會像篩選器那樣重新整理基礎資料。

要使用參數資料重新整理您的 Tableau 資料故事，請在儀表板新增「重新整理」按鈕，以更新故事，使其與您的參數保持一致。

1. 在工作簿上建立新工作表。
2. 使用以下資訊在新工作表中建立計算欄位：

> > 名稱：Refresh
> > 
> > 內容："refresh”

![一個名為「Refresh」並包含「refresh」一詞的計算欄位](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_parameter_calcfield.png)

1. 按一下「確定」，然後將新計算欄位（Refresh）拖到新工作表上。
2. 右鍵按一下該欄位並按一下「顯示標頭」以隱藏標頭。

![「重新整理」的開放式功能表，並已選取「顯示標頭」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_parameter_showheader.png)

1. 為您的按鈕選擇一個形狀。

![「標記」的開放式功能表，並已選取「方形」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_parameter_shape.png)

1. 返回儀表板並將包含「重新整理」按鈕的工作表拖到參數旁邊的儀表板上。
2. 將滑鼠暫留在按鈕上，選取「更多選項」，然後按一下「標題」以隱藏標題。
3. 將滑鼠暫留在按鈕上，然後按一下「用作篩選器」。

![已選取該物件，按一下篩選器圖標，並選取「用作篩選器」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_parameter_refreshfilter.png)

1. 調整您的參數，然後按一下新的創新整理按鈕。該按鈕會更新您的故事以與參數保持一致。