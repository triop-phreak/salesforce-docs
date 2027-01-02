---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 651e8658d699fe7f37611bb55e37e7103cb139eba0133a4996e58685e4adc933
title: 在上下文中反白顯示資料點
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_highlight_highlighter.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_highlighter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec6f6d7d7db3f613708d817e25342f95165f435ac75e05cd0767c808363cb6eb
description: Use the highlighter to interactively search and emphasize specific marks while keeping view context.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在上下文中反白顯示資料點

當您的檢視中有大量的資料時，您可能想要以對話模式流覽您的資料並反白顯示特定標記或一組標記，同時仍然保持在檢視中顯示這些標記所在的上下文。

為此，您可以為包括在檢視中並對詳細資料層級產生影響的一個或多個離散欄位啟用螢光筆（有關詳情，請參閱[維度會對檢視中的詳細層級產生怎樣的影響](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm#DimLOD)）。

您可以使用關鍵字來搜索相符資料點。螢光筆會立即反白顯示與您的關鍵字搜索相符或部分相符的標記。如果您更新檢視的基礎資料來源，則螢光筆中顯示的資料也會自動更新。

在以下範例中，螢光筆對 \[大學\] 欄位處於啟用狀態。如果針對 \[公用\] 輸入部分關鍵字搜索，則會返回兩個可能的相符項。在檢視中，Tableau 會反白顯示與部分搜索相符的標記群組： \[Public Affairs\] （公用事務）和 \[Public Health\] （公用衛生）。

![Tableau 工作表上的資料螢光筆。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlight_datahighlighter.png)

您可以根據需要為檢視中的任意多個離散欄位啟用螢光筆。然而，您一次只能使用一個值集進行反白顯示。如果想要在儀表板和故事中包括反白顯示選項，請在將它們新增到儀表板之前在工作表中啟用它們，或者在儀表板上選取工作表，然後從頂端功能表中選取 \[分析\] \> \[螢光筆\] ，並從清單中選取欄位。

**僅限 Tableau Desktop**：如果在啟用螢光筆卡之後變更其格式，請選取 \[設定格式\] \> \[螢光筆\] 。

如果在儀表板上的工作表中包括了相同的欄位，則螢光筆可以跨這些工作表工作。如果找不到相同的欄位，則沒有找到反白顯示的值的相符項，並且這些工作表中的值將顯示為灰色。如果儀表板上顯示了多個螢光筆，則一次只有一個螢光筆可以處於活動狀態。在這種情況下，會針對上次使用的螢光筆進行反白顯示。

## 開啟反白顯示

1. 以右鍵按一下包括在檢視並且影響檢視中的詳細資料層級的離散欄位。然後從上下文功能表中選取 \[顯示螢光筆\] 。
    
    ![欄位內容功能表，其中包含顯示螢光筆的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/show_highlighter1.png)
2. 按一下螢光筆對話方塊中，並執行下列操作之一：

- 輸入關鍵字以搜索要反白顯示的相符標記。
- 輸入部分關鍵字以搜索包含搜索文字的所有相關相符項。
- 在下拉清單中選取一個項。您可以一次選取一個項。
- 將游標懸停在下拉清單中的項上以反白顯示檢視中的標記，從而獲得特殊分析經驗。
    
    ![資料螢光筆示範。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_highlighter_demo.gif)  
    按一下上圖可重播動畫。

4. 重複步驟 1 和 2 以新增其他螢光筆。
    
    您也可以在反白顯示的標記上顯示標記標籤。若要啟用標記標籤，請在 \[標記\] 卡上按一下 \[標籤\] ，選中 \[顯示標記標籤\] 核取方塊，並在 \[要標示的標記\] 部分中選取 \[反白顯示\] 。