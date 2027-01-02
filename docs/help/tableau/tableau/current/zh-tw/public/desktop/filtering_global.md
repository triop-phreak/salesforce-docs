---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d99d4ea8246b5955a1c304c89e6058fee8927b7333875a579a52a370cb6baa4
title: 將篩選器應用於多個工作表
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/filtering_global.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/filtering_global.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce1c7bef0641d6587cf1754535c1e729f8cc46f63b721230c8fa3842410bc68b
description: Apply filters to multiple worksheets that use the same or related data sources.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 將篩選器應用於多個工作表

在向工作表新增篩選器時，預設情況下，該篩選器將應用於當前工作表。但是，有時您可能要將篩選器應用於工作簿中的其他工作表。

您可以選取要應用篩選器的特定工作表，或對使用相同資料來源或相關資料來源的所有工作表全域應用篩選器。例如，您可能有一個僅包含特定地區或相關產品的篩選器。您只需建立篩選器一次，然後將其應用於多個工作表，而無需每次建立新工作表時都新增此篩選器。

有關全域篩選器的範例，請參閱 [Ryan Sleeper](https://www.ryansleeper.com/tableau-tips/) 網站上的[全域篩選器索引標籤](https://www.ryansleeper.com/dashboard-element-4-the-global-filters-tab/)，以及 [Interworks 部落格](https://interworks.com/blog/)上的[儀表板設計：新增互動性](https://interworks.com/blog/rcurtis/2017/05/22/tableau-deep-dive-dashboard-design-adding-interactivity/)。

## 將篩選器應用於使用相關主資料來源的所有工作表

此選項將篩選器應用於使用相關資料來源作為其主資料來源的所有工作表。

**附註：** 若要在 Web 製作中將篩選器應用於使用相關主資料來源的工作表，則必須在 Tableau Desktop 中設定資料來源之間的關係，然後發佈到 Web 。  
  
有關詳情，請參閱[跨多個資料來源篩選資料](https://help.tableau.com/current/public/desktop/zh-tw/filter_across_datasources.htm)。

將篩選器應用於使用相關主資料來源的所有工作表：

- 在 \[篩選器\] 架上，以右鍵按一下欄位，並選取 \[應用於工作表\] \> \[使用相關資料來源的所有項\] 。

使用此選項的篩選器將在整個工作簿中全域應用。

應用於所有相關資料來源的篩選器由一個圖示標記。將對任何現有工作表以及您所建立的使用相關資料來源的任何新工作表自動建立該篩選器。

對該篩選器所做的任何變更都會影響所有這些工作表。

## 將篩選器應用於使用當前主資料來源的所有工作表

此選項將篩選器應用於使用當前工作表的主資料來源作為其主資料來源的所有工作表。

將篩選器應用於使用當前主資料來源的所有工作表：

- 在 \[篩選器\] 架上，以右鍵按一下欄位，並選取 \[應用於工作表\] \> \[使用此資料來源的所有項\] 。

使用此選項的篩選器將在整個工作簿中全域應用。

應用於所有工作表的篩選器將由一個資料來源圖示 ![資料來源圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/shared_filters2.png) 來標記。將對您將欄位拖動到檢視後建立的所有新工作表自動建立該篩選器。

對該篩選器所做的任何變更都會影響所有這些工作表。

**附註：**如果您在檢視中混合多個資料來源，則 \[全部使用此資料來源\] 會將該篩選條件新增至與目前工作表所使用之主要資料來源相同的所有工作表。套用篩選條件的工作表不是以篩選欄位的資料來源為基礎。

## 套用篩選器以選取工作表

此選項會開啟一個對話方塊，您可在其中從使用相同資料來源或相關資料來源的工作表清單中進行選取。

應用篩選器以選取工作表：

- 在 \[篩選器\] 架上，以右鍵按一下欄位，並選取 \[應用於工作表\] \> \[選定工作表\] 。
- 在 \[將篩選器應用於工作表\] 對話方塊中，選取要應用篩選器的工作表。如果任何工作表已包含針對相同欄位的篩選器，則對話方塊將提供有關該篩選器的詳細資料。
    
    如果您選取該工作表，則當前篩選器將覆蓋任何現有的篩選器選取。
    
    ![將篩選器套用到工作表的流程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/shared_filters4.png)

應用於所選工作表的篩選器將由工作表圖示 ![共用篩選器圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/shared_filters3.png) 來標記。對該篩選器所做的任何變更都會影響所有選定工作表。

## 僅將篩選器應用於當前工作表

此選項僅應用於當前工作表。在建立新篩選器時，將會預設選中此選項。將會顯示當前工作表本機的篩選器，但不顯示任何附加圖示。

僅將篩選器應用於當前工作表：

- 在 \[篩選器\] 架上，以右鍵按一下欄位，並選取 \[應用於工作表\] \> \[僅此工作表\] 。

如果您將篩選器應用於所有工作表或選定工作表，然後變更設定以將該篩選器僅應用於當前工作表，則篩選器不會從所有其他工作表移除。篩選器將斷開連線，且全部成為其相應工作表的本機篩選器。您可以轉到每個工作表並移除篩選器或修改選取。

## 篩選儀表板上的所有工作表

此選項將篩選器應用於儀表板中使用相同資料來源或相關資料來源作為其主資料來源的所有工作表。

篩選儀表板上的所有工作表：

- 在儀表板中，按一下篩選器卡上的下拉式功能表並選取 \[應用於工作表\] \> \[選定工作表\] 。
- 在 \[將篩選器應用於工作表\] 對話方塊中，按一下 \[儀表板上的所有項\] ，然後按一下 \[確定\] 。

**附註：**在以前版本的 Tableau Desktop 說明 中， \[使用此資料來源的所有工作表\] 選項名為 \[設為全域\] ，而 \[僅限此工作表\] 選項名為 \[設為本機\] 。