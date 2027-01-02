---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af214582a54aecee824780cd438b318a723223e11408053c20cb55677a5e36d3
title: 發佈工作簿時排程擷取重新整理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 171b7a72bea1a25fdf25276f18bc93a6b70adb36358e50eaeb2ca8f4ebd79e98
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 發佈工作簿時排程擷取重新整理

在發佈連線到擷取的工作簿時，可以為這些擷取設定一個更新（重新整理）排程，以便這些工作簿中的檢視始終保持最新。

設定和管理擷取重新整理排程的方法取決於您的發佈位置和原始資料類型。

- 發佈到 **Tableau Server** 時，會在伺服器上執行和管理排程。
- 發佈到 **Tableau Cloud** 時：
    
    - 如果擷取來自雲端資料（例如 Google Analytics 或 Salesforce），則在 Tableau Cloud 上執行和管理排程。
    - 如果擷取來自本機資料或 Web 資料連接器 (WDC) 資料，則您可以使用 Tableau Bridge 設定和管理重新整理排程。

**附註：** 在許多組織中，伺服器內容管理者或管理員將管理所有重新整理排程。我們建議您在發佈之前向您的管理員瞭解清楚他們是否有這些排程的指南。

## 發佈內容時設定排程

在發佈過程中，按一下 \[發佈\] 按鈕後，將會顯示適合您的資料類型和發佈目標的排程選項。

如果您要發佈多連線資料來源，則需要為資料來源中的每個擷取連線設定重新整理排程。

若要將重新整理排程與需要登入的資料庫的連線搭配使用，則必須與此連線一起存儲（嵌入）資料庫使用者的認證。有關詳情，請參閱[設定認證以存取您發佈的資料](https://help.tableau.com/current/public/desktop/zh-tw/publishing_sharing_authentication.htm)。

**在 Tableau Cloud 上發佈和重新整理** 

關於重新整理發佈到 Tableau Cloud 的每種資料類型的細微區別，請參閱[使資料保持最新](https://help.tableau.com/current/online/zh-tw/help.htm#to_keep_data_fresh.htm)。下面是須知事項的範例：

- 如果您的工作簿連線到雲端資料，請將 Tableau Cloud 新增到您的雲端資料提供者的授權清單（允許清單）。[授權存取發佈到 Tableau Cloud 的資料](https://help.tableau.com/current/public/desktop/zh-tw/publish_tableau_online_ip_authorization.htm)中列出了您的網站位置的 IP 位址範圍。
- 如果您的資料來源或工作簿連線到本機資料，則 Tableau Bridge 會在發佈過程中啟動。
    
    Tableau Bridge 支援標準資料庫授權，無法重新整理透過 OAuth 連線到的資料。若要瞭解更多資訊，請參閱[使用 Tableau Bridge 擴展資料新鮮度選項](https://help.tableau.com/current/online/zh-tw/help.htm#to_sync_local_data.htm)。
- 將多連線資料來源發佈到 Tableau Cloud 時，如果任何一個連線需要使用 Tableau Bridge，則您必須使用 Bridge 重新整理資料來源中的_所有_連線。
    
    例如，假定您使用雲端中託管的 MySQL 資料的擷取連線以及本機 SQL Server 資料庫的即時連線來發佈資料來源。雖然 Tableau Cloud 支援重新整理託管的 MySQL 資料，但在本例中，您將需要使用 Bridge 用戶端以重新整理 SQL Server 和 MySQL 連線。
    
    有關在資料來源中使用即時和擷取連線的資訊，請參閱[關於使用多連線資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.html%23aboutmulticonnection)。

### 重新整理 Web 資料連接器擷取

在發佈具有 Web 資料連接器 (WDC) 資料來源的工作簿時，您必須將 Web 資料連接器_匯入_到 Tableau Server，然後才能設定重新整理排程。只能在 Tableau Server 上執行此操作。有關資訊，請參閱 Tableau Server 說明中的 [Tableau Server 中的 Web 資料連接器](https://help.tableau.com/current/server/zh-tw/help.htm#datasource_wdc.htm#refreshing_extracts)。

有關重新整理發佈到 Tableau Cloud 的 Web 資料連接器資料來源的資訊，請參閱 Tableau Cloud 說明中的[使用 Tableau Bridge 擴展資料新鮮度選項](https://help.tableau.com/current/online/zh-tw/help.htm#to_sync_local_data.htm)。