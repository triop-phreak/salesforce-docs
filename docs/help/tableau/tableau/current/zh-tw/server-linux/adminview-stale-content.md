---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b50a811c73953a53c0f10766369b02aa5a658847c55b62ef3c61d1be5a5b2b5
title: 過時內容
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview-stale-content.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview-stale-content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0417852324ef3a1194358507aaa3beb6f2bf90652e171264dc589bbb92a0306
description: Use the Stale Content view to identify and archive or delete content unused within a set time period.
---
[跳至主要內容](#main-content)

# 過時內容

「過時內容」檢視可用於識別未使用的內容或在特定時段存取的內容（顯示為「過時的存取權閾值」）。您可以設定該時段（天數）。時段的最小值為 1 天，最大值為 120 天。

此檢視也提供關於過時和作用中內容所使用的磁碟空間資訊。

> [!IMPORTANT]
> 
> 在舊版 Tableau Server 中，所有管理檢視皆顯示在同一個工作簿中的個別索引標籤中。但是,兩個新的管理檢視會以單獨的工作簿顯示，而不是現有管理檢視工作簿的一部分。您可以透過「伺服器」或「網站狀態」頁面巡覽至新的管理檢視：  
> ![Tableau Cloud 中包含站台狀態選項清單的站台狀態頁面，包括背景程式儀表板、未使用內容的統計資料以及基於登入的授權使用情況。](/tableau/current/zh-tw/server-linux/zh-tw/Img/new-admin-views-nav.png)

## 摘要和篩選條件

![顯示過時內容佔據了伺服器總空間的 47% 的長條圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-stale-content.png)

**A** — 在檢視頂端，您將看到一則聲明，其總結與已使用的總空間相比，過時內容使用的空間量。使用的總空間定義為作用中內容和過時內容使用的磁碟空間總和。

**B** — 此摘要後面是一個圖表，該圖表提供過時內容的類型和視為作用中內容的進一步細目，表示在過時閾值以下的時段內存取的內容。您可以按一下長條圖，並套用以篩選檢視中檢視的資料。

**C** — 您可以按一下篩選條件圖示，以查看及套用其他篩選條件選項。篩選條件窗格包括：

•過時閾值

•站點

•專案

•內容擁有者

•大小

•內容類型

![「篩選器」窗格可讓您按過時臨界值、站台、專案、內容擁有者、大小和內容類型等條件對內容進行排序。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-stale-content-filters.png)

這些篩選條件會套用到整個檢視。

## 詳情

「過時內容」檢視有三個部分，如下所述，其中提供了詳細資訊：

1. **左上角部分**顯示所選取內容使用的總空間。x 軸顯示自上次開啟內容以來經過的天數，y 軸顯示內容大小。此圖表也顯示過時閾值。
    
    設定所需的過時閾值，然後使用此檢視來識別最陳舊的內容。在頂端列按一下**「過時工作簿」**或**「過時資料來源」**，以篩選為相關內容。選取「過時的存取權閾值」右側的標記，以查看關於內容的更多詳細資訊。詳細資訊顯示在左下角區段。
    
    ![顯示所有過時內容所佔用的累積空間的折線圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-stale-content-top-left-section.png)
2. **右上角部分**顯示每個選取內容所使用的空間量。例如，如果選取「過時」工作簿，會顯示每個過時工作簿所使用的空間。您可以使用這個部分來找出最陳舊或佔用最多空間的內容。
    
    此部分可幫助您識別長時間未使用的內容。在頂端列按一下**「過時工作簿」**或**「過時資料來源」**。選取最舊的未使用內容集合（更右邊的標記），以瞭解更多詳情。詳細資訊顯示在左下角區段。無論大小，這可以成為您下次考慮封存或刪除的內容集合，因為這些都是沒有人使用過的內容。
    
    ![直觀地表示自上次瀏覽後的天數與每個物件使用空間之間相關性的散點圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-stale-content-top-right-section.png)
3. **底部的部分**顯示關於所選取內容的詳細資訊，如下所示：
    
    ![含七列的可排序表格：內容類型、名稱、站台、專案、擁有者、建立日期和上次使用日期。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-stale-content-bottom-section.png)

## 封存或刪除過時內容

從 2020 年 3 月起，「過時內容」管理員檢視的新增功能可供您選擇內容並加以標記為過時內容。您可以在底部或右上角的區塊選擇內容。進行選擇時，您將看到物件數量和所選內容的類型，如下螢幕截圖所示。按一下「標記物件」按鈕即可標記所選內容。

**附註：**一次最多可以標記 50 位使用者。

在下方螢幕截圖中，經選取而標記為過時內容的是超過過去 160 天沒有開啟的內容。

![儀表板突出顯示了 179 個工作簿和 29 個可被標記為過時內容的資料來源。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-stale-content-select-content-to-tag.png)

如要搜尋所有已標記的內容，請在 Tableau Server Web 介面上巡覽到「探索」。選取**「過時內容」**篩選器即可查看所有具有過時內容標記的內容。您現在已可以選取內容並移至您要用於封存的專案，或者刪除內容。

![標記為過時內容的工作簿計數。](/tableau/current/zh-tw/server-linux/zh-tw/Img/content-stale-content-tag.png)

如果您的 Tableau Server 中有 Advanced Management，則可以使用 Tableau Content Migration Tool 來定期管理封存過時內容。例如，可以建立一個按定期排程執行的計劃，該計劃可自動選取標記為「過時內容」的內容，並將其移至「封存」專案。一段時間後，該專案中的內容即可從系統中清除。有關詳情，請參閱[移轉排程：工作簿](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_workbooks.htm)。