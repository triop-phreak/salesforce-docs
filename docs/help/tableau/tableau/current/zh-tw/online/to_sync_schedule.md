---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34d56efcf23b69abab807a810f21bc0198bcfad54772b89660c62fe3e2862ee3
title: 設定私人網路重新整理排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fdeb6bd291d33a9703cc139e24860a2221fd44a8a92bd2e267ad3f1bc4c42de
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 設定私人網路重新整理排程

本主題說明資料來源所有者如何為連線到私人網路資料的資料來源設定和更新重新整理排程。如要為連線到私人網路資料的資料來源重新整理排程，必須仰賴 Tableau Bridge。本主題中描述的工作假設 Bridge 已完成設定，並且已交由網站管理員維護。另有附註例外情況。

本主題不包括為虛擬連線設定重新整理排程。有關虛擬連線的詳細資訊，請參閱[為虛擬連線排程擷取重新整理](https://help.tableau.com/current/online/zh-tw/dm_vconn_extract.htm)。

**附註：**

- Bridge 支援將工作簿內嵌的資料來源中的資料保持為最新狀態。請參閱 [使用內嵌資料來源](https://help.tableau.com/current/online/zh-tw/to_bridge_eds.htm)。
- 若要為基於私人雲端的資料來源設定重新整理排程，請參閱[連線到私人雲端資料](https://help.tableau.com/current/online/zh-tw/to_bridge_vpc.htm)。

## Bridge 重新整理排程對比 Bridge 舊版排程

對於設定為使用擷取連線的資料來源，Bridge 會使用重新整理排程將資料保持為最新狀態。

可以設定以下兩種類型的重新整理排程，以供 Bridge 使用： 

- Bridge 重新整理排程
- Bridge 舊版排除：為了讓客戶有更多時間遷移舊計劃，Bridge 舊計劃的棄用已推遲到 2025.2 版本。在此之前，Tableau 將繼續支援舊版排程。有關如何遷移到 Bridge 重新整理排程的更多資訊信息，請參閱以下部分： [從 Bridge 舊版移轉到 Bridge 重新整理排程](#migrate)。  
    **附註：**Bridge 舊版排程不支援虛擬連線的重新整理。

使用的排程可取決於兩個因素，包括建立原始排程的版本，以及資料來源連線到的基礎資料類型。總之，Bridge 重新整理排程旨在讓網站管理員負責用戶端管理工作，以便您可直接在 Tableau Cloud 上執行所有資料來源管理工作。

#### 版本

從 Bridge 2021.4.3 開始，可以使用 Bridge 重新整理排程為基於檔案的已發佈資料來源進行擷取重新整理。用於基於檔案的資料來源之 Bridge 重新整理排程需要站台管理員至少設定一個 Bridge 2021.4.3（或更高版本）的用戶端並新增至用戶端集區。

從 Bridge 2024.2.1 開始，可以使用 Bridge 重新整理排程為基於檔案的內嵌資料來源進行擷取重新整理。用於基於檔案的內嵌資料來源之 Bridge 重新整理排程需要由站台管理員設定版本 Bridge 2024.2.1（或更高版本）的用戶端並新增至命名的集區。

預設情況下，為在 Bridge 2021.4.3 之前建立的基於檔案的資料來源建立的排程使用 Bridge 舊版排程。Bridge 舊版排程可以轉換為 Bridge 重新整理排程。

### 排程比較

下資料表說明建議重新整理與 Bridge（舊版）排程之間的區別。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Bridge 重新整理排程</th><th style="font-weight: bold;">Bridge 舊版排程</th></tr><tr><td><strong>支援的資料類型</strong></td><td><p>關聯式資料</p><p>檔案資料</p><p>內部部署資料</p><p>私人雲端資料</p></td><td><p>關聯式資料</p><p>檔案資料</p><p>內部部署資料</p></td></tr><tr><td><strong>支援的查詢類型</strong></td><td><p>已發佈資料來源</p><p>即時及擷取</p><p>內嵌資料來源</p><p>虛擬連線</p><p>累加式重新整理</p></td><td><p>已發佈資料來源</p><p>即時及擷取</p></td></tr><tr><td><strong>排程管理</strong></td><td><p>資料來源頁面</p><p>工作簿（僅限即時連線）</p><p>分散式排程管理</p><p>與 Tableau Cloud 排程整合，可實現更多控制與共享的可見性</p></td><td><p>資料來源頁面</p><p>僅可由登入 Bridge 用戶端的使用者存取</p></td></tr><tr><td><strong>附加功能支持</strong></td><td><p>支援集區以平衡工作負載</p><p>可用監控： <a href="https://help.tableau.com/current/online/zh-tw/server_backgrounder_job_management.htm" target="_blank">作業</a>、<a href="https://help.tableau.com/current/online/zh-tw/adminview_insights.htm" target="_blank">管理員洞察</a>與<a href="https://help.tableau.com/current/online/zh-tw/adminview_backgrnd.htm">管理員檢視</a>。</p><p>REST&nbsp;API：&nbsp;<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">立即執行資料擷取重新整理</a></p><p>REST&nbsp;API：<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now" target="_blank">立即更新資料來源</a></p></td><td>不支援</td></tr></tbody></table>

## 管理排程

雖然排程工作完全相同，但為連線至私人網路資料的資料來源設定 Bridge 重新整理排程時有兩個主要進入點。第一個進入點是資料來源發佈過程（從 Tableau Desktop）。第二個進入點是資料來源發佈程序之後的任何時間。

### 設定排程

在大多數情況下，從 Tableau Desktop 發佈資料來源時會設定排程。

**附註**：已發佈資料來源的排程擷取不支援多個集區。單一資料來源中的資料來源與位於兩個或多個網路位置的資料來源連線時，可能需要多個集區。

1. 在 Tableau Desktop 建立資料來源。
2. 選取「伺服器」\>「發佈資料來源」以開始發佈程序。如果您尚未登入 Tableau Cloud，系統會提示您登入。
3. 在「將資料來源發佈到 Tableau Cloud」對話方塊中設定資料來源的各個選項，然後按一下「發佈」按鈕。這會開啟瀏覽器視窗至 Tableau Cloud。
    
    **附註：**根據資料來源連線的資料或設定資料來源的方式，對話方塊會預設顯示發佈截取或您會看到發佈擷取的選項。如果您有選擇，請選擇該選項發佈擷取。
4. 在「發佈完成」對話方塊中，按一下「擷取重新整理排程」按鈕。
    
    ![對話方塊確認資料發佈成功，並提示您排程擷取重新整理。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_online_publish_done_schedule.png)
5. 在「建立擷取重新整理」對話方塊中，設定重新整理排程。有關如何設定排程的更多資訊，請參閱[在 Tableau Cloud 上排程重新整理](https://help.tableau.com/current/online/zh-tw/schedule_add.htm)
    
    ![建立擷取對話方塊，其中包含選取重新整理類型、頻率和時區的選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_schedule_integ.png)
6. 按一下「建立」按鈕。

### 新增或更新現有排程

無論出於何種原因，若您無法在資料來源發佈過程中排程重新整理，您都可以在之後隨時新增或更新排程。

1. 登入 Tableau Cloud 並巡覽到「資料來源」。
2. 在資料來源頁面上，按一下「擷取重新整理」索引標籤。
3. 執行以下操作之一：
    
    1. 若要設定新排程，請按一下「新增擷取重新整理」按鈕，然後設定重新整理排程。
    2. 若要更新現有排程，請選取排程旁邊的核取方塊，按一下「動作」功能表，然後選取「變更頻率」，以重新設定重新整理排程。
4. 按一下「建立」按鈕。

### 變更重新整理連線類型

預設情況下，如果某個已發佈資料來源有至少一個公用雲端與一個內部部署連線，則 Tableau Cloud 會使用 Bridge。

有關如何編輯連線類型的詳細資訊，請參閱 [變更擷取重新整理的連線類型以便使用 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm#use_cloud)。

## 替代方案：管理 Bridge 舊版排程

可以選擇使用 Bridge 舊版排程保持資料更新。

**附註：**

- **重要提示：**版本 2025.2 中將移除對 Bridge 舊版排程的支援。為確保平穩過渡，我們建議您使用 Bridge 重新整理排程。有關詳細資訊，請參閱[從 Bridge 舊版移轉到 Bridge 重新整理排程](#migrate)。
- Bridge 重新整理排程具有更大的靈活性，支援更多資料來源類型並提供更簡單的 Tableau Bridge 管理。
- 必須在透過 Bridge 用戶端建立的連線中嵌入資料庫認證後 Bridge 舊版排程才能成功完成。有關詳情，請參閱[內嵌或更新資料庫認證](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm#embed-credentials)。
- 使用 Bridge 舊版排程時，用戶端上顯示的時間與 Tableau Cloud 上顯示的時間皆對應正在執行的用戶端電腦時區。

### 從 Bridge 舊版移轉到 Bridge 重新整理排程

預設情況下，在 Bridge 2021.4.3 之前建立的基於檔案的資料來源的重新整理排程使用 Bridge 舊版排程。可以移轉 Bridge 舊版排程以使用 Bridge 重新整理排程來保持資料更新。Bridge 重新整理排程會在由站台管理員管理的 Bridge 用戶端上執行，並運用可用的用戶端集區執行重新整理。

1. 確保您有一個命名的集區，其中至少為其指派 1 個用戶端。集區是用於在可用的用戶端之間分配資料新鮮度工作（或對資料新鮮度工作進行負載平衡）。您還可以使用集區讓用戶端專門保持特定資料的最新狀態並集中維護安全性。
2. 在該集區提供您希望代表 Tableau Cloud 允許 Bridge 存取的專用網路位置的網域。有關詳細資訊，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#configure-pooling)。
3. 驗證是否將該用戶端設定為在服務模式而不是應用程式模式下執行。（更多資訊： [Linux](https://help.tableau.com/current/online/zh-tw/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm#application--versus-service-mode)）。
4. 在舊排程中，移至已發佈資料來源並按一下「擷取重新整理」索引標籤以顯示 Bridge 舊版排程。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_legacy_convert.png)
5. 使用該動作功能表刪除所有舊排程。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_extract_legacy.png)
6. 在「連線」索引標籤中按一下「編輯連線」，然後輸入連線的使用者名稱與密碼。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_edit_conn_legacy.png)
7. 對於所有已發佈資料來源，必須選取「連線中嵌入密碼」與「私人網路」。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_embed_legacy.png)
8. 在「擷取重新整理」索引標籤，按一下「新擷取重新整理」，為指定集區排程重新整理。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/bridge_new_legacy.png)
9. 按一下「建立」新增替換排程重新整理。新的排程會被列為「排程」而不是 「Bridge 舊版排程」。
10. 為您網站上執行的任何 Bridge 舊版排程繼續此過程。您可以透過登入用戶端電腦上的 Bridge 用戶端來尋找所有目前 Bridge 舊版排程清單。該用戶端中會顯示所有活動的 Bridge 舊版排程。

### 設定 Bridge 舊版排程

**重要提示：**版本 2025.2 中將移除對 Bridge 舊版排程的支援。為確保平穩過渡，我們建議您使用 Bridge 重新整理排程。有關詳細資訊，請參閱[從 Bridge 舊版移轉到 Bridge 重新整理排程](#migrate)。

在大多數情況下，如果是從 Tableau Desktop 發佈資料來源，則會與 Bridge 重新整理排程流程一樣設定 Bridge 舊版排程。

1. 在 Tableau Desktop 建立資料來源。
2. 選取「伺服器」\>「發佈資料來源」以開始發佈程序。若尚未登入 Tableau Cloud，系統會提示您登入。
3. 在「將資料來源發佈到 Tableau Cloud」對話方塊中設定資料來源的各個選項，然後按一下「發佈」按鈕。這會開啟瀏覽器視窗至 Tableau Cloud。
4. 在「發佈完成」對話方塊中，按一下「擷取重新整理排程」按鈕。顯示可以在其中設定 Bridge（舊版）排程的「建立擷取重新整理」對話方塊。
5. 在「建立擷取重新整理」對話方塊中，按照每個步驟設定排程。
    
    ![Tableau Bridge 下拉式功能表，其中包含使用 Bridge 進行排程的選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_schedule_leg_moved.png)
    
    **附註：** 
    
    - 若**要在選定日期的特定時段內重新整理：**選取「每小時」，使用「從」和「到」下拉清單指定一天內的時間範圍，然後選擇星期日期。
        
        若要將伺服器的效能最佳化，請重新整理分佈在所指定一天中的時間中一系列最多五分鐘時間段內的工作。舉例來說，如果設定小時排程，則設定為在 1:00 AM 執行的事件可能在 1:00 和 1:05 AM 之間的任何時間執行。
    - **完全或累加式重新整理：**如果適用，您可以指定需要完全重新整理還是累加式重新整理。預設情況下，Tableau Cloud 執行完全重新整理。只有在發佈前已在 Tableau Desktop 中將資料來源設定為累加式重新整理時，才可使用累加式重新整理。有關資訊，請參閱 Tableau 說明中的[重新整理擷取](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_refresh.htm)。
6. 按一下「建立」按鈕。

### 新增或更新現有 Bridge 舊版排程

**重要提示：**版本 2025.2 中將移除對 Bridge 舊版排程的支援。為確保平穩過渡，我們建議您使用 Bridge 重新整理排程。有關詳細資訊，請參閱[從 Bridge 舊版移轉到 Bridge 重新整理排程](#migrate)。

如果無法在資料來源發佈過程中排程重新整理，則可以在之後隨時新增或更新 Bridge 舊版排程。新增（針對尚未移轉的站台）

1. 登入 Tableau Cloud 並巡覽到「資料來源」。
2. 在資料來源頁面上，按一下「擷取重新整理」索引標籤。
3. 執行以下操作之一：
    
    1. 要設定新的 Bridge 舊版排程，請在資料來源的動作功能表中選取「使用 Bridge 舊版進行排程」，設定排程，然後按一下「排程重新整理」按鈕。
        
        ![下拉式功能表列出 Neil 擁有的產品選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_schedule_leg_menu.png)
    2. 要更新現有的 Bridge 舊版排程，請選取現有排程旁邊的核取方塊，按一下資料來源的動作功能表，然後選取「變更排程」。在此工作流程中，無法變更執行重新整理的用戶端。如需要變更執行重新整理的用戶端，請參閱[變更執行 Bridge 舊版排程的用戶端](#change-computer)。完成後，按一下「變更排程」按鈕。

### 其他 Bridge 舊版排程管理工作

#### 新增或更新現有用戶端排程

如果您（非站台管理員）要管理「已命名」用戶端，則可以直接從 Bridge 用戶端新增或更新現有 Bridge 舊版排程。

1. 開啟 Windows 系統匣，然後按一下 Bridge 圖示以開啟用戶端。
2. 暫留在資料來源，然後按一下「排程」圖示。這會在 Tableau Cloud 的資料來源頁面開啟瀏覽器視窗。
3. 重複上述[新增或更新現有 Bridge 舊版排程](#Add)部分的第 2-3 步以可設定排程。

#### 新增新電腦（用戶端）來執行已排程的重新整理

在排程過程中，在排程對話方塊中，您可以指定電腦。您指定的電腦即是執行重新整理的 Bridge 用戶端。

Bridge 舊版排程會顯示您登入的用戶端。

![Tableau Bridge 重新整理資料來源，其中包含的下拉式功能表可選取網路上已安裝 Bridge 用戶端的電腦。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_schedule_leg_client.png)

如果要選擇的用戶端不在下拉式功能表清單中，原因可能是以下其一： 

- 您沒有登入用戶端。
- 用戶端未經確實註冊或連接到站台。請前往並開啟用戶端，確認狀態顯示為綠色或「已連接」。
- 您的站台管理員負責管理組織中的所有用戶端。使用 Bridge 舊版排程時，資料來源擁有者和登入用戶端的使用者必須相同。如果您的站台管理員已登入用戶端，就必須將資料來源的所有權重新指派給自己，才能排程重新整理。

#### 取消正在進行的重新整理

在某些情況下，可能需要取消正在進行的重新整理。您只能取消使用 Bridge 舊版排程的資料來源重新整理。

1. 開啟 Windows 系統匣，然後按一下 Bridge 圖示以開啟用戶端。
2. 按一下 \[取消重新整理\] 按鈕。此動作將取消正在進行的重新整理。
    
    ![Tableau Bridge 視窗，其中包含站台、訂單和模式選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_cancelrefresh.png)

**附註：**用戶端一次可執行一個 Bridge 舊版重新整理。如果需要同時執行多個 Bridge 舊版重新整理，請諮詢站台管理員如何在不同電腦上設定其他用戶端來執行擷取重新整理。

#### 變更執行 Bridge 舊版排程的用戶端

如果要使用 Bridge 舊版排程，但想要變更執行重新整理的位置或電腦，則必須設定新的重新整理排程。您只能使用已登入的用戶端來排程重新整理。

如要設定新的 Bridge 舊版排程，請參閱[設定 Bridge 舊版排程](#Set)。設定完成新的重新整理排程後，請務必刪除與新排程相同的舊排程。

**重要事項：**若資料來源需要資料庫認證來存取基礎資料，則必須返回到用戶端並編輯連線資訊，以重新內嵌資料庫認證。您可以使用用戶端中的「測試連線」選項來檢查資料來源是否能存取基礎資料。

#### 移除站台中的用戶端

變更執行 Bridge 舊版排程的用戶端後，如果任何其他資料新鮮度工作都用不到該用戶端，建議從站台中永久移除。

1. 登入到 Tableau Cloud。
2. 在瀏覽器的右上角，按一下個人資料影像或姓名首字母縮寫，並選取「我的帳戶設定」。
3. 在「連線的用戶端」下，按一下要從網站中移除的用戶端旁邊的「刪除」。

## 驗證上一次或即將發生的重新整理

您可以確認上次重新整理發生的時間，或查看下一次重新整理的時間。

1. 登入 Tableau Cloud 並巡覽到「資料來源」。
2. 在資料來源頁面上，按一下「擷取重新整理」索引標籤。
3. 在排程旁邊檢查「上次更新」和「下次」更新欄。

## 刪除重新整理排程

1. 登入到 Tableau Cloud，然後巡覽到要刪除其重新整理排程的資料來源。
2. 在資料來源頁面上，按一下「擷取重新整理」索引標籤。
3. 選取要刪除的排程旁邊的核取方塊，然後選取動作 > 刪除。