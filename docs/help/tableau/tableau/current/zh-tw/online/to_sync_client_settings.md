---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e0469d7affc3170fe4860c6ea64a928be2fc850012b4448ce72fd9b5c3e0b15
title: 更新 Bridge 連線資訊
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe11b3cfafd39c8dd462820d1a225cbdb396fb55183b9cc651744a28454aa4c7
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 更新 Bridge 連線資訊

本主題將介紹資料來源擁有者如何更新連線至私人網路資料的資料來源的連線資訊。

**附註：**有關虛擬連線的連線資訊，請參閱[建立虛擬連線](https://help.tableau.com/current/online/zh-tw/dm_vconn_create_conn.htm)。

## 內嵌或更新資料庫認證

若要使即時查詢和已排程重新整理按預期執行，需要使用者驗證的資料來源必須內嵌其資料庫認證。

您可以透過以下兩種方式之一內嵌資料來源的資料庫認證︰1)在發佈期間透過 Tableau Desktop 或 2)在發佈後，透過 Tableau Cloud 中的資料來源連線索引標籤。下面的程序將介紹如何在 Tableau Cloud 中內嵌資料庫認證。有關如何在 Tableau Desktop 中內嵌資料庫認證的詳情，請參閱[設定用於存取已發佈資料的認證](https://help.tableau.com/current/pro/desktop/zh-tw/publishing_sharing_authentication.htm)。

1. 登入 Tableau Cloud 並巡覽到「資料來源」。
2. 在資料來源頁面上，按一下「連線」索引標籤。
3. 選取連線旁邊的核取方塊，按一下「動作」功能表，然後選取「編輯連線」。
4. 在「編輯連線」對話方塊中，輸入存取資料所需的資料庫認證，然後按一下「儲存」。

### 內嵌或更新 Bridge 舊版的資料庫認證

若使用 **Bridge 舊版**排程重新整理資料來源，則必須在 Bridge 用戶端的連線資訊中內嵌資料庫認證。即使您在 Tableau Desktop 上發佈內容時已內嵌資料庫認證，也必須完成此工作。

1. 開啟 Windows 系統匣，然後按一下 Bridge 圖示以開啟用戶端。
2. 指向資料來源，然後按一下出現的「**編輯」**圖示 (![](/tableau/current/zh-tw/online/zh-tw/Img/to_sync_edit_icon.png))。
3. 在對話方塊中，輸入存取資料所需的資料庫認證，並按一下「**儲存」**。

## 變更資料來源的檔案路徑

有時，您可能需要在以下情況下更新用戶端引用的檔案位置︰

- **來源檔案位置已變更**
- **資料來源是從對應的磁碟機中發佈的：**如果用於執行重新整理的用戶端正在服務模式下執行，並且資料來源是從對應的磁碟機中發佈的，則必須更新用戶端引用的檔案路徑以使用完整 UNC 路徑。用戶端執行時所採用的 Windows 服務帳戶也必須對檔案的 UNC 路徑位置具有存取權限。我們強烈建議在應用程式模式下執行的用戶端也引用其基於檔案的資料來源的 UNC 路徑。

如果使用 Bridge 重新整理排程，則可以透過執行以下步驟將資料來源檔案路徑變更為使用完整的通用命名慣例 (UNC) 路徑：

1. 從 Tableau Cloud 下載該資料來源。
2. 啟用 Tableau Desktop。
3. 開啟已發佈的資料來源或工作簿。
4. 巡覽至「資料來源」索引標籤
5. 右鍵按一下資料來源名稱，然後選取「編輯連線」。
6. 在檔案導航器視窗和檔案路徑欄位中，輸入該檔案的 UNC 路徑。例如：\\\\server\_name\\datasource.xls。
7. 選取「伺服器」\>「發佈資料來源」以發佈該資料來源。

可以透過右鍵按一下資料來源並選取「屬性」確認 Tableau Desktop 中的資料來源已確定了 UNC 路徑。

### 變更該檔案路徑（舊版）

若使用 **Bridge 舊版**排程進行重新整理，則檔案位置會隨資料來源一起儲存。

可以使用以下程序為資料來源變更檔案路徑。

1. 開啟 Windows 系統匣，然後按一下 Bridge 圖示以開啟用戶端。
2. 指向資料來源，然後按一下出現的「**編輯」**圖示 (![](/tableau/current/zh-tw/online/zh-tw/Img/to_sync_edit_icon.png))。
    
    ![具有編輯和行事曆圖示的程式庫資料。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_client_editpath.png)
3. 在對話方塊中，輸入路徑位置資訊，然後按一下「儲存」。
    
    ![具有檔案路徑輸入欄位和儲存或取消選項的對話方塊。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_client_filepath.png)

## 將 .tdc 檔案用於一般 JDBC 或 ODBC 連線

可以使用下面描述的步驟來確保用 Tableau 資料來源自訂 (TDC) 檔案啟用的一般 JDBC 或 ODBC 連線的自訂也被 Bridge 使用。

步驟 1：自訂一般 JDBC 或 ODBC 連線

如果您還不熟悉可以對 JDBC 和 ODBC 連線進行的自訂類型以及如何建立 TDC 檔案，請參閱 Tableau 說明中的[自訂和調整連線](https://help.tableau.com/current/pro/desktop/zh-tw/connect_customize.htm)。

步驟 2：將 TDC 檔案儲存在「我的 Tableau Bridge 存放庫」中

為了讓 Bridge 使用為一般 ODBC 或 JDBC 連線指定的自訂，必須將 TDC 檔案儲存在以下過程指定的位置。要透過 Bridge 集區重新整理 JDBC 或 ODBC 連線，必須對集區中的所有用戶端執行此步驟。

1. 在安裝了用戶端的電腦上，轉到「我的 Tableau Bridge 存放庫」中的「「資料庫」」資料夾。
    
    資料夾的預設位置為
    
    - Windows：`C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux：`/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. 將 TDC (.tdc) 檔案放入「資料來源」資料夾中。
3. 結束並重新啟動用戶端以使變更生效。您重新啟動用戶端的方式取決於用戶端在應用程式還是服務模式下執行。
    
    - 對於應用程式模式 - 從用戶端功能表，選取「結束」。
    - 對於服務模式 - 從「模式」下拉式功能表，選取「應用程式」；再從用戶端功能表，選取「結束」。
4. 對集區中的所有用戶端重複步驟 1-3。

**附註：**

- 有關建立和自訂 TDC 檔案的詳細資訊，請參閱 Tableau Desktop 說明主題：[自訂和調整連線](https://help.tableau.com/current/pro/desktop/zh-tw/connect_customize.htm)。
- 將 TDC 檔案儲存到所需位置後，自訂將套用於所有一般 JDBC 或 ODBC 連線到相同的基礎資料。
- 要驗證是否正在使用 TDC 檔案，可以查看用戶端記錄檔（例如，C:\\Users\\jsmith\\Documents\\我的 Tableau Bridge 存放庫\\Logs）的以下任一記錄項目：
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` 或 `Applying customization for genericodbc`

## 變更連線類型

資料來源可以使用以下兩種連線類型之一︰即時連線或擷取連線。連線類型會確定內容的可更新頻率，以反映基礎資料中的變更。根據所連線的資料，某些資料來源可以具有即時連線或擷取連線，但其他資料來源只能具有擷取連線。有關詳情，請參閱[與 Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

要變更工作簿的內嵌資料來源的連線類型，請參閱 [編輯資料來源](https://help.tableau.com/v0.0/online/en-us/to_bridge_eds.htm#editing-the-data-source)。

## 修復連線

有時，某些原因會導致您的一個或多個連線停止正常工作。發生這種情況時，會在用戶端中出現通知，其中通常會提供相關資訊，引導您找到問題的原因。但是，如果通知無法提供任何疑難排解資訊，並且用戶端在服務模式下執行，則可以使用 「修復」選項嘗試重設連線。

1. 開啟 Windows 系統匣，並以右鍵按一下 Bridge 圖示。
2. 從下拉式功能表中，選取「修復」。此選項會停止並重新啟動服務，已足以解決該問題。