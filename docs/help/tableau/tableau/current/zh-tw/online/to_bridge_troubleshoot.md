---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b16c6a182ec0c0e6c29c3690aff8fcd084d7a72169455be9224cf27728f10bab
title: Bridge 問題的疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_troubleshoot.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab675c788757743dc12e2deb4db406a56ab9407e43cbe56c1e7c86f1e52875fc
description: Troubleshoot common Tableau Bridge issues.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 疑難排解私人網路問題

Tableau Bridge 工作流程的不同部分需要與 Tableau Desktop 和 Tableau Cloud 協調。根據您正在嘗試完成的工作、您正在處理的基礎資料與資料來源類型（即時連線或擷取）以及您看到的症狀，除用戶端本身之外，某些疑難排解步驟可能需要您其中一個或兩個個別產品中進行操作。

這些問題和幫助解決這些問題的步驟可能適用於資料來源擁有者或網站管理員。

## 瞭解升級後的常見問題

升級到 Bridge 之後，您可能會發現 Bridge 的特定工作流程有所變更。

**無法設定 15 分鐘或 30 分鐘的重新整理**

Bridge 重新整理排程僅每 60 分鐘執行一次。但可以在同一資料來源上有多個重新整理排程。要頻繁執行重新整理排程，請在同一資料來源上設定四個重新整理排程。然後讓全部四個排程以 15 分鐘為增量開始，並每小時重複一次。這樣就會每 15 分鐘開始重新整理一次。

**附註：**使用 Bridge 舊版排程時，資料來源擁有者必須與登入指定用於重新整理資料來源之用戶端的使用者相同。根據組織中用戶端管理的管理方式，網站管理員可能需要取得資料來源的擁有權。

**找不到「此擷取重新整理於」或「選取重新整理的執行位置」按鈕**

從 Bridge 2020.2 開始，Bridge 排程已與 Tableau Cloud 排程更好地整合，並且可以在與 Tableau Cloud 排程相同的位置直接存取和設定。有關 Bridge 排程詳情，請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。

**找不到「立即執行」選項**

使用 Bridge 舊版排程的資料來源無法在單獨資料來源頁面中使用 Tableau Cloud 的**「立即執行」**選項。在大多數情況下，只能在資料來源連結到的用戶端中對使用 Bridge 舊版排程的資料來源執行手動重新整理。

**無法重新整理使用關係的資料來源**

