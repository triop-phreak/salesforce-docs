---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7be70c18e8267c176812ef4b54448f8e9ca9a8a57c973a54aaa7240d177cfa9
title: 背景程式儀表板窗格
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57975ec98c87c16548ba9d715581a1c94a540a654263d4b3f7450619cf2281e0
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[跳至主要內容](#main-content)

# 背景程式儀表板窗格

**背景程式儀表板窗格**檢視是背景作業的概觀。使用此檢視，您可以找出關於以下內容的詳情：

- 作業執行所需的時間。
- 背景程式忙碌或超載的發生時間。
- 成功完成、失敗或取消的作業。

附註：此檢視不包含流程執行作業。

> [!IMPORTANT]
> 
> 在舊版 Tableau Server 中，所有管理檢視皆顯示在同一個工作簿中的個別索引標籤中。但是,兩個新的管理檢視會以單獨的工作簿顯示，而不是現有管理檢視工作簿的一部分。您可以透過「伺服器」或「網站狀態」頁面巡覽至新的管理檢視：  
> ![Tableau Cloud 中包含站台狀態選項清單的站台狀態頁面，包括背景程式儀表板、未使用內容的統計資料以及基於登入的授權使用情況。](/tableau/current/zh-tw/server-linux/zh-tw/Img/new-admin-views-nav.png)

## 摘要和篩選條件

![包含時間序列折線圖的儀表板，顯示過去 31 天內每個背景程式工作持續時間，並輔以第二個圖表，即顯示總作業執行時間的直方圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard.png)

**A** — 在頂端，摘要圖表會告訴您成功、失敗或取消的作業數目。您可以按一下長條圖的各個部分，以依作業狀態篩選資訊。此篩選條件會套用至整個檢視，顯示的資訊僅包括具有您所選之作業狀態的作業。

**B** — 您可以按一下篩選圖示，尋找其他篩選條件選項。隨即顯示「篩選條件」窗格，可讓您依據**「工作類型」**、**「作業執行時間」**、**「站點」**、**「專案」**、**「內容擁有者」**、**「排程」**和**「背景程式 ID」**進行篩選。「背景程式 ID」對於「背景程式」程序是唯一的。您可以使用它來查看每個「背景程式」程序完成的工作相關資訊。當您選取一或多個篩選條件時，這些條件會套用至整個檢視。

![儀表板篩選器對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard-filters.png)

## 詳情

「背景程式儀表板窗格」有四個部分，每個部分顯示關於作業的不同資訊。每一個部分在下拉式功能表中有多個篩選條件，您可以套用至特定部分。

1. **左上角的部分**提供有關包含選定作業狀態的作業或使用「篩選條件」窗格選取之任何篩選條件的資訊。如果未選擇，則會包含所有作業。
    
    根據您使用下拉式清單所做的選擇，顯示的資訊也會有所不同：
    
    1. **執行時間總計**：這顯示具有所選作業狀態之所有作業的執行時間總計，以及您選取的任何其他篩選條件。
        
        例如，如果已選取「作業狀態：失敗」和「工作類型：訂閱」，圖表會顯示失敗的所有訂閱作業。
    2. **作業數目**：顯示針對所選作業狀態和任何其他所選篩選條件執行的作業數目。
    3. **最大延遲**：顯示執行前作業排入佇列的時間長度。
    
    ![顯示作業隨時間變化的最大延遲的折線圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **右上角的部分**可讓您瞭解背景程式在指定日期和時間的忙碌程度或超載情況。但是，顯示的資訊取決於您為作業狀態選擇的篩選條件，以及「篩選條件」窗格中的其他選項。
    
    ![熱圖直觀顯示一週中每個作業執行所需的時間。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    如果按一下此部分右上角的資訊圖示，將顯示一個色彩圖例。
    
    - 藍色的變化與該時段內執行的作業數目有關。藍色越深，表示正在執行的作業越多。
    - 橘色的變化與佇列時間有關。橘色越深，佇列時間越長。
    - 使用這兩個指標，您可以確定背景程式何時忙碌（深藍色）或超載（深橘色）。
    
    ![二變數色彩圖，演示佇列時間與執行背景程式工作之間的相關性。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **左下角的部分**提供有關具有選定狀態的作業，或使用「篩選條件」窗格選取之任何其他篩選條件的作業執行時間資訊。如果未選擇，則會包含所有作業。選取頂端部分的標記，以將此部分填入所選取內容的詳細資訊。
    
    ![按標題顯示每個作業總執行時間的長條圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    下拉式清單選項為您提供更多選項，顯示的資訊也會因應情況變更：
    
    - 選取**「標題」**後，會顯示每個個別作業的執行時間資訊。
    - 選取**「專案」**後，會顯示每個專案的執行時間總計。
    - 選取**「作業建立者」**後，會顯示特定使用者建立之作業的執行時間總計。
    - 選取**「站點」**後，會顯示該特定站點上的作業執行時間總計。
    - 選取**「排程」**後，會顯示使用該特定排程之作業的執行時間總計。
4. **右下角的部分**可讓您瞭解每個作業要執行的時間長度。
    
    ![顯示每個作業的工作持續時間分佈的箱線圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/admin-view-backgrounder-dashboard-botton-right-section.png)