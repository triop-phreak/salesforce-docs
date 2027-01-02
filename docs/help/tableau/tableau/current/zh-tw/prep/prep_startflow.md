---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b89dba686cebba1ffe0ab06acb86b62ced54daf15e64c1f7a558d222972aaec7
title: 將 Tableau Prep 連線至資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/prep/prep_startflow.md
canonical_url: https://help.tableau.com/current/prep/zh-tw/prep_startflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d7a7ab3a7da97806604e01b6f2c5c635ae8acea915d2766868e856e3320858e
description: Start a new flow or open an existing flow in Tableau Prep.
---
[跳至主要內容](#main-content)

# 啟動或開啟資料流程

開始以Tableau Prep Builder準備資料，您可以：

- [開始新流程](#NewFlow)
- [開啟現有流程](#Open)

**附註**：從版本 2020.4.1 開始，現在也可以在 Tableau Server 和 Tableau Cloud 中建立和編輯流程。除非特別說明，否則本主題中的資訊適用於所有平台。有關在 Web 上製作流程的詳情，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/prep_web_auth.htm) 和 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/prep_web_auth.htm) 說明中的 **Web 版 Tableau Prep**。

如果您想同時處理多個流程，可以開啟多個 Tableau Prep Builder 工作區。在 Tableau Prep Builder 2019.3.1 版及更早版本中，若您選取「檔案」\>「開啟」，Tableau Prep Builder 會以您選取的新流程取代目前開啟的流程。

## 開始新流程

透過連線到資料來啟動新流程，就像在 Tableau Desktop 中一樣。

**附註**：如果在連線器不受支援的版本中開啟流程，流程可能會開啟，但是，除非移除了資料連線，否則流程可能會出現錯誤或無法執行。  
某些連線器可能會要求您下載並安裝驅動程式，然後才能連線至資料。請參閱 Tableau 網站上的[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面獲取驅動程式下載連結以及安裝說明。

1. 開啟 Tableau Prep Builder 並按一下 \[新增連線\] ![新增資料連線的按鈕。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_addconnection.png) 按鈕。
    
    在 Web 製作中，從首頁按一下「建立」 > 「流程」，或者從「瀏覽」頁面按一下「新建」 > 「流程」。然後按一下「連線到資料」。
    
    從版本 2021.4 開始，若已啟用隨附 Catalog 的 資料管理，還可以從 Web 上的外部資產頁面按一下新建 > 流程，以建立具有支援 Catalog 連線的流程。有關詳情，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 說明中的 **Tableau Catalog**。
2. 從連線器清單中，選取檔案類型或託管您的資料的伺服器。如果出現提示，請輸入所需的資訊以登錄並存取資料。
    
    **附註**：在 Web 製作中，檔案連接器的清單可能會有所不同。
    
    ![Tableau Prep Connect 窗格，顯示從檔案到伺服器的可用資料來源清單。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_connect_2020.2.2.png)
3. 從「連線」窗格中，執行以下操作之一：
    
    - 如果連線到檔案，請按兩下表或將表拖到「流程」窗格以開始流程。對於單個表，Tableau Prep 會在您將資料新增到流程中時在「流程」窗格中自動為您建立輸入步驟。
        
        **附註**：在 Web 製作中，對於檔案連線，一次只能下載一個檔案。目前不支援與檔案網路共用的直接連線。
    - 如果連線至資料庫，請選取資料庫或架構，然後按兩下資料表，或將資料表拖曳到「流程」窗格以開始流程。
        
        ![流程中的資料庫下拉式清單，顯示可供選取的資料庫清單。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_connect3.png)
        
        **附註**：在 Tableau Prep Builder 中，可以使用萬用字元搜尋在輸入步驟中聯集來自單一資料來源的多個檔案或資料庫表格。在 Web 製作中，無法建立或編輯輸入聯集，但是從 Tableau Prep Builder 發佈的流程中支援輸入聯集。有關詳情，請參閱[輸入步驟中的聯集檔案和資料庫資料表](https://help.tableau.com/current/prep/zh-tw/prep_add_input_data.htm#Union)。

## 開啟現有流程

在 Tableau Prep Builder 中，可以直接在「開始」頁面上查看和存取最近的流程，因此很容易找到正在進行的工作。在 Web 上處理流程時，所有流程都可以很方便地列在「所有流程」功能表下的「瀏覽」頁流程。開啟一個流程

### 在 Tableau Prep Builder 中開啟流程

在「開始」頁面上，執行下列操作之一：

- 在「最近的流程」下，選取一個流程。
- 按一下「開啟流程」，巡覽到流程檔並將其開啟。

連線至資料之後，在輸入步驟中使用不同的選項來確定要在流程中處理的資料。然後可以新增清理步驟或其他步驟類型，以便檢查、清理和形成資料。

當流程包含多個資料來源連接器時，Tableau Prep 可幫助您輕鬆地查看與輸入步驟關聯的連接器和表格。按一下「輸入」步驟後，關聯的連線器和資料表將反白顯示在「連線」窗格中。此選項已新增到 Tableau Prep Builder 版本 2020.1.1 中，並且在 Web 上編輯流程時也支援此選項。

![Tableau Prep 流程，左側是資料庫連線，右側是資料轉換步驟。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_highlight_connection.png)

### 在 Web 版 Tableau Prep 中開啟流程

1. 若要開啟和編輯現有流程，請在「瀏覽」頁面上，從頂部下拉式功能表中選取「所有流程」，然後從清單中選取您的流程。
    
    ![包含檢視所有流程選項的下拉式功能表。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_pwa_open_flow.png)
2. 在「流程概觀」頁面上，按一下「編輯」以編輯您的流程。
    
    ![Web 上的流程概觀頁面，顯示「編輯流程」按鈕。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_pwa_edit_flow.png)

您的流程將在新的索引標籤中開啟。開始進行變更後，Tableau 會每隔幾秒鐘自動儲存一次變更，並將修改後的流程儲存為草稿。草稿僅對您和您的管理員可見。

完成後，可以關閉流程並在以後繼續進行變更，或者發佈流程以套用變更，從而建立新版本的流程。

與其他工具一樣，流程發佈使用先進先出法。若其他使用者在您之前修改並重新發佈該流程，則將首先提交他們的變更。但是您可以使用「修訂歷程記錄」頁面來追蹤並還原到先前的版本。有關詳情，請參閱 Tableau Desktop 說明中的[處理內容修訂](https://help.tableau.com/current/pro/desktop/zh-tw/qs_revision_history.htm)。