Bridge 2019.4（或更早版本）在 Tableau 2020.2（或更高版本）中不支援使用[關係](https://help.tableau.com/current/pro/desktop/zh-tw/whatsnew_desktop.htm#https://help.tableau.com/current/pro/desktop/zh-tw/whatsnew_desktop.htm#relate_data)建立的資料來源。要讓私人網路資料保持為最新狀態，請確保執行的是最新版本的用戶端。要取得最新的用戶端，請參閱[下載](https://www.tableau.com/zh-tw/support/releases/bridge)頁面。

**用戶端中未列出或遺漏某些資料來源**

使用 Bridge 重新整理排程或其排程已移轉至使用 Bridge 重新整理排程的資料來源在用戶端中不可見。作為站台管理員，您可以使用「作業」頁面監視具有「Bridge 重新整理排程」的資料來源。有關詳情，請參閱[關於 Bridge 重新整理作業](https://help.tableau.com/current/online/zh-tw/server_backgrounder_job_management.htm#bridge)。

使用即時查詢和 Bridge 舊版排程（包括使用 Bridge 2020.1 及之前版本建立的排程）的資料來源將繼續在用戶端中顯示。

## 找到 Bridge

如果無法找到 Bridge 用戶端或使用 Bridge 的選項，請嘗試下列一個或多個建議。

**無法找到 Bridge 安裝程式**

要下載用戶端，請前往 Tableau 網站上的[下載](https://www.tableau.com/zh-tw/support/releases/bridge)頁面，然後按一下下載按鈕。有關 Bridge 安裝程式和安裝過程的更多資訊，請參閱 Tableau Cloud 說明中的[安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm) 主題。

**無法在電腦上找到 Bridge**

在電腦上安裝用戶端之後，您可以執行下列其中一項工作以開啟用戶端：

- 按兩下桌面上的 Bridge 捷徑 (![藍白相間的標誌，帶有風格化的十字符號，表示 Tableau Bridge 捷徑圖示。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_shortcut.png))。
- 在桌面中，按一下 Windows 系統匣 Bridge 圖示(![帶有黑色輪廓的白色加號。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_tray.png))。
- 使用 Windows 檔案總管搜尋 **Tableau Bridge** 以尋找用戶端。
- 如果 Tableau Desktop 和用戶端安裝在同一台電腦上，請開啟 Tableau Desktop，然後選取 「伺服器」 > 「啟動 Tableau Bridge 用戶端」。
    
    **附註：** 如果您使用的是 Tableau Desktop 2018.2 和更高版本，此工作將開啟正確的用戶端。如果您使用的是 Tableau Desktop 2018.1 和更早版本，使用「啟動 Tableau Bridge 用戶端」選項會導致舊版用戶端開啟。

**無法在發佈對話方塊中找到 Bridge 選項**

根據您發佈到 Tableau Cloud 的內容（資料來源或工作簿），您可能不會在發佈對話方塊中看到 Bridge 選項。

如果您發佈的是資料來源： 

- 資料來源基於檔案。因此，向 Tableau Cloud 成功發佈資料來源後，將顯示使用 Bridge 的選項。
    
    成功發佈資料來源後，您會看到「發佈完成」對話方塊，供您在 Tableau Cloud 上使用 Bridge 排程基於檔案的資料來源重新整理。有關在 Tableau Cloud 上使用 Bridge 排程重新整理的更多資訊，請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。
- 資料來源將連線至 Tableau Cloud 可以直接連線的資料。
    
    如果 Tableau Cloud 可以直接連線資料，就不需要使用 Bridge 將資料保持最新。有關 Tableau 可用於直接連線資料的連接器清單，請參閱[允許與雲端平台中託管的資料進行即時連線](https://help.tableau.com/current/online/zh-tw/to_connect_live_sql.htm#connectors)。
- 資料來源將連線 Bridge 不支援的資料。
    
    有關 Bridge 可以支援的連接器清單，請參閱[連線類型](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#connectors)。

## 解決安裝問題

**使用 macOS 或 Linux**

macOS（作業系統）不支援 Bridge。要使用 Bridge，必須使用 Windows 或 Linux 電腦。有關其他系統需求的詳情，請參閱[與 Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#reqs)。

**電腦上的本機管理員**

您登入的 Windows 使用者帳戶必須是本機管理員組的成員。有關最低安裝需求的詳情，請參閱[安裝 Bridge 之前](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm#before)。有關這兩種系統要求的詳情，請參閱[關於 Bridge 用戶端](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm#client-requirements)。

## 解決登入問題

**使用多個 Tableau Cloud 站台或 Bridge 登入了錯誤站台**

請確認您輸入的用戶端相關聯之 Tableau Cloud 站台的使用者名稱和密碼正確。如果您懷疑儲存的網站的使用者名稱和密碼不正確或用戶端登入了錯誤網站，請使用用戶端中的「取消連結」項移除網站的關聯並清除密碼。

## 確定排程重新整理問題的原因

有幾個症狀表明排定的重新整理未按預期執行。可能包括但不限於以下症狀：

- 作為站台管理員或資料來源擁有者，您在 Tableau Cloud 上看到排程的重新整理無法完成的警示。
- 作為網站管理員或資料來源擁有者，您從 Tableau 收到表明 Bridge 重新整理無法完成的電子郵件通知。
- 做為資料來源擁有者，您會收到 Tableau 的電子郵件通知，指出由於用戶端並未執行，Bridge 重新整理工作無法按照排程啟動。
- 在用戶端中，您在重新整理無法完成的資料來源旁邊看到警示。
- 檢視中的過時日期。

若任一上述症狀符合您的情況，請遵循以下程序。若該程序無法解決問題，請嘗試程序下方的一項或多項工作以協助確定重新整理問題的原因。

1. 開啟用戶端，按一下資料來源，然後按一下「詳細資料」按鈕以檢閱錯誤訊息。
2. 如果錯誤訊息未提供足夠的資訊以解決重新整理問題，請移至 [Tableau 知識庫](https://www.tableau.com/zh-tw/support/knowledgebase)並搜尋重新整理問題。

**重要：**如果您看到「發生問題，導致資料引擎無法順利啟動」錯誤訊息，且您執行的是用戶端版本 2018.2 至 2018.3，Tableau 強烈建議升級至 2019.1 版或更新版本。有關詳情，請參閱 Tableau 知識庫中的 [錯誤訊息「出現問題，因此無法正確啟動資料引擎」](https://kb.tableau.com/articles/Issue/error-there-was-problem-and-the-data-engine-could-not-start-properly-when-refreshing-data-in-tableau-bridge?lang=zh-tw)一文。

如果 Tableau 知識庫無法解決您的特定問題，請嘗試下列一項或多項工作：

- **驗證用戶端中的驗證資訊：**如果資料來源需要驗證，請確保用戶端參考正確的資料庫認證，即使已在 Tableau Cloud 中參考該資料庫認證也一樣。有關在用戶端內嵌資料庫認證的詳情，請參閱[內嵌或更新資料庫認證](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm#embed-credentials)。
- **升級用戶端：**升級至用戶端的最新版本。可以從 Tableau 網站上的 [下載](https://www.tableau.com/zh-tw/support/releases/bridge)頁面取得最新版本的用戶端。有關安裝的詳情，請參閱[安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm)。  
    **附註：**由於存在一個問題，導致 Bridge 2018.2 至 2018.3 版無法執行擷取重新整理工作，Tableau 強烈建議您升級至 Bridge 2019.1 或更新版本。
- **確定用戶端正在執行：**登入用戶端所安裝的電腦，並確定用戶端正在執行。確認用戶端正在執行之後，您可以對資料來源執行手動重新整理，或等待至排程上的下一次重新整理。

- **確認基於檔案的資料來源使用 UNC 路徑：**若正在使用的基於檔案的資料來源使用的是 Bridge 舊版排程，請確保用戶端引用 UNC 路徑。有關詳情，請參閱[變更資料來源的檔案路徑](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm#file-path)。
- **確認是否符合應用程式模式或服務模式需求：**如果用戶端設定為在應用程式模式下執行，您必須登入用戶端正在執行的電腦才能完成排定的重新整理。如果您的用戶端設定為在服務模式下執行，則您不必登入用戶端正在執行的電腦。但電腦必須處於啟用狀態。
- **確認 Bridge 是否支援資料來源中的所有連線：**
    
    如果要重新整理多連線資料來源（即使用跨資料庫聯結的資料來源），請 Bridge 支援資料來源中的所有連線。如果不支援一個或多個連線， Bridge 無法重新整理資料來源，直到移除不支援的連線為止。有關支援的連接器清單，請參閱[連線類型](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#connectors)。若要移除資料來源中的連線，您必須在 Tableau Desktop 中編輯資料來源。有關詳情，請參閱 Tableau 知識庫中的[編輯發行資料來源](https://kb.tableau.com/articles/HowTo/edit-a-published-data-source?lang=zh-tw)。
- **手動重新整理資料來源：**手動重新整理資料來源有助於判斷問題是否由用戶端或 Bridge 工作流程的不同部分造成，比如從 Tableau Desktop 或資料來源本身發佈。
    
    - **從用戶端** - 若要判斷問題是否已隔離至特定排定重新整理或由用戶端管理的所有排定重新整理，請手動重新整理用戶端的發行資料來源。
        
        1. 開啟用戶端。
        2. 將滑鼠暫留在排程重新整理不工作的資料來源上，然後按一下「立即執行」圖示 (![立即執行圖示。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_runnow.png)) 以手動啟動重新整理。
        
        如果手動重新整理成功，您的重新整理問題就有暫時的解決方法。如果重新整理失敗，請檢閱用戶端中的錯誤以協助解決問題。
    - **從 Tableau Desktop** - 要判斷是否為用戶端問題或已發佈資料來源問題，可以從 Tableau Desktop 手動重新整理資料來源。
        
        1. 開啟 Tableau Desktop。
        2. 在「連線」窗格中，按一下「Tableau Server」，然後連線至未重新整理的發行資料來源。
        3. 從「資料」功能表，選取資料來源，然後選取「Tableau 資料伺服器」\>「從來源重新整理」。
        
        如果從來源重新整理成功，您的重新整理問題就有暫時的解決方法。如果重新整理失敗，出現與用戶端中顯示的錯誤相同的錯誤，請聯絡 Tableau 網站上的 [Tableau 技術支援](https://www.tableau.com/zh-tw/support/case)。
    - **在 Tableau Desktop 建立資料來源本機複本** - 若要判斷問題是否與一般發佈程序或 Tableau Cloud 相關，請先建立本機複本，然後手動重新整理發行資料來源。
        
        1. 開啟 Tableau Desktop。
        2. 在「連線」窗格中，按一下「Tableau Server」，然後連線至未重新整理的發行資料來源。
        3. 從「資料」功能表，選取資料來源，然後選取「建立本機複本」。
        4. 從「資料」功能表，選取資料來源本機複本，然後選取「重新整理」。
        
        如果資料來源本機複本重新整理成功，您的重新整理問題就有暫時的解決方法。此問題可能與發佈程序有關。
- **使用 Tableau 資料擷取命令列公用程式重新整理資料來源：**使用 Tableau 資料擷取命令列公用程式重新整理資料來源是確定此問題是否特定於用戶端或與資料員或 Bridge 工作流程的其他部份有關的另一個方法。此方法也可以提供重新整理擷取的自動化或暫時方式。有關設定和使用 Tableau 資料擷取命令列公用程式的詳細資訊，請參閱[從命令列中自動執行資料擷取重新整理工作](https://help.tableau.com/current/online/zh-tw/to_refresh_extract_commandline.htm)。
    
    如果透過命令列公用程式重新整理成功，您的重新整理問題就有暫時的解決方法。如果重新整理失敗，請聯絡 Tableau 網站上的 [Tableau 技術支援](https://www.tableau.com/zh-tw/support/case) 。
- **排程的重新整理似乎會未按排程執行：**
    
    Tableau Cloud 升級至 2019.2 版後，如果因用戶端並未執行而無法啟動即將到來的排程重新整理時，資料來源擁有者可能會收到多個電子郵件通知。由於資料來源擁有者每天最多可以從 10 個擁有的資料來源收到最多 5 個連續的電子郵件通知，所以看起來像是排程重新整理工作未按排成時間執行。身為資料來源擁有者，您可能因下列原因而收到通知：
    
    - **執行用戶端的電腦未開機。**若要停止此情況下的通知，請確定安裝用戶端的電腦已開機，且用戶端本身正在執行，才能進行即將到來的排程重新整理。或者，如果擷取資料來源不需要定期重新整理，請考移除排程，並在需要時手動從用戶端重新整理。有關移除排程的詳情，請參閱[停止透過 Bridge 讓資料保持在最新狀態](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm#remove-schedule)。
    - **擷取資料來源會持續與不再使用的用戶端相關聯。**若要停止此情況下的通知，做為網站管理員，您可以從網站刪除用戶端。有關詳情，請參閱[停止透過 Bridge 讓資料保持在最新狀態](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm#remove-client)。  
        如果您不是網站管理員，請考慮下列事項：
        - 如果擷取資料來源不需要重新整理，您可以從用戶端移除資料來源。有關詳情，請參閱[停止透過 Bridge 讓資料保持在最新狀態](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm#remove-ds)。
        - 即使不常用，如果需要重新整理擷取資料來源，您可以變更與該擷取資料來源（及其排程）相關聯的用戶端。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#change-computer)。

**對於使用基於 JDBC 連線的資料來源，重新整理會停止回應**

**附註：**對於使用 JDBC 驅動程式連線到不受支援資料庫的資料來源，Bridge 提供有限的支援。有關詳情，請參閱[與 Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#limited)。

對於連線依賴基於 JDBC 驅動程式的擷取資料來源，重新整理可能會因逾時錯誤而失敗，或者由於 CPU 或 RAM 峰值而導致重新整理本身停止回應或擱置。在大多數情況下，若電腦上的用戶端沒有足夠的硬體來支援基於 JDBC 的資源密集型連線，則該用戶端在處理使用基於 JDBC 連線的資料來源的多個並行重新整理時，就會發生這些重新整理問題。為有助於解決此類問題，請查看以下建議：

- **若您是管理組織中用戶端的站點管理員**，請查看我的 Tableau Bridge 存放庫的記錄檔資料夾中的記錄檔 _jprotocolserver\_<process\_id>_ 和 _stdout\_jprotocolserver\_<process\_id>_。然後，考慮執行以下任一動作：
    
    - 減少用戶端允許的並行重新整理數。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#poolcapacity)。
    - 考慮在執行 Bridge 用戶端的電腦上增加 CPU 核心和 RAM，以更好地處理基於 JDBC 的資源密集型連線。
- **若您為資料來源擁有者**，請更新資料來源，以使用 Tableau 內置的連接器。有關更多資訊，請參閱 Tableau 使用者說明中的[支援的連接器](https://help.tableau.com/current/pro/desktop/zh-tw/exampleconnections_overview.htm)。

**將網路類型變更為私人網路後後重新整理問題**

更新與資料來源關聯的網路類型後，從 Tableau Cloud 到私人網路或從私人網路到 Tableau Cloud，必須重新建立與資料來源關聯的現有排程。有關詳情，請參閱[關於切換網路類型](https://help.tableau.com/current/online/zh-tw/to_bridge_vpc.htm#vpc_type_change)。

**如果發佈的資料來源有多個資料連線，則會重新整理問題**

在 Tableau Cloud 中發佈檔案型線上資料來源後，如果發佈的資料來源有多個資料連線，該擷取重新整理會失敗。預設情況下，如果發佈的資料來源有多個資料連線，Tableau Cloud 使用 Bridge。您可以為 Bridge 重新整理排程編輯擷取重新整理的連線類型，以便使用 Tableau Cloud 而不是 Bridge。更多資訊請參閱 [變更擷取重新整理的連線類型以便使用 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm#use_cloud)。

**從 Mac 版 Tableau Desktop 發佈的基於檔案的資料的重新整理問題**

在 1) Mac 上使用 Tableau Desktop，2) 從 Windows 網路檔案共用發佈基於檔案的資料來源，然後 3) 設定 Bridge 重新整理排程時，重新整理將會失敗。若此基於檔案的資料來源是您組織的業務關鍵資源，請考慮改為設定 Bridge 舊版排程。有關詳情，請參閱[設定 Bridge 舊版排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#Set)。

## 確定即時查詢問題的原因

即時查詢相關問題通常是由於選項未啟用 Bridge 不支援資料來源類型造成的。

**即時查詢出現耗時過長或逾時**

如果即時查詢花費的時間超出預期，或達到 15 分鐘的逾時上限，請對比 `Duration` 度量與 `ProcessingTime` 度量，後者位於 `LiveQueryMetrics` 記錄檔中 。Tableau Cloud 強制執行的 15 分鐘逾時限制適用於每項要求，並包含查詢在開始處理前於 Bridge 用戶端佇列中等待的任何時間。如果 `Duration` 明顯高於 `ProcessingTime`，則表示查詢因並行限制而在用戶端佇列中耗費了大量時間。

**超時後查詢繼續在資料庫上執行**

如果即時查詢達到 15 分鐘上限，使用者會看到逾時錯誤。Tableau Cloud 會停止等待結果，但不會取消私有資料庫上的查詢。查詢會持續執行並使用 Bridge 容量，直到完成為止，而 Tableau Cloud 會捨棄延遲的回應。

**用戶端在大型結果傳輸期間間歇性顯示「已中斷連線」**

Bridge 用戶端在將極大的查詢結果集傳輸回雲端時，可能會在 Tableau Cloud 中間歇性顯示**「已中斷連線」**狀態。用戶端傳輸大量負載時，網路頻寬或通訊端飽和可能會暫時延遲用戶端傳回 Tableau Cloud 的定期活動訊號 ping，導致 Cloud 將其顯示為**「已中斷連線」**。傳輸完成後，狀態會恢復為**「已連線」**。如果此情況經常發生，請考慮最佳化查詢以傳回較少的列數，或將其他用戶端新增至集區以分散查詢負載。有關集區設定的詳情，請參閱[管理集區](https://help.tableau.com/current/online/zh-tw/to_bridge_manage.htm)。

**用戶端中未列出「即時」資料來源**

為了在用戶端中顯示「即時」資料來源，需要執行一些操作。首先，網站管理員必須為啟用網站共用。其次，網站管理員還必須向集區中至少新增一個用戶端。最後，資料來源必須透過即時連線發佈。要在用戶端中顯示「即時」資料來源，需要滿足以上全部三個要素。

**發佈時透過即時連線發佈的選項或「保持到即時資料來源的連線」選項遺失**

必須由 Tableau Cloud 站台管理員透過集區啟用該選項，方可使用 Bridge 支援對私人網路資料來源進行即時查詢。如果您在發佈時無法使用該選項，則請考慮聯絡您的網站管理員啟用選項。如果您是網站管理員，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。

系統會提示您輸入資料庫認證

如果資料來源需要資料庫進行驗證，則必須在發佈時在資料來源中內嵌認證。如果未在發佈時在資料來源中內嵌認證，則可以將認證新增至 Tableau Cloud 發佈資料來源。

1. 登入 Tableau Cloud 並巡覽到「資料來源」。
2. 在資料來源頁面「連線」索引標籤上，選擇連線旁邊的核取方塊。
3. 從「動作」功能表中，按一下「編輯連線」。
4. 選取「連線中的內嵌密碼」，並輸入必要的資料庫認證。
    
    ![可讓使用者修改資料連線的視窗。](/tableau/current/zh-tw/online/zh-tw/Img/to_datasource_live_embedcredentials.png)

**您使用的是基於檔案或基於統計檔案的資料來源**

Bridge 不支援與基於檔案和基於統計檔案的資料來源即時連線的資料來源。為了讓這些類型資料來源的資料保持最新，您可以發佈擷取並為每個資料來源設定重新整理排程。有關 Bridge 支援的連接器清單，請參閱[連線類型](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#connectors)。有關設定重新整理排程詳情，請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。

**資料來源在用戶端中不顯示為「即時」：**

如果資料來源在用戶端中不顯示為「即時」，則資料來源可能發佈為擷取。若要驗證資料來源是否發佈為擷取，執行下面的步驟。

1. 登入 Tableau Cloud 並巡覽到「資料來源」。
2. 在資料來源頁面，檢查資料來源是否有「擷取重新整理」索引標籤或擷取圖示 (![擷取圖示。](/tableau/current/zh-tw/online/zh-tw/Img/to_ds_extract.png))。如果資料來源顯示索引標籤，則其發佈為擷取。
    
    ![資料擷取的庫存頁面及其重新整理排程。](/tableau/current/zh-tw/online/zh-tw/Img/to_datasource_extract.png)

若要解決此問題，請從 Tableau Desktop 重新發佈資料來源，確保選取「保持到即時資料來源的連線」選項。此選項會讓 Bridge 保持資料即時連線。

![將資料來源發佈到 Tableau Online 的對話方塊，其中包含即時連線或建立擷取的選項。](/tableau/current/zh-tw/online/zh-tw/Img/to_publish_bridge_live.png)

**用戶端正在執行應用程式模式**

如果您使用 Bridge 2018.2 和更高版本，在網站管理員啟用集區之後，應用程式和服務模式都將支援即時查詢。但如果用戶端執行的是應用程式模式，您必須登入以保持資料最新。

如果您使用的是 Bridge 2018.1 和更早版本，即使網站管理員已啟用即時查詢，Bridge 仍無法支援應用程式模式中的即時查詢。用戶端必須在服務模式下執行才能支援即時查詢。

有關在應用程式模式或服務模式下執行用戶端的詳情，請參閱[應用程式模式與服務模式](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm#mode)。

## 了解其他常見問題

**在用戶端中填入資料來源清單之前的延遲**

在用戶端中填入資料來源清單時會有短暫的延遲，通常是幾秒鐘時間。這是正常行為。用戶端正在聯絡 Tableau Cloud 以取得資料來源清單，以便顯示該資訊。

**用戶端中「找不到連結資料」**

如果用戶端顯示綠色指示燈和「已連線」狀態，但也顯示「找不到連結資料」，請根據您要查看的資料來源類型檢閱以下建議。

請嘗試下列方法查看用戶端中列出的 Bridge 舊版排程：

- 驗證擷取重新整理排程是否指派至正確的用戶端。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#add-computer)。

請嘗試以下一種或多種方法查看具有即時連線的資料來源或使用 Bridge 重新整理排程的擷取資料來源：

- 驗證資料來源是否透過即時連線發佈。
    
    1. 登入 Tableau Cloud 並巡覽到「資料來源」。
    2. 在資料來源頁面，檢查是否有「擷取重新整理」索引標籤或擷取圖示 (![擷取圖示。](/tableau/current/zh-tw/online/zh-tw/Img/to_ds_extract.png))。如果資料來源顯示索引標籤，則其發佈為擷取。
        
        ![資料擷取的庫存頁面及其重新整理排程。](/tableau/current/zh-tw/online/zh-tw/Img/to_datasource_extract.png)
- 確保至少有一個用戶端是集區的一部分，以便透過即時連線來使用資料來源。若要執行此操作，請聯絡網站管理員。如果您是網站管理員，請驗證您是否啟用網站和用戶端的共用。有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#set-up-bridge-client)。

**用戶端中的紅色指示燈和「已中斷連線」狀態**

如果用戶端顯示紅色指示燈和「已中斷連線」狀態，請依照下列順序嘗試下列工作：

1. 在用戶端功能表中，按一下「修復」。
2. 如果步驟 1 無法解決問題，請從「模式」下拉式功能表中選取「應用程式」，然後等待幾秒鐘。切換回「服務」，然後等待幾秒鐘。
3. 如果步驟 2 無法解決問題，請重新啟動電腦。確保沒有排定的重新整理正在執行。

在某些情況下，如果用戶端正在「鎖定」的電腦上執行，用戶端會顯示紅色指示燈和「已中斷連線」狀態。這意味著用戶端受到限制，只能連線到最小組網域。有關正常工作下，用戶端需要連線的最小組網域清單，請參閱 [正向 Proxy 篩選](https://help.tableau.com/current/online/zh-tw/to_bridge_security.htm#domain_filtering)。

**缺少訂閱電子郵件**

依賴於使用 Bridge 將資料保持為最新狀態的資料的檢視或工作簿不支援資料重新整理啟動的[訂閱](https://help.tableau.com/current/online/zh-tw/subscribe_user.htm)。這代表在滿足以下條件時，您不會收到訂閱電子郵件：1）為資料重新整理時設定訂閱，以及2）您所訂閱的檢視或工作簿仰賴使用 Bridge 重新整理的擷取資料來源。若要在這種情況下使用訂閱，請考慮將訂閱設定改為使用在選定的排程上。有關詳情，請參閱[訂閱疑難排解](https://help.tableau.com/current/online/zh-tw/subscribe_trouble.htm#cant-set-subscription-frequency-to-when-data-refreshes)。

「**測試連線」按鈕不支援 Bridge 連線**

「測試連線」僅支援連線到 Tableau Cloud 的資料來源。使用此按鈕測試連線的替代方案是，請考慮執行手動重新整理來測試連線。有關執行手動重新整理的更多資訊，請參閱[手動啟動重新整理工作](https://help.tableau.com/current/online/zh-tw/to_refresh_extract_manual.htm)。

**同一台電腦在集區中出現多次（電腦名稱以 \_1 結尾）**

有多個 Bridge 用戶端正在同一台電腦上以不同的 Windows 使用者帳戶執行。每台電腦僅支援一個用戶端。讓一個用戶端以**服務模式**保持執行。在其他 Windows 使用者設定檔中，登出 Bridge 並結束用戶端。有關單一用戶端要求，請參閱[規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm)。

## 了解常見錯誤

使用 Bridge 時，您可能會看到下列其中一個錯誤。

_「與 Tableau Server 通訊時發生錯誤：Tableau Bridge 未設定讓您處理即時連線的用戶端。」_或_「無法連線至資料庫」_

連線至透過 Bridge 管理資料最新狀態的發行資料來源時可能會發生此錯誤。若要解決這些錯誤，請按照下面列出的順序嘗試下列工作。

- 確保用戶端已新增到集區。若要執行此操作，請聯絡網站管理員。如果您是網站管理員，請驗證您是否啟用網站和至少一個用戶端的共用。有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#set-up-bridge-client)。
- 確保用戶端顯示綠色指示燈和「已連線」狀態。如果顯示紅色指示燈或「已中斷連線」狀態，請參閱[用戶端中的紅色指示燈和「已中斷連線」狀態](#disconnected)。

_「此資料來源需要正確的檔案路徑」_或_「由於不受支援的作業，無法重新整理資料來源」_

若正在使用基於檔案或基於統計檔案的資料來源（使用 Bridge 舊版排程），則可能會看到此錯誤，因為用戶端引用的路徑為對應的磁碟路徑，不是 UNC 路徑。若要解決此問題，您必須更新用戶端中的檔案位置路徑。有關詳情，請參閱[變更資料來源的檔案路徑](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm#file-path)。

在 Tableau Cloud 上進行重新整理時，可能會看到以下錯誤：

**「錯誤：無法將 _n_ 個工作加入佇列」**

若選取在多個資料來源上使用「立即執行」選項，並且一個或多個資料來源連線到檔案資料，則可能會發生此錯誤。「立即執行」選項僅可用於使用 Bridge 重新整理排程的資料來源。

### 虛擬連線

在嘗試建立虛擬連線時，可能會看到以下錯誤之一： 

- **INVALID\_ARGUMENT**:
    
    「_INVALID\_ARGUMENT：無法顯示檢視，因為 Tableau Cloud 站台設定會影響此檢視使用的資料來源。請聯絡站點管理員，將至少一個 Tableau Bridge 用戶端連線到站點。_」
    
    集區中沒有 Bridge 2021.4 用戶端為連線到私人網路資料的虛擬連線執行將資料保持為最新狀態的工作時，可能會發生此錯誤。要解決此錯誤，請聯絡站點管理員以確保 2021.4 版用戶端正在執行並處於連線狀態，並且集區已對應到基礎資料所在的網域。
- **UNKNOWN**:
    
    「_UNKNOWN: 資料庫出現未知連線錯誤。下面的錯誤訊息包含其他資訊，但您可能需要讓資料庫管理員查看資料庫記錄檔。_」
    
    虛擬連線的基礎資料所在的網域沒有對應到特定的 Bridge 集區時，就會出現此錯誤。要解決此錯誤，請聯絡站點管理員，以確保將基礎資料所在的網域對應到 Bridge 集區，並且至少有一個 Bridge 2021.4 用戶端正在執行、處於連線狀態並指派給集區。

## 準備並傳送記錄檔至 Tableau 技術支援

如果本文中的疑難排解步驟無法協助隔離或解決您在 Bridge 中遇到的問題，您可以聯絡 Tableau 以取得協助。在您聯絡 Tableau 取得協助之前，請考慮下列步驟以收集並傳送必要的 Bridge 用戶端記錄檔，Tableau 將需要這些記錄檔診斷和協助解決問題。

### 準備清除記錄檔

**在 Windows 用戶端中：**

1. 在電腦上，關閉用戶端：
    
    - 如果您的用戶端正在執行應用程式模式，請從用戶端功能表選取「結束」。
    - 如果您的用戶端正在執行服務模式，請將用戶端變更為應用程式模式，然後從用戶端功能表中選取「結束」。
2. 移至並開啟 **我的 Tableau Bridge 存放庫** 資料夾。
    
    My Tableau Bridge Repository 資料夾的預設位置為 C:\\Users\\jsmith\\Documents\\我的 Tableau Bridge 存放庫。
3. 在 我的 Tableau 存放庫 資料夾中，重新命名 **Log** 資料夾。例如，Logs\_archive。透過變更此資料夾的名稱，用戶端將建立新的「Logs」資料夾。
4. 以管理員身分開啟命令提示字元。
5. 變更為 Tableau Bridge 資料桶資料夾。例如：C:\\Program Files\\Tableau\\Tableau Bridge\\bin。
6. 執行以下命令：`TabBridgeClient.exe -DLogLevel=Debug`
    
    **附註：** 上述命令區分大小寫。如果命令未準確按照寫入的方式鍵入，記錄檔將不會擷取協助診斷問題所必須的詳細層級問題。
    
    執行此步驟之後，用戶端將自動開啟。

**在 Linux 用戶端（容器）中：**

1. 以根管理使用者身分開啟 shell 終端工作階段，並設定記錄環境變數：  
    `export TAB_ENV_LOGLEVEL=debug`
    
    此命令區分大小寫。
2. 啟動 Bridge 應用程式服務。

  
export TAB\_ENV\_LOGLEVEL=debug  

### 重現問題

準備好 Bridge 用戶端建立新的記錄檔之後，請嘗試將您遇到的 Bridge 問題重現。透過重現問題，新的記錄檔可以擷取有關該問題的特定詳細資料。這些詳細資料對於 Tableau 隔離、診斷和解決問題的是不可或缺的。

### 傳送記錄檔

1. 重現問題後，在 Windows 系統托盤中的 Bridge 圖示上按右鍵，然後選擇「退出」終止 Bridge。此步驟可確保所有錯誤都記錄在記錄檔中。
2. 使用 Windows 檔案總管，移至並開啟**「我的 Tableau Bridge 存放庫」**資料夾。
3. 以滑鼠右鍵按一下 **Logs** 資料夾，然後選取**「傳送至」**\>**「壓縮 (zipped) 資料夾」**。
4. 聯絡 Tableau 網站上的 [Tableau 技術支援](https://www.tableau.com/zh-tw/support/case) 。
    
    **附註：**如果您在步驟 2 中建立的 .zip 檔案大於 5 MB，請參閱 Tableau 知識庫中的[傳送大型檔案](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=zh-tw)。
5. 找到並啟動 Bridge。如果用戶端以前在服務模式下執行，請確保在用戶端中選擇該服務。

## 清空問題疑難排解

### 排空未執行

- **檢查設定**：驗證正在執行的處理序所使用的設定檔中，`enableDraining` 處於使用中狀態。
- **驗證停止方法**：確保容器是正常停止（`docker stop`、`podman stop` 和 Pod 刪除），而非強制終止（`docker kill`、`kill -9` 或寬限期為 0）。
- **檢查寬限期**：確認協調程式寬限期足夠長，可讓清空作業開始。

### 容器關閉期間重新整理失敗

- **延長協調器逾時**：請確保容器執行階段寬限期（`--time` 或 `terminationGracePeriodSeconds`）設定為高於 `drainingTimeOutInSeconds` 的值。
- **檢查記錄檔是否有逾時上限**：檢視記錄檔以確認有效逾時持續時間與您設定的值相符。
- **檢閱具體作業錯誤**：檢查 Tableau Cloud 上的作業執行記錄檔，以確認失敗原因是否為過早的 `SIGKILL` 或外部重新整理錯誤。