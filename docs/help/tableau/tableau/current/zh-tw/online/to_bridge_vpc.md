---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f3153a9920e6aa6281f6197951422f0d8404c0f2f93a0e91d7983a711af3ac2
title: 連線到私人雲端資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f09d7ef2d56ccaa1e6231b7cd44040f25ef13ff30c4c2b79aa631b8f0782695a
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 連線到私人雲端資料

本主題將介紹資料來源擁有者如何發佈連線到只能從私人網路存取的雲端資料（如 Amazon Redshift 和 Snowflake）的資料來源。

連線到私人雲端資料的資料來源需要依賴 Tableau Bridge 將資料保持為最新狀態。在大多數情況下，Tableau Cloud 將在發佈過程中自動檢測到需要 Bridge。但是，在某些情況下，可能需要手動設定連線，以確保使用 Bridge。

發佈連線到雲端資料的[虛擬連線](https://help.tableau.com/current/online/zh-tw/dm_vconn_create_conn.htm)時，無需額外步驟即可使用 Bridge。

本主題中描述的工作假設 Bridge 已完成設定，並且已交由站台管理員維護。

Bridge 支援將工作簿內嵌的資料來源中的資料保持為最新狀態。請參閱 [使用內嵌資料來源](https://help.tableau.com/current/online/zh-tw/to_bridge_eds.htm)。

## 限制

Bridge 不支援某些基於私人雲端資料來源的即時連線。其中包括 Google 雲端硬碟、Box、OneDrive、Dropbox 和 Azure Data Lake Storage Gen2。使用擷取連線將資料保持為最新狀態。連線到這些基於私人雲端的資料來源時，請使用 Bridge 用戶端版本 20224.23.0209.1653 或更高版本。升級用戶端後，請重新發佈資料來源。

## 為私有雲端資料來源設定排程

請依照以下程序確保使用 Bridge 排程，以將基於私人雲端的資料來源擷取保持為最新狀態。

1. 依照 Tableau 使用者說明中[發佈資料來源說明](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)的步驟 1-7。
2. 若尚未登入 Tableau Cloud，請登入並巡覽到資料來源。
3. 在資料來源頁面按一下「連線」索引標籤，選擇連線旁邊的核取方塊。
4. 從連線旁邊的「動作」下拉式功能表中，選擇「編輯連線」。
5. 在「網路」類型旁的對話方塊中，選擇「私人網路」 選項按鈕，然後按下「儲存」 。
    
    ![編輯連線對話方塊，其中醒目提示網路類型選取，包含兩個選項：Tableau Online 或私人網路。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_site_editconnection_private.png)
    
    **關於切換網路類型**
    
    變更網路類型不會變更現有排程用於資料來源的網路類型。
    
    若變更具有與其關聯的現有排程的資料來源的網路類型，則必須建立新排程。這也意味著，若在變更網路類型之前已建立重新整理排程，則必須在使用「立即執行」選項之前將其刪除。有關刪除重新整理排程的詳情，請參閱[刪除重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#schedule_delete)。
    
    可以繼續下一個步驟，以便在建立依賴於 Bridge 的新重新整理排程時自動刪除先前的 Bridge 重新整理排程。
6. 請執行以下步驟之一，具體取決於需要設定的排程：
    
    - 如果是 Bridge 重新整理排程，請遵循此處所述的步驟：[新增或更新現有排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#new_change_after_publish)。
    - 如果是 Bridge 舊版排程，請遵循此處所述的步驟：[新增或更新現有 Bridge 舊版排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#Add)。
    
    **附註：**若先前已設定 Tableau Cloud 重新整理排程，則在儲存依賴於 Bridge 的排程時將自動將其刪除。
7. 按一下「排程重新整理」按鈕。

## 發佈使用即時連線的基於私人雲端的資料來源

請依照以下程序確保使用 Bridge 即時查詢，以將基於私人雲端的資料來源保持為最新狀態。

Bridge 不支援為某些基於私人雲端的資料來源重新整理與集區的即時連線。有關詳情，請參閱[限制](#limitations)。[限制](#limitations)

1. 在 Tableau Desktop 建立資料來源。
2. 選取「伺服器」\>「發佈資料來源」以開始發佈程序。如果您尚未登入 Tableau Cloud，系統會提示您登入。
3. 在「將資料來源發佈到 Tableau Cloud」對話方塊中設定資料來源的各個選項並務必進行下列步驟：
    
    - 在「驗證」下，按一下「編輯」 並選擇「內嵌密碼」。
    - 根據資料來源連線的資料或設定資料來源的方式，對話方塊會預設顯示發佈即時連線或您會看到發佈即時連線或擷取的選項。如果有提供選項，請選擇「 保持即時連線」。
4. 按一下「發佈」按鈕。這會打開一個對話方塊。
5. 在對話方塊中，按一下 \[使用 Bridge 發佈\] 按鈕。這會開啟瀏覽器視窗至 Tableau Cloud。
    
    ![Tableau Cloud 錯誤訊息可能會建議將 Tableau Cloud 新增至授權資料提供者清單。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_publish_vpc_live.png)
6. 在「發佈完成」對話方塊中，按一下「完成」按鈕。
7. 在資料來源頁面按一下「連線」索引標籤，選擇連線旁邊的核取方塊。
8. 若未自動選取，在「網路」類型旁的對話方塊中，選擇「私人網路」 選項按鈕，然後按下「儲存」 。
    
    ![編輯連線對話方塊，其中醒目提示網路類型選取，包含兩個選項：Tableau Online 或私人網路。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_site_editconnection_private.png)

## 發佈已啟用 Oauth 私有基於雲端的資料來源。

Tableau Bridge 在連線到使用 OAuth 的私有資料時支援 OAuth，在聯結到私有資料時支援使用 OAuth 的公共資料。對於大多資料據源，支援即時連線和已擷取資料。有關 Oauth 支援的 Bridge 連接器清單，請參閱[驗證](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#Authenti)。

**附註**：如果是 Azure 資料啦元，在使用 OAuth 作為身份驗證類型時，該資料來源必須透過 Tableau Cloud 而不是 Tableau Desktop 發佈。

OAuth 支援已儲存的認證或受控 keychain。功能類型取決於您使用的連接器。

1. 在 Tableau Desktop 中，連線到私有云端資料庫中的資料。
2. 根據連接器，系統可能會提示您選擇驗證類型。如果為您提供選項，請選取「 使用 Oauth 登入」。
3. 「資料來源」頁面將開啟，以便您能夠準備要分析的資料並開始組建檢視。
4. 選擇是作為即時連線還是擷取發佈。某些資料來源（例如 Salesforce）不支援即時連線。
5. 如果是擷取，按一下「工作簿」索引標籤建立並儲存該擷取。
6. 選取「伺服器」\>「發佈資料來源」以開始發佈程序。如果您尚未登入 Tableau Cloud，則會提示您登入。
7. 在「驗證」下，按一下選取驗證類型。顯示的選項取決於資料來源。在大多數情況下，建議使用已儲存的認證。有關詳細資訊，請參閱[使用儲存的認證重新整理資料](https://help.tableau.com/current/online/zh-tw/to_fresh_data_saved_credentials.htm)。

- 如果您在「我的帳戶設定」中儲存了認證資料來源，請選取「嵌入」<_數據源名稱_\>。
- 如果是擷取的資料，請選擇是否允許重新整理存取。如果允許對擷取的重新整理存取，則會提示您設定排程。要排程一個重新整理，必須使用嵌入式認證。

9. 如果需要 Bridge，則您的連線會在發佈作業期間被檢測為 Private。要變更網絡連線狀態，請按一下「動作」功能表，然後選取「編輯連線」。