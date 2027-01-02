---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd6f49c7384eefac74921625feeded2273ddfb81d6720e7b8199e06334c40305
title: 活動記錄檔站台事件類型參考
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/activity_log_schema.md
canonical_url: https://help.tableau.com/current/online/zh-tw/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11a3326591d9f3ac5f0d56d4b724352e293b95f56d29cfaebb0460a1c6d40509
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 活動記錄檔站台事件類型參考

本主題會介紹活動記錄檔站台事件類型和屬性。有關租用戶事件的資訊，請參閱[活動記錄檔租用戶事件類型參考](https://help.tableau.com/current/online/zh-tw/activity_log_tenant_schema.htm)。

## 事件類型詳細資料

以下內容會介紹活動記錄檔中的站台事件類型和屬性。請使用右側按字母順序排列的事件類型清單，或使用 **ctrl/cmd-f** 直接前往您想到的關鍵字。

**附註：**事件的時間戳記以 ISO 8601 UTC 記錄。

## 通用屬性

此表包含所有活動記錄檔站台事件的通用屬性。有關事件特定的屬性，請檢閱本主題中的個別事件表。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorUserId</td><td>整數</td><td>執行啟動事件之動作的使用者的 ID</td></tr><tr><td>actorUserLuid</td><td>字串</td><td>執行啟動事件之動作的使用者的 LUID</td></tr><tr><td>eventOutcome</td><td>字串</td><td>表示作業的最終結果。可能的值有：<ul><li><b>success:</b>嘗試的作業已成功完成。</li><li><b>unauthorized:</b>起始使用者無權執行作業。</li><li><b>client_error:</b>由於用戶端/呼叫端的原因，作業失敗。例如，API 請求參數無效、用戶端連線逾時或節流。</li><li><b>internal_error:</b>由於意外的內部錯誤，作業失敗。</li></ul><p class="note"><b>附註：</b>目前並非所有活動記錄檔事件都使用 eventResult 屬性。對於不支援的事件（例如登入或存取事件），該值將為 NULL。要審核登入請求成功或失敗，請使用 <a href="#login-authentication">login_authentication</a> 事件和 <code>status</code> 屬性。</p></td></tr><tr><td>eventOutcomeReason</td><td>字串</td><td>提供有關事件結果的其他詳細資訊</td></tr><tr><td>eventProcessedTime</td><td>字串</td><td>事件在活動記錄檔中可用時的時間戳記。此屬性適用於 2026 年 3 月的 Hyperforce 移轉後寫入的事件。若要查看事件發生時的時間戳記，請使用 <code>eventTime</code> 屬性。</td></tr><tr><td>eventTime</td><td>字串</td><td>事件發生時的時間戳記</td></tr><tr><td>initiatingUserId</td><td>整數</td><td>啟動使用者的 ID。此值通常與 <code>actorUserId</code> 相同，僅在委派驗證（例如受信任票證或模擬）時有所不同。在模擬期間，它是啟動工作階段的管理使用者的 ID。工作階段沒有啟動使用者或不存在工作階段時，<code>initiatingUserId</code> 會使用 <code>actorUserId</code> 的值。</td></tr><tr><td>initiatingUserLuid</td><td>字串</td><td>啟動使用者的 ID。如果是模擬，則它是啟動模擬的管理使用者的 LUID。如果是標準登入，則該值與 <code>actorUserLuid</code> 相同。</td></tr><tr><td>licensingRoleName</td><td>字串</td><td>事件發生時使用者的授權角色名稱</td></tr><tr><td>siteLuid</td><td>字串</td><td>發生事件的 Tableau 站台 LUID</td></tr><tr><td>siteRoleId</td><td>整數</td><td>使用者的站台角色 ID。值 0 = SiteAdministratorExplorer、1 = SupportUser、2 = ExplorerCanPublish、3 = Explorer、7 = Guest、8 = Unlicensed、9 = Viewer、10 = Creator 和 11 = SiteAdministratorCreator。</td></tr><tr><td>systemAdminLevel</td><td>整數</td><td>指明使用者是否為系統管理員。值 10 = 管理員，0 = 非管理員。</td></tr></tbody></table>

## add\_delete\_group\_to\_group\_set

從群組集中新增或刪除群組時，會記錄 `add_delete_group_to_group_set` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupId</td><td>整數</td><td>群組的 ID</td></tr><tr><td>groupLuid</td><td>字串</td><td>群組的 LUID</td></tr><tr><td>groupSetId</td><td>整數</td><td>群組集的 ID</td></tr><tr><td>groupSetLuid</td><td>字串</td><td>群組集的 LUID</td></tr><tr><td>groupSetOperation</td><td>字串</td><td>群組集作業，向群組集中新增或刪除使用者</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## add\_delete\_user\_to\_group

從群組中新增或移除使用者時，會記錄 `add_delete_user_to_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupId</td><td>整數</td><td>群組的 ID</td></tr><tr><td>groupLuid</td><td>字串</td><td>群組的 LUID</td></tr><tr><td>groupOperation</td><td>字串</td><td>群組作業，向群組中新增或刪除使用者</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>userId</td><td>整數</td><td>使用者的 ID</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的 LUID</td></tr></tbody></table>

## activity\_log\_settings\_change

管理員變更活動記錄檔設定時，會發生 `activity_log_settings_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>errorCode</td><td>字串</td><td>變更活動記錄檔設定時產生的錯誤代碼</td></tr><tr><td>newAwsAccountNumber</td><td>字串</td><td>將接收活動記錄檔事件的新 AWS 帳號</td></tr><tr><td>newKmsKeyArn</td><td>字串</td><td>Amazon S3 儲存貯體的新 AWS 金鑰管理服務 (KMS) 單一區域金鑰</td></tr><tr><td>newS3BucketName</td><td>字串</td><td>將接收活動記錄檔事件的新 AWS S3 儲存貯體</td></tr><tr><td>oldAwsAccountNumber</td><td>字串</td><td>先前接收活動記錄檔事件的 AWS 帳號</td></tr><tr><td>oldKmsKeyArn</td><td>字串</td><td>Amazon S3 儲存貯體的先前 AWS 金鑰管理服務 (KMS) 單一區域金鑰</td></tr><tr><td>oldS3BucketName</td><td>字串</td><td>先前接收活動記錄檔事件的 AWS S3 儲存貯體</td></tr><tr><td>operationType</td><td>字串</td><td>作業類型，建立、更新或刪除。</td></tr><tr><td>platform</td><td>字串</td><td>記錄變更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字串</td><td>平台的版本，例如 2024.3.0。</td></tr></tbody></table>

## archive\_content

使用資源回收筒從站台永久刪除內容時，會發生 `archive_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentId</td><td>整數</td><td>已封存內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>已封存內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>已封存內容的名稱</td></tr><tr><td>contentType</td><td>字串</td><td>已封存內容的類型</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## background\_job

`background_job` 事件會記錄有關作為背景工作執行之作業的資訊。對於每個作業，都會建立一個事件來記錄其各種狀態，包括啟動時間、佇列、開始時間以及成功或失敗。

**附註：**只有此事件類型的部分資料可透過 API 取得。若要查看完整的事件記錄檔，請設定活動記錄檔，以將記錄檔資料傳送到 Amazon S3 儲存貯體進行分析。有關詳細資訊，請參閱[設定活動記錄](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>args</td><td>字串</td><td>作業的引數</td></tr><tr><td>duration</td><td>長整數</td><td>作業的持續時間</td></tr><tr><td>eventInitiatedTime</td><td>字串</td><td>作業的開始時間</td></tr><tr><td>eventState</td><td>字串</td><td><p>作業的狀態</p></td></tr><tr><td>isRunNow</td><td>布林值</td><td><p>表示作業是透過按一下站台上的「立即執行」選項或使用 REST API 手動啟動，還是由排程觸發。</p><p><b>附註：</b>從 2024 年 4 月開始，由排程觸發的作業 (<code>False</code>) 包含資料表中列出的所有屬性的資料。手動啟動作業的屬性 (<code>True</code>) 正在積極開發中，並暫定包含在未來版本中。</p></td></tr><tr><td>jobId</td><td>整數</td><td>作業的 ID</td></tr><tr><td>jobLuid</td><td>字串</td><td>作業的 LUID</td></tr><tr><td>jobType</td><td>字串</td><td><p>識別與事件關聯的背景作業類型</p><p><b>附註：</b>從 2024 年 4 月開始，僅 <code> IncrementExtracts</code>、<code>RefreshExtracts</code> 和 <code>RefreshExtractsViaBridge</code> 作業包含資料表中列出的所有屬性的資料。其他作業類型的屬性正在積極開發中，並暫定包含在未來版本中。</p></td></tr><tr><td>notes</td><td>字串</td><td>作業的說明</td></tr><tr><td>objLuid</td><td>字串</td><td>某些工作特定於特定工作簿或資料來源。在這種情況下，object_luid 是工作簿或資料來源表中相關項目的主索引鍵，如 obj_type 所示。</td></tr><tr><td>objName</td><td>字串</td><td>關聯物件的名稱。與 obj_luid 結合使用，如前所述。</td></tr><tr><td>objOwnerLuid</td><td>字串</td><td>對擁有作業目標物件的使用者的外部索引鍵引用</td></tr><tr><td>objOwnerName</td><td>字串</td><td>擁有作業目標物件的使用者的名稱</td></tr><tr><td>objRepositoryUrl</td><td>字串</td><td><p>唯一識別工作簿或資料來源，並在 URL 中引用物件時使用。該值源自於工作簿或資料來源名稱中的 ASCII 字元。</p></td></tr><tr><td>objRevision</td><td>字串</td><td>修訂編號。從 1.0 開始，並在每次重新發佈時按 0.1 遞增。</td></tr><tr><td>objSize</td><td>整數</td><td>用於儲存作業目標物件資訊的位元組數</td></tr><tr><td>objType</td><td>字串</td><td>工作簿或資料來源。與 obj_luid 結合使用。</td></tr><tr><td>podName</td><td>字串</td><td>處理作業的 Tableau Pod 的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>對其中存在作業目標物件的專案的外部索引鍵引用</td></tr><tr><td>projectName</td><td>字串</td><td>包含作業目標物件的專案的名稱</td></tr><tr><td>projectOwnerEmail</td><td>字串</td><td>擁有包含作業目標物件之專案的使用者的電子郵件地址</td></tr><tr><td>projectOwnerLuid</td><td>字串</td><td>對擁有包含作業目標物件之專案的使用者的外部索引鍵引用</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>工作的排程 LUID；若作業是手動啟動的，則可能為 NULL</td></tr><tr><td>scheduleName</td><td>字串</td><td>工作的排程名稱；若作業是手動啟動的，則可能為 NULL</td></tr><tr><td>siteId</td><td>整數</td><td>站台的 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>taskId</td><td>整數</td><td>工作的 ID；若作業是手動啟動的，則可能為 NULL。</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 LUID；若作業是手動啟動的，則可能為 NULL。</td></tr><tr><td>timeZone</td><td>整數</td><td>作業的時區</td></tr></tbody></table>

## bridge\_client\_register

註冊 Tableau Bridge 事件時，會發生 `bridge_client_register` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>agentName</td><td>字串</td><td>與事件關聯的 Bridge 用戶端的名稱</td></tr><tr><td>deviceId</td><td>字串</td><td>Bridge 用戶端產生的裝置 ID</td></tr><tr><td>poolId</td><td>字串</td><td>指派給 Bridge 用戶端的集區的 ID</td></tr><tr><td>siteId</td><td>字串</td><td>Bridge 用戶端進行註冊的站台的 ID</td></tr><tr><td>timeZoneId</td><td>字串</td><td>Bridge 用戶端註冊的時區</td></tr><tr><td>userName</td><td>字串</td><td>註冊 Bridge 用戶端的使用者的名稱</td></tr></tbody></table>

## bridge\_client\_status

`bridge_client_status` 事件會記錄 Tableau Bridge 用戶端的連線狀態和中繼資料。使用此事件可監視站台上 Bridge 用戶端的健康、版本和集區指派。

此事件在以下情況中發生：

- 用戶端中斷連線。狀態檢查每 30 秒進行一次。若用戶端沒有回應，系統會記錄中斷連線。
- 用戶端重新連線。
- 用戶端保持連線 24 小時。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>bridgeClientComputerName</td><td>字串</td><td>安裝 Bridge 用戶端的電腦名稱</td></tr><tr><td>bridgeClientConnectionStatus</td><td>字串</td><td>Bridge 用戶端的連線狀態。<code>Connected</code> 或 <code>Disconnected</code>。</td></tr><tr><td>bridgeClientDeviceLuid</td><td>字串</td><td>Bridge 用戶端電腦的 LUID</td></tr><tr><td>bridgeClientLastConnectedTime</td><td>字串</td><td>Bridge 用戶端上次成功連線的日期和時間</td></tr><tr><td>bridgeClientOperationSystem</td><td>字串</td><td>Bridge 用戶端電腦上執行的作業系統。<code>Windows</code> 或 <code>Linux</code>。</td></tr><tr><td>bridgeClientOwnerLuid</td><td>字串</td><td>註冊 Bridge 用戶端的使用者的 LUID</td></tr><tr><td>bridgeClientOwnerName</td><td>字串</td><td>註冊 Bridge 用戶端的使用者的名稱</td></tr><tr><td>bridgeClientVersion</td><td>字串</td><td>Tableau Bridge 用戶端軟體的版本</td></tr><tr><td>poolLuid</td><td>字串</td><td>連線狀態變更時，Bridge 用戶端被指派到的集區的 LUID</td></tr><tr><td>siteId</td><td>字串</td><td>Bridge 用戶端進行註冊的站台的 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Bridge 用戶端進行註冊的站台的名稱</td></tr></tbody></table>

## bridge\_job

`bridge_job` 事件會追蹤 Tableau Bridge 用戶端執行的作業。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>bridgeClientComputerName</td><td>字串</td><td>Bridge 用戶端電腦的名稱</td></tr><tr><td>bridgeClientDeviceLuid</td><td>字串</td><td>Bridge 用戶端主機電腦的裝置 LUID</td></tr><tr><td>bridgeClientOwnerLuid</td><td>字串</td><td>建立 Bridge 用戶端的使用者的 LUID</td></tr><tr><td>bridgeClientOwnerName</td><td>字串</td><td>建立 Bridge 用戶端的使用者的名稱</td></tr><tr><td>bridgeClientVersion</td><td>字串</td><td>電腦上安裝的 Bridge 用戶端的版本</td></tr><tr><td>duration</td><td>長整數</td><td>作業執行所花費的時間（以毫秒為單位）。</td></tr><tr><td>eventState</td><td>字串</td><td>作業的狀態</td></tr><tr><td>jobId</td><td>整數</td><td>作業的 ID</td></tr><tr><td>jobLuid</td><td>字串</td><td>作業的 LUID</td></tr><tr><td>jobType</td><td>字串</td><td>作業的類型</td></tr><tr><td>notes</td><td>字串</td><td>有關作業的說明</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。其用作工作簿或資料來源表中的主索引鍵，如 <code>objType</code> 欄位所示。</td></tr><tr><td>objName</td><td>字串</td><td>關聯物件（工作簿或資料來源）的名稱。與 <code>objLuid</code> 一起使用，以唯一識別物件。</td></tr><tr><td>objRepositoryUrl</td><td>字串</td><td>關聯物件（工作簿或資料來源）的唯一名稱，由名稱中的 ASCII 字元衍生而來，可用於 URL 中引用該物件。</td></tr><tr><td>objRevision</td><td>字串</td><td>修訂編號。從 1.0 開始，並在每次重新發佈時按 0.1 遞增。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 <code>objLuid</code> 一起使用，以唯一識別物件。</td></tr><tr><td>poolId</td><td>字串</td><td>Bridge 用戶端指派到的集區的 ID</td></tr><tr><td>poolName</td><td>字串</td><td>Bridge 用戶端指派到的集區的名稱</td></tr><tr><td>siteId</td><td>字串</td><td>Bridge 用戶端進行註冊的站台的 ID</td></tr><tr><td>siteName</td><td>字串</td><td>與 Bridge 用戶端關聯的站台的名稱</td></tr></tbody></table>

## capacity\_utilization

`capacity_utilization` 事件描述每個站台和容量類型的容量耗用層級。每 5 分鐘記錄一個事件。若容量類型在該時間內沒有活動，則不會記錄事件。事件涵蓋使用率區間，這是用於衡量和報告容量使用情況與限制的時間視窗。事件中的值反映區間內的尖峰測量值，而非平均值。由於這些值各自獨立達到尖峰，因此其最高點可能會出現在區間內的不同時間。因此，`capacityConsumed` 除以 `capacityLimit` 可能不等於 `percentageCapacityConsumed`。

您可以將此事件的資料與您自己基於記錄檔的監視工具搭配使用，以追蹤並視覺化租用戶中所有站台的容量使用率。您也可以使用 [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader)（GitHub 上的開放原始碼工具）。

**附註：**根據您的授權版本，活動記錄檔可能包含不適用於站台的容量類型的容量使用率事件。Tableau Cloud Manager 中顯示的容量耗用對於您的授權版本而言仍然準確。有關更多資訊，請參閱 Salesforce 說明中的 [容量使用率已知問題](https://help.salesforce.com/s/issue?id=a02g700000BAGuo)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>capacityConsumed</td><td>長整數</td><td>使用率區間內耗用的容量。<code>capacityLimitStrategy</code> 為 <code>concurrency</code> 時，此值為尖峰同時使用量。對於 <code>fixed_window</code> 或 <code>rolling_window</code>，則為尖峰耗用。</td></tr><tr><td>capacityLimit</td><td>長整數</td><td>區間內配置給站台此容量類型的總容量。</td></tr><tr><td>capacityLimitStrategy</td><td>字串</td><td>用於限制與衡量容量耗用的策略。可能的值有：<ul><li><b>concurrency：</b>最大同時使用量。</li><li><b>fixed_window:</b>在按排程重設的固定時間視窗內的使用量。</li><li><b>rolling_window:</b>在滾動時間視窗內的使用量，會進行累加式調整。</li></ul></td></tr><tr><td>capacityName</td><td>字串</td><td>容量類型的正式名稱。</td></tr><tr><td>percentageCapacityConsumed</td><td>整數</td><td>區間內尖峰容量耗用佔限制的百分比，四捨五入為整數。例如，72.6% 的尖峰使用率會報告為 73。對於在該時間未嚴格強制執行限制的容量類型，此值可能超過 100。</td></tr><tr><td>utilizationIntervalDurationSeconds</td><td>長整數</td><td>使用率區間的長度，以秒為單位。區間開始於 <code>utilizationIntervalStartTime</code>，並持續此屬性指定的秒數。此屬性與 <code>utilizationIntervalStartTime</code> 會始終一併包含在內。</td></tr><tr><td>utilizationIntervalStartTime</td><td>字串</td><td>使用率區間開始的時間戳記。事件中的所有測量都發生在此時間或之後。此屬性與 <code>utilizationIntervalDurationSeconds</code> 會始終一併包含在內。</td></tr></tbody></table>

## content\_owner\_change

內容擁有者變更時，會記錄 `content_owner_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentId</td><td>整數</td><td>擁有者已變更的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>擁有者已變更的內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>擁有者已變更的內容的名稱</td></tr><tr><td>contentType</td><td>字串</td><td>內容的類型，例如資料來源、工作簿或檢視</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>newOwnerId</td><td>整數</td><td>新內容擁有者的 ID</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新內容擁有者的 LUID</td></tr><tr><td>oldOwnerId</td><td>整數</td><td>舊內容擁有者的 ID</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>舊內容擁有者的 LUID</td></tr></tbody></table>

## create\_delete\_group

建立或刪除群組時，會記錄 `create_delete_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupDomain</td><td>字串</td><td>群組的網域，例如 local</td></tr><tr><td>groupId</td><td>整數</td><td>群組的 ID</td></tr><tr><td>groupLuid</td><td>字串</td><td>群組的 LUID</td></tr><tr><td>groupName</td><td>字串</td><td>權限已變更的群組的名稱</td></tr><tr><td>groupOperation</td><td>字串</td><td>群組作業，建立或刪除</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## create\_delete\_group\_set

建立或刪除群組集時，會記錄 `create_delete_group_set` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupSetId</td><td>整數</td><td>群組集的 ID</td></tr><tr><td>groupSetLuid</td><td>字串</td><td>群組集的 LUID</td></tr><tr><td>groupSetName</td><td>字串</td><td>已建立或刪除的群組集的名稱</td></tr><tr><td>groupSetOperation</td><td>字串</td><td>群組集作業，建立或刪除</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## create\_permissions

建立新的明確權限規則時，會記錄 `create_permissions` 事件。

**附註：** 已於 2024 年 10 月棄用。使用[set\_permissions](#set-permissions)事件代替。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td>權限已變更的內容類型，例如專案或工作簿</td></tr><tr><td>capabilityId</td><td>整數</td><td>功能的 ID。功能是可以對內容執行動作的能力，例如檢視、篩選、下載或刪除</td></tr><tr><td>capabilityValue</td><td>字串</td><td>功能說明</td></tr><tr><td>contentId</td><td>整數</td><td>權限已更新的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容項目的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>權限已更新的內容的名稱</td></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>granteeValue</td><td>字串</td><td>更新的權限值，例如「user allow」或「group allow」</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## delete\_all\_permissions

刪除內容的所有明確權限規則時（通常在刪除內容時），會記錄 `delete_all_permissions` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td>權限已變更的內容類型，例如專案或工作簿</td></tr><tr><td>contentId</td><td>整數</td><td>權限已更新的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>權限已更新的內容的名稱</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## delete\_permissions

透過 REST API 從內容項目移除明確的權限規則時，會記錄 `delete_permissions` 事件。有關詳細資訊，請參閱 Tableau REST API 說明中的[權限方法](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_permissions.htm)。

移除權限的其他方式會記錄為不同的事件：

- 在「權限」對話方塊中移除功能會記錄為 `set_permissions` 事件，`permissionType` 為 `unspecified`，因為承授者的整個權限集已被取代。
- 刪除內容會記錄為 `delete_all_permissions`。
- 刪除使用者或群組會記錄為 `delete_permissions_grantee`。

若要擷取所有權限移除，請監視 `set_permissions`、`delete_all_permissions` 和 `delete_permissions_grantee`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td>權限已變更的內容類型，例如專案或工作簿</td></tr><tr><td>capabilityId</td><td>整數</td><td>功能的 ID。功能是可以對內容執行動作的能力，例如檢視、篩選、下載或刪除</td></tr><tr><td>capabilityValue</td><td>字串</td><td>功能說明</td></tr><tr><td>contentId</td><td>整數</td><td>權限已更新的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>權限已更新的內容的名稱</td></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID。若承授者最近已刪除，或 LUID 查閱服務無法使用，此值可能為 null。<code>granteeId</code> 屬性始終存在。</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>granteeValue</td><td>字串</td><td>更新的權限值，例如「user allow」或「group allow」</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## delete\_permissions\_grantee

刪除使用者或群組的所有明確權限規則時（通常在刪除使用者或群組時），會記錄 `delete_permissions_grantee` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID。若承授者最近已刪除，或 LUID 查閱服務無法使用，此值可能為 null。<code>granteeId</code> 屬性始終存在。</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## display\_sheet\_tabs

工作簿上的「索引標籤式檢視」值更新時，會記錄 `display_sheet_tabs` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>workbookId</td><td>整數</td><td>工作簿的 ID</td></tr></tbody></table>

## hist\_access\_authoring\_view

使用者製作檢視時，會記錄 `hist_access_authoring_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_access\_datasource

使用者存取資料來源時，會記錄 `hist_access_datasource` 事件。

**附註：**只有此事件類型的部分資料可透過 API 取得。若要查看完整的事件記錄檔，請設定活動記錄檔，以將記錄檔資料傳送到 Amazon S3 儲存貯體進行分析。有關詳細資訊，請參閱[設定活動記錄](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_access\_datasource\_remotely

使用者存取 Tableau Bridge 中的資料來源後，會記錄 `hist_access_datasource_remotely` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_access\_metric

使用者在站台上與指標互動時，會記錄 `hist_access_metric` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的自訂檢視的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含指標的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含指標的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視的唯一 ID</td></tr></tbody></table>

## hist\_access\_summary\_data

使用者存取「摘要資料」窗格時，會記錄 `hist_access_summary_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td><p>上次累加式擷取重新整理發生時的時間戳記</p></td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td><p>包含工作簿的專案的唯一 ID。用作外部索引鍵。</p></td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td><p>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</p></td></tr><tr><td>sheetName</td><td>字串</td><td>存取資料的工作表的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_access\_underlying\_data

使用者存取「完整資料」窗格時，會記錄 `hist_access_underlying_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td><p>上次累加式擷取重新整理發生時的時間戳記</p></td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td><p>包含工作簿的專案的唯一 ID。用作外部索引鍵。</p></td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td><p>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</p></td></tr><tr><td>sheetName</td><td>字串</td><td>存取資料的工作表的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_access\_view

使用者存取檢視時，會記錄 `hist_access_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorExternalId</td><td>字串</td><td>執行使用者的外部 ID。這是一個不透明的識別碼，取決於執行者類型，但例如可以是使用者電子郵件。也可以顯示透過隨需存取存取內容的使用者的識別碼。</td></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_activate\_site

啟用 Tableau 站台時，會記錄 `hist_activate_site event` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_add\_user\_to\_group

將使用者新增至群組時，會記錄 `hist_add_user_to_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字串</td><td>群組的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>群組的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>新增到群組的使用者的 LUID</td></tr><tr><td>userName</td><td>字串</td><td>新增到群組的使用者的名稱</td></tr></tbody></table>

## hist\_append\_to\_datasource\_extract

資料新增到資料擷取時，會記錄 `hist_append_to_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_bulk\_delete\_columns

從資料來源刪除欄時，會記錄 `hist_bulk_delete_columns` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字串</td><td>欄的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>已發佈欄說明</td></tr><tr><td>name</td><td>字串</td><td>已發佈欄的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>欄擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>欄擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td><p>包含欄的專案的 LUID</p></td></tr><tr><td>projectName</td><td>字串</td><td>包含欄的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_change\_collection\_ownership

集合擁有者變更時，會記錄 `hist_change_collection_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字串</td><td>集合的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>集合說明</td></tr><tr><td>name</td><td>字串</td><td>集合的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新集合擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新集合擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前集合擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前集合擁有者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>集合擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>集合擁有者的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_change\_data\_role\_ownership

資料角色擁有權變更時，會記錄 `hist_change_data_role_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字串</td><td>資料角色的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>資料角色說明</td></tr><tr><td>name</td><td>字串</td><td>資料角色的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新資料角色擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新資料角色擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前資料角色擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前資料角色擁有者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料角色擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料角色擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料角色的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料角色的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_change\_database\_contact

變更資料庫聯絡人時，會記錄 `hist_change_database_contact` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字串</td><td>資料庫的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>資料庫說明</td></tr><tr><td>name</td><td>字串</td><td>資料庫的名稱</td></tr><tr><td>newContactLuid</td><td>字串</td><td>新聯絡人的 LUID</td></tr><tr><td>newContactName</td><td>字串</td><td>新聯絡人的名稱</td></tr><tr><td>oldContactLuid</td><td>字串</td><td>先前聯絡人的 LUID</td></tr><tr><td>oldContactName</td><td>字串</td><td>先前聯絡人的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料庫擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料庫擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料庫的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料庫的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_change\_datasource\_ownership

變更資料來源擁有者時，會記錄 `hist_change_datasource_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新資料來源擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新資料來源擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前資料來源擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前資料來源擁有者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_change\_flow\_ownership

變更流程擁有者時，會記錄 `hist_change_flow_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新流程擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新流程擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前流程擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前流程擁有者的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_change\_metric\_ownership

變更指標擁有者時，會記錄 `hist_change_metric_ownership` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的自訂檢視的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新指標擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新指標擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前指標擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前指標擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含指標的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含指標的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視的唯一 ID</td></tr></tbody></table>

## hist\_change\_project\_ownership

專案擁有權變更時，會記錄 `hist_change_project_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>專案說明</td></tr><tr><td>name</td><td>字串</td><td>專案的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新專案擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新專案擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前專案擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前專案擁有者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>專案擁有者的 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>專案擁有者的名稱</td></tr><tr><td>parentProjectLuid</td><td>字串</td><td>父專案的 LUID。對於最上層專案，該值為 Null。</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>字串</td><td>專案的狀態。預設值為使用中。任何其他值都表示專案處於非使用中狀態。</td></tr></tbody></table>

## hist\_change\_published\_connection\_ownership

已發佈連線擁有權變更時，會記錄 `hist_change_published_connection_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>activated</td><td>布林值</td><td>表示已發佈連線是否可供使用</td></tr><tr><td>description</td><td>字串</td><td>已發佈連線說明</td></tr><tr><td>name</td><td>字串</td><td>已發佈連線的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新的已發佈連線擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新的已發佈連線擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前已發佈連線擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前已發佈連線擁有者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>已發佈連線擁有者的 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>已發佈連線擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含已發佈連線的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含已發佈連線的專案的名稱</td></tr><tr><td>publishedConnectionLuid</td><td>字串</td><td>已發佈連線的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_change\_site\_extract\_encryption\_mode

historical\_events 中的舊版變更站台擷取加密模式事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_change\_table\_contact

資料表聯絡人變更時，會記錄 `hist_change_table_contact` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>資料表說明</td></tr><tr><td>name</td><td>字串</td><td>資料表的名稱</td></tr><tr><td>newContactLuid</td><td>字串</td><td>新聯絡人的 LUID</td></tr><tr><td>newContactName</td><td>字串</td><td>新聯絡人的名稱</td></tr><tr><td>oldContactLuid</td><td>字串</td><td>先前聯絡人的 LUID</td></tr><tr><td>oldContactName</td><td>字串</td><td>先前聯絡人的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料表擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料表擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料表的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料表的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>tableLuid</td><td>字串</td><td>資料表的唯一 ID</td></tr></tbody></table>

## hist\_change\_workbook\_ownership

工作簿擁有權變更時，會記錄 `hist_change_workbook_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td><p>上次累加式擷取重新整理發生時的時間戳記</p></td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新專案擁有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字串</td><td>新專案擁有者的名稱</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>先前專案擁有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字串</td><td>先前專案擁有者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>工作簿擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td><p>包含工作簿的專案的唯一 ID。用作外部索引鍵。</p></td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td><p>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</p></td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_create\_collection

使用者建立集合時，會記錄 `hist_create_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字串</td><td>集合的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>集合說明</td></tr><tr><td>name</td><td>字串</td><td>集合的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>集合擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>集合擁有者的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_create\_column

使用者建立欄時，會記錄 `hist_create_column` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字串</td><td>欄的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>欄說明</td></tr><tr><td>name</td><td>字串</td><td>欄的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>欄擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>欄擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含欄的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含欄的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_create\_data\_quality\_indicator

使用者建立資料品質警告時，會記錄 `hist_create_data_quality_indicator` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataQualityIndicatorLuid</td><td>字串</td><td>資料品質指標的唯一 ID</td></tr><tr><td>dataQualityType</td><td>字串</td><td>資料品質指標的類型 警告、已棄用、過時資料、維護中、敏感資料或自訂值。</td></tr><tr><td>isActive</td><td>布林值</td><td>表示資料品質指標是否處於使用中狀態</td></tr><tr><td>isSevere</td><td>布林值</td><td>表示資料品質指標是否嚴重</td></tr><tr><td>message</td><td>字串</td><td>資料品質指標訊息</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userDisplayName</td><td>字串</td><td>建立或修改資料品質指標的使用者的顯示名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>建立或修改資料品質指標的使用者的 LUID</td></tr></tbody></table>

## hist\_create\_database

使用者建立資料庫時，會記錄 `hist_create_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字串</td><td>資料庫的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>資料庫說明</td></tr><tr><td>name</td><td>字串</td><td>資料庫的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料庫擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料庫擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料庫的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料庫的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_create\_datasource\_extracts

建立新的資料來源擷取時，會記錄 `hist_create_datasource_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>包含有關資料來源的詳細資料的訊息</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_create\_datasource\_task

建立新的資料來源工作時，會記錄 `hist_create_datasource_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若工作處於非使用中狀態，則觸發排程時不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td><p>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</p></td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>工作標題。提供有關工作的附加資訊。</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_create\_datasource\_trigger

`hist_create_datasource_trigger` 事件可具體說明導致建立資料來源的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_create\_flow\_task

建立新的流程工作時，會記錄 `hist_create_flow_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若工作處於非使用中狀態，則觸發排程時不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td><p>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</p></td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>工作標題。提供有關工作的附加資訊。</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_create\_flow\_trigger

`hist_create_flow_trigger` 事件可具體說明導致建立流程的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_create\_group

建立群組時，會記錄 `hist_create_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字串</td><td>群組的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>群組的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_create\_linked\_task

建立循序執行的已連結工作時，會記錄 `hist_create_linked_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td><p>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</p></td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>工作標題。提供有關工作的附加資訊。</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_create\_materialized\_views

`hist_create_materialized_views` 事件會記錄在工作簿上成功建立具體化檢視的情況。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>動作的詳細資料（為何建立或刪除具體化檢視）。</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>eventType</td><td>字串</td><td>事件的類型。建立、刪除、加密、解密具體化檢視或更新其金鑰。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_create\_metric

使用者在站台上建立指標時，會記錄 `hist_create_metric` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr></tbody></table>

## hist\_create\_project

使用者在站台上建立專案時，會記錄 `hist_create_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>專案說明</td></tr><tr><td>name</td><td>字串</td><td>專案的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>專案擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>專案擁有者的名稱</td></tr><tr><td>parentProjectLuid</td><td>字串</td><td>父專案的 LUID。對於最上層專案，該值為 Null。</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的唯一識別碼</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>字串</td><td>專案的狀態。預設值為使用中。任何其他值都表示專案處於非使用中狀態。</td></tr></tbody></table>

## hist\_create\_schedule

使用者在站台上建立排程時，會記錄 `hist_create_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_create\_site

historical\_events 中的舊版建立站台事件

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_create\_subscription\_task

建立訂閱工作時，會記錄 `hist_create_subscription_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_create\_system\_user

新增系統使用者時，會記錄 `hist_create_system_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>電子郵件</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_create\_table

在站台上建立資料庫資料表時，會記錄 `hist_create_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>資料表說明</td></tr><tr><td>name</td><td>字串</td><td>資料表的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料表擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料表擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料表的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料表的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>tableLuid</td><td>字串</td><td>資料表的唯一 ID</td></tr></tbody></table>

## hist\_create\_user

將使用者新增至站台時，會記錄 `hist_create_user event`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>電子郵件</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_create\_workbook\_extracts

包含擷取的工作簿進行變更時，會記錄 `hist_create_workbook_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_create\_workbook\_task

對於工作簿相關的工作，會記錄 `hist_create_workbook_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_decrypt\_datasource\_extracts

historical\_events 中的舊版解密資料來源擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_decrypt\_datasource\_extracts\_request

historical\_events 中的舊版解密資料來源擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的唯一 ID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_decrypt\_flow\_draft\_extracts

historical\_events 中的舊版解密流程草稿擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_decrypt\_flow\_draft\_extracts\_request

historical\_events 中的舊版解密流程草稿擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_decrypt\_flow\_extracts

historical\_events 中的舊版解密流程擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本，每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_decrypt\_flow\_extracts\_request

historical\_events 中的舊版解密流程擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本，每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_decrypt\_materialized\_views

hist\_decrypt\_materialized\_views 事件會記錄在工作簿上成功解密具體化檢視的情況。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>動作的詳細資料（為何建立或刪除具體化檢視）。</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>eventType</td><td>字串</td><td>事件的類型。建立、刪除、加密、解密具體化檢視或更新其金鑰。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_decrypt\_site\_extracts\_request

historical\_events 中的舊版解密站台擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_decrypt\_workbook\_extracts

historical\_events 中的舊版解密工作簿擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_decrypt\_workbook\_extracts\_request

historical\_events 中的舊版解密工作簿擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_delete\_access\_token

使用者刪除存取權杖時，會記錄 `hist_delete_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>siteName</td><td>字串</td><td>刪除存取權杖的 Tableau 站台的名稱。</td></tr></tbody></table>

## hist\_delete\_collection

刪除集合時，會記錄 `hist_delete_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>集合說明</td></tr><tr><td>name</td><td>字串</td><td>集合的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有集合的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有集合的使用者的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_column

刪除資料庫欄時，會記錄 `hist_delete_column` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>欄說明</td></tr><tr><td>name</td><td>字串</td><td>欄的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有欄的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有欄的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含欄的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含欄的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_data\_quality\_indicator

刪除資料品質警告時，會記錄 `hist_delete_data_quality_indicator` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataQualityIndicatorLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>dataQualityType</td><td>字串</td><td>資料品質指標的類型</td></tr><tr><td>isActive</td><td>布林值</td><td>表示資料品質指標是否處於使用中狀態</td></tr><tr><td>isSevere</td><td>布林值</td><td>表示資料品質指標是否嚴重</td></tr><tr><td>message</td><td>字串</td><td>資料品質篩選器訊息</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userDisplayName</td><td>字串</td><td>建立或修改資料品質指標的使用者的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>建立或修改資料品質指標的使用者的唯一 ID</td></tr></tbody></table>

## hist\_delete\_data\_role

刪除資料角色時，會記錄 `hist_delete_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料角色說明</td></tr><tr><td>name</td><td>字串</td><td>資料角色的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料角色擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料角色擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料角色的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料角色的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_database

刪除資料庫時，會記錄 `hist_delete_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料庫說明</td></tr><tr><td>name</td><td>字串</td><td>資料庫的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料庫擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料庫擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料庫的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料庫的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_datasource

刪除資料來源時，會記錄 `hist_delete_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_delete\_datasource\_task

刪除資料來源相關的工作時，會記錄 `hist_delete_datasource_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_delete\_datasource\_trigger

`hist_delete_datasource_trigger` 事件可具體說明導致刪除資料來源的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_delete\_expired\_refresh\_token

由該背景程式流程刪除一個過期重新整理權杖後會記錄 `hist_delete_expired_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>deviceName</td><td>字串</td><td>與重新整理權杖關聯的裝置名稱</td></tr><tr><td>refreshTokenGuid</td><td>字串</td><td>重新整理權杖的唯一識別碼</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_flow

刪除流程時，會記錄 `hist_delete_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_delete\_flow\_draft

刪除流程草稿時，會記錄 `hist_delete_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_delete\_flow\_task

刪除流程相關的工作時，會記錄 `hist_delete_flow_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_delete\_flow\_trigger

`hist_delete_flow_trigger` 事件可具體說明導致刪除流程的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_delete\_group

刪除群組時，會記錄 `hist_delete_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字串</td><td>群組的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>群組的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_linked\_task

刪除已連結並排定連續執行的工作時，會記錄 `hist_delete_linked_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_delete\_materialized\_views

`hist_delete_materialized_views` 事件會記錄在工作簿上成功刪除具體化檢視的情況

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>動作的詳細資料（為何建立或刪除具體化檢視）。</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>eventType</td><td>字串</td><td>事件的類型。建立、刪除、加密、解密具體化檢視或更新其金鑰。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_delete\_metric

刪除指標時，會記錄 `hist_delete_metric` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr></tbody></table>

## hist\_delete\_project

刪除專案時，會記錄 `hist_delete_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>專案說明</td></tr><tr><td>name</td><td>字串</td><td>專案的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>專案擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>專案擁有者的名稱</td></tr><tr><td>parentProjectLuid</td><td>字串</td><td>父專案的 LUID。對於最上層專案，該值為 Null。</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的唯一識別碼</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>字串</td><td>專案的狀態。預設值為使用中。任何其他值都表示專案處於非使用中狀態。</td></tr></tbody></table>

## hist\_delete\_refresh\_token\_session

刪除由重新整理權杖建立的工作階段後會記錄 `hist_delete_refresh_token_session` 事件。

**附註：**只有此事件類型的部分資料可透過 API 取得。若要查看完整的事件記錄檔，請設定活動記錄檔，以將記錄檔資料傳送到 Amazon S3 儲存貯體進行分析。有關詳細資訊，請參閱[設定活動記錄](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>deviceName</td><td>字串</td><td>與重新整理權杖關聯的裝置名稱</td></tr><tr><td>refreshTokenGuid</td><td>字串</td><td>重新整理權杖的唯一識別碼</td></tr><tr><td>sessionId</td><td>字串</td><td>工作階段 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_delete\_schedule

刪除排程時，會記錄 `hist_delete_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_delete\_site

刪除站台時，會記錄 `hist_delete_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_delete\_system\_user

刪除系統使用者時，會記錄 `hist_delete_system_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>電子郵件</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一識別碼</td></tr></tbody></table>

## hist\_delete\_table

刪除資料表時，會記錄 `hist_delete_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>資料表說明</td></tr><tr><td>name</td><td>字串</td><td>資料表的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料表擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料表擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料表的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料表的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>tableLuid</td><td>字串</td><td>唯一識別碼</td></tr></tbody></table>

## hist\_delete\_user

從站台刪除使用者時，會記錄 `hist_delete_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_delete\_user\_from\_group

從群組中移除使用者時，會記錄 `hist_delete_user_from_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字串</td><td>群組的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>群組的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>從群組中刪除的使用者的 LUID</td></tr><tr><td>userName</td><td>字串</td><td>從群組中刪除的使用者的名稱</td></tr></tbody></table>

## hist\_delete\_view

從站台刪除檢視時，會記錄 `hist_delete_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_delete\_workbook

刪除工作簿時，會記錄 `hist_delete_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_delete\_workbook\_task

刪除工作簿相關的工作時，會記錄 `hist_delete_workbook_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_disable\_linked\_task\_schedule

關閉已連結工作排程時，會記錄 `hist_disable_linked_task_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_disable\_schedule

關閉排程時，會記錄 `hist_disable_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_download\_datasource

從站台下載資料來源時，會記錄 `hist_download_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_download\_flow

從站台下載流程時，會記錄 `hist_download_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_download\_flow\_draft

從站台下載流程草稿時，會記錄 `hist_download_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_download\_workbook

從站台下載工作簿時，會記錄 `hist_download_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_enable\_linked\_task\_schedule

開啟已連結工作排程時，會記錄 `hist_enable_linked_task_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_enable\_schedule

開啟排程時，會記錄 `hist_enable_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_encrypt\_datasource\_extracts

historical\_events 中的舊版加密資料來源擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_encrypt\_datasource\_extracts\_request

historical\_events 中的舊版加密資料來源擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_encrypt\_flow\_draft\_extracts

historical\_events 中的舊版加密流程草稿擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_encrypt\_flow\_draft\_extracts\_request

historical\_events 中的舊版加密流程草稿擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_encrypt\_flow\_extracts

historical\_events 中的舊版加密流程擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本，每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_encrypt\_flow\_extracts\_request

historical\_events 中的舊版加密流程擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本，每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_encrypt\_materialized\_views

`hist_encrypt_materialized_views` 事件會記錄在工作簿上成功加密具體化檢視的情況。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>動作的詳細資料（為何建立或刪除具體化檢視）。</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>eventType</td><td>字串</td><td>事件的類型。建立、刪除、加密、解密具體化檢視或更新其金鑰。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_encrypt\_site\_extracts\_request

historical\_events 中的舊版加密站台擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_encrypt\_workbook\_extracts

historical\_events 中的舊版加密工作簿擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_encrypt\_workbook\_extracts\_request

historical\_events 中的舊版加密工作簿擷取請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_export\_summary\_data

從檢視中匯出摘要資料時，會記錄 `hist_export_summary_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetName</td><td>字串</td><td>存取資料的工作表的名稱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_export\_underlying\_data

從檢視中匯出完整資料時，會記錄 `hist_export_underlying_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetName</td><td>字串</td><td>存取資料的工作表的名稱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_hyper\_data\_update\_job

historical\_events 中的舊版 Hyper 資料更新作業事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>動作的詳細資料（為何更新資料）。</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>動作是否成功或失敗。</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_impersonate\_user

使用者 ID 被模擬時，會記錄 `hist_impersonate_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_increment\_datasource\_extract

累加式重新整理資料來源擷取時，會記錄 `hist_increment_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_increment\_workbook\_extracts

累加式重新整理工作簿中的擷取時，會記錄 `hist_increment_workbook_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_issue\_refresh\_token

簽發重新整理權杖或個人存取權杖 (PAT) 時，會記錄 `hist_issue_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>refreshTokenGuid</td><td>字串</td><td>重新整理權杖或 PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_lock\_site

鎖定站台時，會記錄 `hist_lock_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_login

使用者登入站台時，會記錄 `hist_login` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorExternalId</td><td>字串</td><td>執行使用者的外部 ID。這是一個不透明的識別碼，取決於執行者類型，但例如可以是使用者電子郵件。也可以顯示透過隨需存取存取內容的使用者的識別碼。</td></tr><tr><td>groupNames</td><td>字串</td><td>指派給在登入期間具有隨需存取權的使用者的群組名稱清單</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_login\_with\_pat

使用者使用個人存取權杖 (PAT) 登入時，會記錄 `hist_login_with_pat` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>clientId</td><td>字串</td><td>用於 PAT。用戶端 ID 通常是 Tableau UI 中顯示的 PAT 名稱。</td></tr><tr><td>createdAt</td><td>字串</td><td>首次建立 PAT 時的時間戳記</td></tr><tr><td>expiresAt</td><td>字串</td><td>PAT 過期時的時間戳記</td></tr><tr><td>lastUsedAt</td><td>字串</td><td>上次使用 PAT 時的時間戳記</td></tr><tr><td>refreshTokenGuid</td><td>字串</td><td>PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_logout

使用者登出站台時，會記錄 `hist_logout event` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_move\_data\_role

資料角色移動到新專案時，會記錄 `hist_move_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料角色說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>name</td><td>字串</td><td>資料角色的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料角色擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料角色擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料角色的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料角色的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr></tbody></table>

## hist\_move\_database

資料庫移動到新專案時，會記錄 `hist_move_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料庫說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>name</td><td>字串</td><td>資料庫的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料庫擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料庫擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料庫的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料庫的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr></tbody></table>

## hist\_move\_datasource

已發佈資料來源移動到新專案時，會記錄 `hist_move_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_move\_flow

流程移動到新專案時，會記錄 `hist_move_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr></tbody></table>

## hist\_move\_flow\_draft

流程草稿移動到新專案時，會記錄 `hist_move_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_move\_metric

指標移動到新專案時，會記錄 `hist_move_metric` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr></tbody></table>

## hist\_move\_project

移動專案時，會記錄 `hist_move_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>專案說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>name</td><td>字串</td><td>專案的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>專案擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>專案擁有者的名稱</td></tr><tr><td>parentProjectLuid</td><td>字串</td><td>父專案的 LUID。對於最上層專案，該值為 Null。</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的唯一識別碼</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr><tr><td>state</td><td>字串</td><td>專案的狀態。預設值為使用中。任何其他值都表示專案處於非使用中狀態。</td></tr></tbody></table>

## hist\_move\_published\_connection

已發佈連線移動到新專案時，會記錄 `hist_move_published_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>activated</td><td>布林值</td><td>已發佈連線是否可供使用</td></tr><tr><td>description</td><td>字串</td><td>已發佈連線說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>name</td><td>字串</td><td>已發佈連線的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有已發佈連線的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有已發佈連線的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>publishedConnectionLuid</td><td>字串</td><td>已發佈連線的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr></tbody></table>

## hist\_move\_table

資料表移動到新專案時，會記錄 `hist_move_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>資料表說明</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>name</td><td>字串</td><td>資料表的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料表擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料表擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料表的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料表的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr><tr><td>tableLuid</td><td>字串</td><td>唯一識別碼</td></tr></tbody></table>

## hist\_move\_workbook

工作簿移動到新專案時，會記錄 `hist_move_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>destinationProjectLuid</td><td>字串</td><td>目的地專案的唯一 ID</td></tr><tr><td>destinationProjectName</td><td>字串</td><td>目的地專案的名稱</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>sourceProjectLuid</td><td>字串</td><td>來源專案的唯一 ID</td></tr><tr><td>sourceProjectName</td><td>字串</td><td>來源專案的名稱</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_pause\_datasource\_extract\_refresh

暫停資料來源擷取重新整理時，會記錄 `hist_pause_datasource_extract_refresh` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_pause\_workbook\_extract\_refresh

暫停工作簿擷取重新整理時，會記錄 `hist_pause_workbook_extract_refresh` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_publish\_data\_role

發佈資料角色時，會記錄 `hist_publish_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料角色說明</td></tr><tr><td>name</td><td>字串</td><td>資料角色的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料角色擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料角色擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料角色的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料角色的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_publish\_datasource

在站台上發佈資料來源時，會記錄 `hist_publish_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_publish\_flow

在站台上發佈流程時，會記錄 `hist_publish_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_publish\_view

在站台上發佈檢視時，會記錄 `hist_publish_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_publish\_workbook

發佈工作簿時，會記錄 `hist_publish_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_redeem\_refresh\_token

兌換重新整理權杖或個人存取權杖 (PAT) 時，會記錄 `hist_redeem_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>refreshTokenGuid</td><td>字串</td><td>重新整理權杖或 PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_refresh\_datasource\_extract

重新整理資料擷取時，會記錄 `hist_refresh_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_refresh\_workbook\_extracts

重新整理工作簿中的擷取時，會記錄 `hist_refresh_workbook_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_rekey\_datasource\_extracts

historical\_events 中的舊版更新資料來源擷取金鑰事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_rekey\_flow\_draft\_extracts

historical\_events 中的舊版更新流程草稿擷取金鑰事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_rekey\_flow\_extracts

historical\_events 中的舊版更新流程擷取金鑰事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本，每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_rekey\_materialized\_views

hist\_rekey\_materialized\_views 事件會記錄在工作簿上成功更新具體化檢視金鑰的情況。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>動作的詳細資料（為何建立或刪除具體化檢視）。</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>eventType</td><td>字串</td><td>事件的類型。建立、刪除、加密、解密具體化檢視或更新其金鑰。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_rekey\_site\_extracts\_request

historical\_events 中的舊版變更更新站台擷取金鑰請求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_rekey\_workbook\_extracts

historical\_events 中的舊版更新工作簿擷取金鑰事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_rename\_collection

重新命名集合時，會記錄 `hist_rename_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>集合說明</td></tr><tr><td>formerName</td><td>字串</td><td>集合的原名稱</td></tr><tr><td>name</td><td>字串</td><td>集合的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有集合的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有集合的使用者的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_rename\_data\_role

重新命名資料角色時，會記錄 `hist_rename_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料角色說明</td></tr><tr><td>formerName</td><td>字串</td><td>資料角色的原名稱</td></tr><tr><td>name</td><td>字串</td><td>資料角色的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料角色擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料角色擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料角色的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料角色的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_rename\_datasource

重新命名資料來源時，會記錄 `hist_rename_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>formerName</td><td>字串</td><td>資料來源的原名稱</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_rename\_flow

重新命名流程時，會記錄 `hist_rename_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>formerName</td><td>字串</td><td>流程的原名稱</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_rename\_flow\_draft

重新命名流程草稿時，會記錄 `hist_rename_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>formerName</td><td>字串</td><td>流程草稿的原名稱</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_rename\_group

重新命名群組時，會記錄 `hist_rename_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>formerName</td><td>字串</td><td>群組的原名稱</td></tr><tr><td>groupLuid</td><td>字串</td><td>群組的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>群組的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_rename\_metric

重新命名指標時，會記錄 `hist_rename_metric` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>formerName</td><td>字串</td><td>指標的原名稱</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr></tbody></table>

## hist\_rename\_published\_connection

重新命名已發佈連線時，會記錄 `hist_rename_published_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>activated</td><td>布林值</td><td>已發佈連線是否可供使用</td></tr><tr><td>description</td><td>字串</td><td>已發佈連線說明</td></tr><tr><td>formerName</td><td>字串</td><td>已發佈連線的原名稱</td></tr><tr><td>name</td><td>字串</td><td>已發佈連線的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有已發佈連線的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有已發佈連線的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>publishedConnectionLuid</td><td>字串</td><td>已發佈連線的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_rename\_workbook

重新命名工作簿時，會記錄 `hist_rename_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>formerName</td><td>字串</td><td>工作簿的原名稱</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_replace\_datasource\_extract

取代資料擷取時，會記錄 `hist_replace_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_revoke\_refresh\_token

撤銷重新整理權杖或個人存取權杖 (PAT) 時，會記錄 `hist_revoke_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>refreshTokenGuid</td><td>字串</td><td>重新整理權杖或 PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_run\_flow

手動執行流程時，會記錄 `hist_run_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_run\_flow\_scheduled

按照排程執行流程時，會記錄 `hist_run_flow_scheduled` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr></tbody></table>

## hist\_save\_flow

儲存流程時，會記錄 `hist_save_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_save\_flow\_draft

儲存流程草稿時，會記錄 `hist_save_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_send\_data\_driven\_alert\_email

資料驅動通知電子郵件或通知傳送成功時，會記錄 `hist_send_data_driven_alert_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_send\_failing\_data\_alert\_email

資料驅動通知電子郵件或通知傳送失敗時，會記錄 `hist_send_failing_data_alert_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_send\_refresh\_pre\_pause\_email\_for\_content

傳送重新整理預先暫停電子郵件時，會記錄 `hist_send_refresh_pre_pause_email_for_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentLuid</td><td>字串</td><td>傳送重新整理預先暫停電子郵件的內容項目的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>傳送重新整理預先暫停電子郵件的內容項目的名稱</td></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>內容擁有者的 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>內容擁有者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_send\_subscription\_email\_for\_view

檢視訂閱電子郵件傳送成功時，會記錄 `hist_send_subscription_email_for_view event` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的 UUID。用於 REST API。</td></tr><tr><td>scheduleName</td><td>字串</td><td>排程的名稱</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_send\_subscription\_email\_for\_workbook

工作簿訂閱電子郵件傳送成功時，會記錄 `hist_send_subscription_email_for_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的 UUID。用於 REST API。</td></tr><tr><td>scheduleName</td><td>字串</td><td>可以為排程指定名稱，儲存在此處。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_send\_suspended\_data\_alert\_email

暫止資料驅動通知時，會記錄 `hist_send_suspended_data_alert_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>根據工作簿定義為工作表建構的描述性片語</td></tr><tr><td>description</td><td>字串</td><td>檢視說明</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿 .twb 檔案中擷取的欄位的清單</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈檢視時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>index</td><td>整數</td><td>每個檢視都有一個索引，該索引在屬於工作簿的檢視中是唯一的</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>檢視擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>檢視擁有者的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別檢視，並在 URL 中引用檢視時使用。該值源自於檢視名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>sheetId</td><td>字串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>title</td><td>字串</td><td>工作簿 .twb 檔案中的工作表標題</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>包含檢視的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>包含檢視的工作簿的名稱</td></tr></tbody></table>

## hist\_suspend\_site

暫停站台時，會記錄 `hist_suspend_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_update\_collection

更新集合時，會記錄 `hist_update_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>集合說明</td></tr><tr><td>name</td><td>字串</td><td>集合的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有集合的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有集合的使用者的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_update\_column

更新欄時，會記錄 `hist_update_column` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>欄說明</td></tr><tr><td>name</td><td>字串</td><td>欄的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>擁有欄的使用者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有欄的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含欄的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含欄的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_update\_data\_quality\_indicator

更新資料品質指標時，會記錄 `hist_update_data_quality_indicator` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataQualityIndicatorLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>dataQualityType</td><td>字串</td><td>資料品質指標的類型</td></tr><tr><td>isActive</td><td>布林值</td><td>表示資料品質指標是否處於使用中狀態</td></tr><tr><td>isSevere</td><td>布林值</td><td>表示資料品質指標是否嚴重</td></tr><tr><td>message</td><td>字串</td><td>資料品質篩選器訊息</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userDisplayName</td><td>字串</td><td>建立或修改資料品質指標的使用者的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>建立或修改資料品質指標的使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_data\_role

更新資料角色時，會記錄 `hist_update_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料角色說明</td></tr><tr><td>name</td><td>字串</td><td>資料角色的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料角色擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料角色擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料角色的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料角色的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_update\_database

更新資料庫時，會記錄 `hist_update_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料庫說明</td></tr><tr><td>name</td><td>字串</td><td>資料庫的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料庫擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料庫擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料庫的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料庫的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr></tbody></table>

## hist\_update\_datasource

更新資料來源時，會記錄 `hist_update_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_update\_datasource\_task

更新資料來源相關的工作時，會記錄 `hist_update_datasource_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_update\_datasource\_trigger

`hist_update_datasource_trigger` 事件可具體說明導致更新資料來源的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>資料來源的 LUID</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的使用者 LUID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的 LUID</td></tr><tr><td>projectName</td><td>字串</td><td>發佈資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_update\_flow

更新流程時，會記錄 `hist_update_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_update\_flow\_draft

更新流程草稿時，會記錄 `hist_update_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>createdAt</td><td>字串</td><td>建立記錄時的時間戳記</td></tr><tr><td>flowDraftLuid</td><td>字串</td><td>流程草稿的唯一 ID</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID。若流程草稿未連線到已發佈流程，則該值為 Null。</td></tr><tr><td>name</td><td>字串</td><td>流程草稿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>流程草稿擁有者的唯一 ID。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>ownerName</td><td>字串</td><td>流程草稿擁有者的名稱。流程草稿的擁有者可能與流程擁有者不同。</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含流程草稿的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含流程草稿的專案的名稱</td></tr><tr><td>publishedAt</td><td>字串</td><td>上次發佈流程草稿時的時間戳記</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>長整數</td><td>流程草稿的大小（以位元組為單位）</td></tr><tr><td>updatedAt</td><td>字串</td><td>上次更新記錄時的時間戳記</td></tr></tbody></table>

## hist\_update\_flow\_task

執行流程更新工作時，會記錄 `hist_update_flow_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_update\_flow\_trigger

`hist_update_flow_trigger` 事件可具體說明導致更新流程的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字串</td><td>流程檔案的版本。每次發佈時遞增 1。</td></tr><tr><td>description</td><td>字串</td><td>流程說明</td></tr><tr><td>flowLuid</td><td>字串</td><td>流程的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>流程的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>流程的大小（以位元組為單位）</td></tr></tbody></table>

## hist\_update\_linked\_task

執行已連結更新工作時，會記錄 `hist_update_linked_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_update\_metric

更新指標時，會記錄 `hist_update_metric` 事件。

**附註：**Tableau 的舊版指標功能已於 2024 年 2 月淘汰。因此，此事件不再記錄使用者與站台指標的互動。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr><tr><td>description</td><td>字串</td><td>指標說明</td></tr><tr><td>metricLuid</td><td>字串</td><td>指標的唯一 ID</td></tr><tr><td>name</td><td>字串</td><td>指標的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>關聯專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>關聯專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>suspendState</td><td>整數</td><td>指標的狀態。值 0 = 未暫停，1 = 自動暫停，3 = 手動暫停。</td></tr><tr><td>viewLuid</td><td>字串</td><td>指標從中查詢資料的檢視</td></tr></tbody></table>

## hist\_update\_project

更新專案時，會記錄 `hist_update_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>專案說明</td></tr><tr><td>name</td><td>字串</td><td>專案的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>專案擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>專案擁有者的名稱</td></tr><tr><td>parentProjectLuid</td><td>字串</td><td>父專案的 LUID。對於最上層專案，該值為 Null。</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的唯一識別碼</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>字串</td><td>專案的狀態。預設值為使用中。任何其他值都表示專案處於非使用中狀態。</td></tr></tbody></table>

## hist\_update\_schedule

更新排程時，會記錄 `hist_update_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若設定為 False，則觸發排程時不會執行任何工作。</td></tr><tr><td>dayOfMonthMask</td><td>整數</td><td>表示排程將在一個月中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一個月中的天對應第 1 天 = 1，第 2 天 = 10，第 3 天 = 100，第 4 天 = 1000，第 5 天 = 10000 等。</td></tr><tr><td>dayOfWeekMask</td><td>整數</td><td>表示排程將在一週中的哪一天執行。此資訊採用指定的整數進行編碼。若要解譯，請將整數轉換為二進位。一週中的天對應週日 = 1，週一 = 10，週二 = 100，週三 = 1000，週四 = 10000，週五 = 100000，週六 = 1000000。</td></tr><tr><td>endAtMinute</td><td>整數</td><td>指定的 schedule_type 週期開始後的分鐘，表示應何時停止觸發排程。</td></tr><tr><td>endScheduleAt</td><td>字串</td><td>排程應停止觸發時的時間戳記</td></tr><tr><td>isSerial</td><td>布林值</td><td>表示排程是否連續執行</td></tr><tr><td>minuteInterval</td><td>整數</td><td>觸發後，排程將按此時間間隔重複，直到按照 schedule_type、end_at_minute 或 end_schedule_at 設定結束。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>優先級</td><td>整數</td><td>優先級範圍從 1 到 100，較低的值對應較高的優先級。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>排程的唯一 ID</td></tr><tr><td>scheduleType</td><td>整數</td><td>排程的類型。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduledAction</td><td>整數</td><td>排程動作的類別。值 0 = 擷取，1 = 訂閱。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>startAtMinute</td><td>整數</td><td>每個 schedule_type 的已排定開始時間後的分鐘。例如，在每日排程中係指午夜過後的分鐘；若是每小時排程，則係指整點後的分鐘。</td></tr></tbody></table>

## hist\_update\_site

更新站台時，會記錄 `hist_update_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>name</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>siteEventLuid</td><td>字串</td><td>受事件影響的站台的唯一 ID</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>urlNamespace</td><td>字串</td><td>用於建構針對站台的 URL</td></tr></tbody></table>

## hist\_update\_system\_user\_email

變更系統使用者的電子郵件時，會記錄 `hist_update_system_user_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>formerEmail</td><td>字串</td><td>使用者的原電子郵件地址。</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_force\_password\_update

`hist_update_system_user_force_password_update` 事件會記錄強制更新密碼的成功調用情況。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_image

系統使用者更新其個人檔案影像時，會記錄 `hist_update_system_user_image` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_name

系統使用者更新其名稱時，會記錄 `hist_update_system_user_name` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>formerName</td><td>字串</td><td>使用者的原易記名稱。</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_password

系統使用者更新其密碼時，會記錄 `hist_update_system_user_password` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_reset\_login\_rate\_limiting

`hist_update_system_user_reset_login_rate_limiting` 事件會記錄重設登入速率限制值的成功調用情況

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_table

更新資料表時，會記錄 `hist_update_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>資料表說明</td></tr><tr><td>name</td><td>字串</td><td>資料表的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料表擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料表擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料表的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料表的專案的名稱</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>tableLuid</td><td>字串</td><td>唯一識別碼</td></tr></tbody></table>

## hist\_update\_task\_state

工作狀態變更時，會記錄 `hist_update_task_state` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_update\_user\_site\_role

使用者的站台角色變更時，會記錄 `hist_update_user_site_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>使用者的電子郵件地址</td></tr><tr><td>name</td><td>字串</td><td>使用者的名稱</td></tr><tr><td>siteAdminLevel</td><td>整數</td><td>表示使用者是否為站台管理員。值 5 = 站台管理員，0 = 非站台管理員。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的唯一 ID</td></tr></tbody></table>

## hist\_update\_workbook

更新工作簿時，會記錄 `hist_update_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_update\_workbook\_task

執行工作簿更新工作時，會記錄 `hist_update_workbook_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若設定為 False，則觸發排程時工作不會執行。</td></tr><tr><td>consecutiveFailureCount</td><td>整數</td><td>工作失敗的次數</td></tr><tr><td>creatorLuid</td><td>字串</td><td>建立工作的使用者的 ID</td></tr><tr><td>creatorName</td><td>字串</td><td>建立工作的使用者的名稱</td></tr><tr><td>historicalQueueTime</td><td>整數</td><td>工作佇列的時間（以秒為單位）。用於比較歷史佇列時間的差異。</td></tr><tr><td>historicalRunTime</td><td>整數</td><td>工作啟動後執行的時間（以秒為單位）。用於比較歷史執行時間的差異。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字串</td><td>上次成功完成工作時的時間戳記</td></tr><tr><td>objLuid</td><td>字串</td><td>物件的唯一 ID。用作工作簿或資料來源表中的主索引鍵。</td></tr><tr><td>objName</td><td>字串</td><td>物件的名稱。與 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字串</td><td>物件的類型。工作簿或資料來源。與 objLuid 一起使用。</td></tr><tr><td>優先級</td><td>整數</td><td>工作的優先級，範圍從 10（預設）到 0（最高）。優先級較高的作業會較早地進行處理。</td></tr><tr><td>scheduleLuid</td><td>字串</td><td>關聯排程的唯一 ID。工作將在已排定的開始時間執行。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>state</td><td>整數</td><td>工作的狀態。值 0 = 使用中，1 = 暫停，2 = 停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>taskLuid</td><td>字串</td><td>工作的 UUID。用於 REST API。</td></tr><tr><td>title</td><td>字串</td><td>提供有關工作的附加資訊</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。擷取、訂閱、流程、加密或系統。</td></tr></tbody></table>

## hist\_upgrade\_datasource\_extract\_storage

historical\_events 中的舊版升級資料來源擷取儲存區事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_upgrade\_datasource\_tde\_extract

historical\_events 中的舊版升級資料來源 tde 擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字串</td><td>資料來源認證狀態的原因</td></tr><tr><td>datasourceLuid</td><td>字串</td><td>唯一識別碼</td></tr><tr><td>description</td><td>字串</td><td>資料來源說明</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>isCertified</td><td>布林值</td><td>表示資料來源是否經過認證</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>name</td><td>字串</td><td>資料來源的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>資料來源擁有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字串</td><td>資料來源擁有者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含資料來源的專案的唯一 ID</td></tr><tr><td>projectName</td><td>字串</td><td>包含資料來源的專案的名稱</td></tr><tr><td>remoteQueryAgentName</td><td>字串</td><td>資料來源使用的遠端查詢代理程式的名稱</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別資料來源，並在 URL 中引用資料來源時使用。該值源自於資料來源名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>資料來源的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布林值</td><td>表示資料來源是否使用遠端查詢代理程式</td></tr></tbody></table>

## hist\_upgrade\_workbook\_extract\_storage

historical\_events 中的舊版升級工作簿擷取儲存區事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_upgrade\_workbook\_tde\_extract

historical\_events 中的舊版升級工作簿 tde 擷取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整數</td><td>工作簿的版本號碼。每次發佈時遞增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取</td></tr><tr><td>defaultViewIndex</td><td>整數</td><td>表示預設顯示哪個檢視</td></tr><tr><td>details</td><td>字串</td><td>訊息字串</td></tr><tr><td>displayTabs</td><td>布林值</td><td>表示工作簿的工作表是否顯示為索引標籤</td></tr><tr><td>documentVersion</td><td>字串</td><td>文件的版本號碼說明。說明在儲存工作簿時輸入。</td></tr><tr><td>extractsIncrementedAt</td><td>字串</td><td>上次累加式擷取重新整理發生時的時間戳記</td></tr><tr><td>extractsRefreshedAt</td><td>字串</td><td>上次擷取重新整理發生時的時間戳記</td></tr><tr><td>firstPublishedAt</td><td>字串</td><td>首次發佈工作簿時的時間戳記。重新發佈包含該檢視的工作簿時，該值不會變更。</td></tr><tr><td>incrementableExtracts</td><td>布林值</td><td>表示是否可以執行累加式擷取重新整理</td></tr><tr><td>isFailure</td><td>布林值</td><td>表示動作是否失敗</td></tr><tr><td>isPrivate</td><td>布林值</td><td>表示工作簿是否為私人工作簿。值 True = 私人，Null 或 False = 非私人。</td></tr><tr><td>lastPublishedAt</td><td>字串</td><td>Web 製作期間最後發佈或儲存工作簿時的時間戳記。若工作簿最後發佈於此欄存在之前，該值將為 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字串</td><td>Web 製作期間最後修改和發佈工作簿或儲存工作簿的使用者。若工作簿最後發佈於此欄存在之前，該值將與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>ownerLuid</td><td>字串</td><td>工作簿擁有者的唯一 ID。用作外部索引鍵。</td></tr><tr><td>ownerName</td><td>字串</td><td>擁有工作簿的使用者的名稱</td></tr><tr><td>projectLuid</td><td>字串</td><td>包含工作簿的專案的唯一 ID。用作外部索引鍵。</td></tr><tr><td>projectName</td><td>字串</td><td>包含工作簿的專案的名稱</td></tr><tr><td>publishedAllSheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。值 True = 已發佈所有工作表，False = 一個或多個工作表未發佈。</td></tr><tr><td>refreshableExtracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取</td></tr><tr><td>repositoryUrl</td><td>字串</td><td>唯一識別工作簿，並在 URL 中引用工作簿時使用。該值源自於工作簿名稱中的 ASCII 字元。</td></tr><tr><td>revision</td><td>字串</td><td>修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr><tr><td>siteName</td><td>字串</td><td>Tableau 站台的名稱</td></tr><tr><td>size</td><td>整數</td><td>工作簿的大小（以位元組為單位）</td></tr><tr><td>taskLuid</td><td>字串</td><td>關聯工作的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字串</td><td>用於產生縮圖影像的使用者的唯一 ID。除非指定，否則為 Null。</td></tr><tr><td>viewCount</td><td>整數</td><td>計算與工作簿關聯的檢視數</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## login\_authentication

`login_authentication` 事件會記錄驗證事件（包括預設、SAML、OIDC 和具有 MFA 的 Tableau MFA）。

**附註：**登入失敗的嘗試通常會在傳送到 Tableau 之前由您的驗證提供者記錄。要調查這些嘗試，請檢查提供者的記錄檔。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>acceptLanguage</td><td>字串</td><td>The browser <code>Accept-Language</code> request HTTP header</td></tr><tr><td>logRecordType</td><td>字串</td><td><p>與該事件關聯的記錄類型，即驗證或身分驗證。</p></td></tr><tr><td>loginKey</td><td>字串</td><td><p>唯一的登入追蹤值。用於將使用者活動與身分驗證事件關聯。</p></td></tr><tr><td>loginType</td><td>字串</td><td><p>用於登入的身分驗證類型，即 DEFAULT、SAML、OIDC 或 TABID_WITH_MFA。</p></td></tr><tr><td>loginUrl</td><td>字串</td><td><p>使用者向其傳送登入請求的 URL，包括協定、主機名稱以及網站路徑前綴（如果適用）。</p></td></tr><tr><td>reason</td><td>字串</td><td><p>登入失敗的原因</p></td></tr><tr><td>sourceIp</td><td>字串</td><td><p>登入請求的來源 IP。使用 <a href="https://zh.wikipedia.org/wiki/X-Forwarded-For" target="_blank">XFF</a> 或 webRTC 確定用戶端的來源 IP 位址。</p></td></tr><tr><td>status</td><td>字串</td><td>身分認證結果，即成功或失敗。</td></tr><tr><td>tenantId</td><td>字串</td><td><p>租用戶或組織的 ID</p></td></tr><tr><td>timestamp</td><td>字串</td><td><p>事件的時間戳記</p></td></tr><tr><td>userAgent</td><td>字串</td><td><p>發起登入的代理程式或瀏覽器的名稱</p></td></tr><tr><td>userId</td><td>字串</td><td>使用者的 ID</td></tr><tr><td>userType</td><td>字串</td><td>透過使用者介面或 API 存取 Tableau 的使用者類型。</td></tr><tr><td>使用者名稱</td><td>字串</td><td>用於登入的使用者名稱</td></tr><tr><td>uuid</td><td>字串</td><td><p>請求的唯一 ID</p></td></tr></tbody></table>

## login\_with\_jwt

使用者使用 JSON Web 權杖 (JWT) 登入時，會發生 `login_with_jwt` 事件。稽核此事件時，請使用 `type` 屬性區分統一存取權杖 JWT 和已連線應用程式登入嘗試。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorExternalId</td><td>字串</td><td>執行使用者的外部 ID。這是一個不透明的識別碼，取決於執行者類型，但例如可以是使用者電子郵件。</td></tr><tr><td>configId</td><td>字串</td><td>用於驗證的 JWT 設定 ID</td></tr><tr><td>expiresAt</td><td>字串</td><td>JWT 到期時間 (exp) 宣告值</td></tr><tr><td>issuedAt</td><td>字串</td><td>JWT 簽發時間 (iat) 宣告值</td></tr><tr><td>jti</td><td>字串</td><td>JWT ID 宣告。用於追蹤和稽核權杖。</td></tr><tr><td>jwtIssuer</td><td>字串</td><td>JWT 簽發者 (iss) 宣告</td></tr><tr><td>scope</td><td>字串</td><td>用於授權的 JWT 範圍宣告</td></tr><tr><td>sessionId</td><td>字串</td><td>JWT 登入成功後建立的工作階段 ID。用於追蹤與初始登入相關的其他事件。</td></tr><tr><td>siteName</td><td>字串</td><td>JWT 登入發生的站台名稱</td></tr><tr><td>sourceIp</td><td>字串</td><td>啟動 JWT 登入的用戶端的 IP 位址</td></tr><tr><td>type</td><td>字串</td><td>用於登入的 JWT 類型。適用於統一存取權杖 JWT 的 <code>UAT JWT</code> 或適用於 JWT 的 <code>Connected Apps</code> 會根據 Tableau 已連線應用程式設定進行驗證。</td></tr><tr><td>userAgent</td><td>字串</td><td>啟動 JWT 登入的代理程式或瀏覽器名稱</td></tr></tbody></table>

## login\_verification

`login_verification` 事件會記錄具有 MFA 的 Tableau 驗證類型的 MFA 驗證事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>acceptLanguage</td><td>字串</td><td>The browser <code>Accept-Language</code> request HTTP header</td></tr><tr><td>flow</td><td>字串</td><td>需要驗證的使用者工作流程，例如登入、ssh 或權限變更。</td></tr><tr><td>logRecordType</td><td>字串</td><td><p>與該事件關聯的記錄類型，即驗證或身分驗證。</p></td></tr><tr><td>loginKey</td><td>字串</td><td>唯一的登入追蹤值。用於將使用者活動與驗證事件關聯。</td></tr><tr><td>reason</td><td>字串</td><td><p>成功或失敗的原因，例如使用者已批准、無回應或密碼無效。</p></td></tr><tr><td>sourceIp</td><td>字串</td><td><p>身分驗證裝置的 IP 位址。使用 <a href="https://zh.wikipedia.org/wiki/X-Forwarded-For" target="_blank">XFF</a> 或 webRTC 確定用戶端的來源 IP 位址。</p></td></tr><tr><td>status</td><td>字串</td><td>驗證結果，即成功或失敗。</td></tr><tr><td>tenantId</td><td>字串</td><td>租用戶或組織的 ID</td></tr><tr><td>timestamp</td><td>字串</td><td>事件的時間戳記</td></tr><tr><td>userAgent</td><td>字串</td><td>發起登入的代理程式或瀏覽器的名稱</td></tr><tr><td>userId</td><td>字串</td><td>使用者的 ID</td></tr><tr><td>userType</td><td>字串</td><td>透過使用者介面或 API 存取 Tableau 的使用者類型。</td></tr><tr><td>使用者名稱</td><td>字串</td><td>用於登入的使用者名稱</td></tr><tr><td>uuid</td><td>字串</td><td>請求的唯一 ID</td></tr><tr><td>verificationMethod</td><td>字串</td><td>使用的驗證方法，例如驗證應用程式、安全金鑰或內建身分驗證程式。</td></tr></tbody></table>

## metric\_subscription\_change

使用者新增或移除 Pulse 指標訂閱時，會記錄 `metric_subscription_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorGroupLuid</td><td>字串</td><td>追蹤或取消追蹤該指標的群組的群組 LUID。如果使用者變更設定範圍的指標， <code>actorGroupLuid</code> 值將為空，並填充 <code>actorUserLuid</code>。</td></tr><tr><td>scopedMetricId</td><td>字串</td><td>發生訂閱變更的範圍指標的 ID</td></tr><tr><td>subscriptionOperation</td><td>字串</td><td>訂閱作業，例如「指標已追蹤(metric followed)」或「指標已取消追蹤(metric unfollowed)」</td></tr></tbody></table>

## move\_content

移動內容（例如，在專案之間移動工作簿）時，會記錄 `move_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentId</td><td>整數</td><td>擁有者已變更的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>擁有者已變更的內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>擁有者已變更的內容的名稱</td></tr><tr><td>contentType</td><td>字串</td><td>內容的類型，例如資料來源、工作簿或檢視</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>newContainerLuid</td><td>字串</td><td>新容器的 LUID</td></tr><tr><td>newContainerType</td><td>字串</td><td>新容器的類型，例如專案</td></tr><tr><td>oldContainerLuid</td><td>字串</td><td>先前容器的 LUID</td></tr><tr><td>oldContainerType</td><td>字串</td><td>先前容器的類型，例如專案</td></tr></tbody></table>

## oauth\_settings\_change

在「一般」索引標簽上更新 OAuth 用戶端登錄設定時，會發生 `oauth_settings_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>clientId</td><td>字串</td><td>向資料提供者註冊的用戶端 ID</td></tr><tr><td>connectionType</td><td>字串</td><td>連線類型</td></tr><tr><td>errorCode</td><td>字串</td><td>變更 OAuth 設定時產生的錯誤代碼</td></tr><tr><td>openAuthInstanceUrl</td><td>字串</td><td>OAuth 執行個體 URL</td></tr><tr><td>openAuthProvider</td><td>字串</td><td>OAuth 提供者</td></tr><tr><td>operationType</td><td>字串</td><td>作業類型，建立或刪除。</td></tr><tr><td>platform</td><td>字串</td><td>記錄變更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>uploadedFile</td><td>字串</td><td>為變更 OAuth 設定而上傳的檔案的名稱</td></tr></tbody></table>

## platform\_configuration\_change

The `platform_configuration_change` event occurs when the outbound connection allowlist for Tableau Prep endpoints is updated.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>errorCode</td><td>字串</td><td>變更 Tableau Prep 設定時產生的錯誤代碼</td></tr><tr><td>newSettingValue</td><td>字串</td><td>描述允許清單端點新值的結構化 JSON 字串</td></tr><tr><td>platform</td><td>字串</td><td>記錄變更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>previousSettingValue</td><td>字串</td><td>描述允許清單端點上一個值的結構化 JSON 字串</td></tr><tr><td>settingIdentifier</td><td>字串</td><td>此功能的設定識別碼，例如 <code>prep_endpoint_control</code>。</td></tr><tr><td>siteName</td><td>字串</td><td>作業發生的站台的名稱</td></tr><tr><td>userAgent</td><td>字串</td><td><code>actorUser</code> 用於進行變更的用戶端軟體</td></tr></tbody></table>

## platform\_settings\_change

在「設定」頁面上變更安全性和存取設定時，會發生 `platform_settings_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>errorCode</td><td>字串</td><td>變更組態設定時產生的錯誤代碼</td></tr><tr><td>ipAddress</td><td>字串</td><td>起始請求的電腦的 IP 位址</td></tr><tr><td>isSecretUpdated</td><td>布林值</td><td>表示密碼是否已更新。實際的密碼值沒有被記錄。此屬性可協助管理員追蹤組織中的變更，例如影響系統功能的變更或確保正確執行已排程密碼變換的變更。</td></tr><tr><td>newSettingsValue</td><td>字串</td><td>新設定值</td></tr><tr><td>oldSettingsValue</td><td>字串</td><td>先前的設定值</td></tr><tr><td>platform</td><td>字串</td><td>記錄變更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>settingDescription</td><td>字串</td><td>受影響設定的說明</td></tr><tr><td>settingIdentifier</td><td>字串</td><td>此功能的設定識別碼，例如 <code>prep_endpoint_control</code>。</td></tr><tr><td>siteName</td><td>字串</td><td>作業發生的站台的名稱</td></tr><tr><td>tenantName</td><td>字串</td><td>作業發生的租用戶名稱</td></tr><tr><td>userAgent</td><td>字串</td><td><code>actorUser</code> 用於進行變更的用戶端軟體</td></tr></tbody></table>

## prep\_flowruns

The `prep_flowruns` event occurs when flow runs from the Tableau Flow Processor are recorded.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>connectionEndpoints</td><td>字串</td><td>Tableau Prep 流程執行中的輸入與輸出端點清單</td></tr><tr><td>errorCode</td><td>字串</td><td>變更 Tableau Prep 設定時產生的錯誤代碼</td></tr><tr><td>flowId</td><td>字串</td><td>Tableau Prep 流程 ID</td></tr><tr><td>flowName</td><td>字串</td><td>Tableau Prep 流程名稱</td></tr><tr><td>flowOwnerId</td><td>整數</td><td>製作該流程的使用者的 ID</td></tr><tr><td>flowRunLuid</td><td>字串</td><td>Tableau Prep 流程 Id執行中的 LUID</td></tr><tr><td>platform</td><td>字串</td><td>記錄變更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>userName</td><td>字串</td><td>該使用者的使用者名稱</td></tr></tbody></table>

## project\_lock\_unlock

專案權限被鎖定或解除鎖定時，會記錄 `project_lock_unlock` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>controllingProjectLuid</td><td>字串</td><td>控制巢狀專案權限的專案的 LUID</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的 LUID</td></tr><tr><td>projectOperation</td><td>字串</td><td>專案作業，鎖定或解除鎖定</td></tr></tbody></table>

## restore\_content

從資源回收筒還原內容時，會發生 `restore_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentId</td><td>整數</td><td>已還原內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>已還原內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>已還原內容的名稱</td></tr><tr><td>contentType</td><td>字串</td><td>已封存內容的類型</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

## set\_permissions

為內容項目建立或更新權限規則時（通常是在「權限」對話方塊中儲存變更時），會記錄 `set_permissions` 事件。移除權限規則也會記錄為此事件，`permissionType` 為 `unspecified`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td><p>已變更其權限的內容類型，例如專案或工作簿</p></td></tr><tr><td>capabilityId</td><td>整數</td><td>功能的 ID。功能是可以對內容執行指定動作的能力，例如檢視、篩選、下載或刪除。</td></tr><tr><td>capabilityValue</td><td>字串</td><td>功能說明</td></tr><tr><td>contentId</td><td>整數</td><td>有權限集的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容項目的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>有權限集的內容的名稱</td></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID。若承授者最近已刪除，或 LUID 查閱服務無法使用，此值可能為 null。<code>granteeId</code> 屬性始終存在。</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>granteeValue</td><td>字串</td><td>集合權限值，比如「user allow」或「group allow」</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>permissionType</td><td>字串</td><td>權限類型。值為 <code>explicit</code> 表示已設定允許或拒絕規則。值為 <code>unspecified</code> 表示規則已移除或設定為繼承。</td></tr></tbody></table>

## site\_storage\_usage

`site_storage_usage` 事件會記錄站台的總儲存空間容量（以位元組為單位）、已使用的儲存空間數量以及總消耗量的百分比。管理員可以使用此資料主動監視儲存空間消耗量，並在達到站台儲存限制之前採取措施。

**附註：**只有此事件類型的部分資料可透過 API 取得。若要查看完整的事件記錄檔，請設定活動記錄檔，以將記錄檔資料傳送到 Amazon S3 儲存貯體進行分析。有關詳細資訊，請參閱[設定活動記錄](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorUsername</td><td>字串</td><td><p>執行啟動事件之動作的使用者的使用者名稱</p></td></tr><tr><td>initiatingUsername</td><td>字串</td><td>啟動使用者的使用者名稱</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>totalPercentageStorageQuotaUsed</td><td>浮點數</td><td>儲存空間使用量總百分比</td></tr><tr><td>totalStorageQuotaLimit</td><td>長整數</td><td>總儲存空間容量（以位元組為單位）</td></tr><tr><td>totalStorageQuotaUsed</td><td>長整數</td><td>使用的總儲存空間（以位元組為單位）</td></tr></tbody></table>

## tabgpt\_registration\_event

`tabgpt_registration_event` 記錄 Tableau Agent 設定變更。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>網域</td><td>字串</td><td>Salesforce 機構網域</td></tr><tr><td>errorCode</td><td>字串</td><td>變更 Tableau Agent 設定時產生的錯誤代碼</td></tr><tr><td>instanceName</td><td>字串</td><td>Saleforce 機構的執行個體</td></tr><tr><td>operationType</td><td>字串</td><td>作業類型，可以是建立或刪除。</td></tr><tr><td>orgId</td><td>字串</td><td>用於註冊的 Salesforce 機構 ID</td></tr><tr><td>platform</td><td>字串</td><td>記錄變更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字串</td><td>該平台的版本，例如 2025.1.0。</td></tr><tr><td>pod</td><td>字串</td><td>執行該動作的 Tableau Pod 名稱，不如 10ay。</td></tr><tr><td>siteName</td><td>字串</td><td>作業發生的站台名稱</td></tr><tr><td>使用者名稱</td><td>字串</td><td>Salesforce 機構中使用者的使用者名稱</td></tr></tbody></table>

## update\_permissions

更新內容項目的明確權限規則時，會記錄 `update_permissions` 事件。

**附註：** 已於 2024 年 10 月棄用。使用[set\_permissions](#set-permissions)事件代替。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td>權限已變更的內容類型，例如專案或工作簿</td></tr><tr><td>capabilityId</td><td>整數</td><td>功能的 ID。功能是可以對內容執行動作的能力，例如檢視、篩選、下載或刪除</td></tr><tr><td>capabilityValue</td><td>字串</td><td>功能說明</td></tr><tr><td>contentId</td><td>整數</td><td>權限已更新的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>權限已更新的內容的名稱</td></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>granteeValue</td><td>字串</td><td>更新的權限值，例如「user allow」或「group allow」</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>permissionType</td><td>字串</td><td>權限類型，明確或未指定</td></tr></tbody></table>

## update\_permissions\_template

更新專案的權限範本時，會記錄 `update_permissions_template` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td>權限已變更的內容類型，例如專案或工作簿</td></tr><tr><td>capabilityId</td><td>整數</td><td>功能的 ID。功能是可以對內容執行動作的能力，例如檢視、篩選、下載或刪除</td></tr><tr><td>capabilityValue</td><td>字串</td><td>功能說明</td></tr><tr><td>contentId</td><td>整數</td><td>權限已更新的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>權限已更新的內容的名稱</td></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID。若承授者最近已刪除，或 LUID 查閱服務無法使用，此值可能為 null。<code>granteeId</code> 屬性始終存在。</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>granteeValue</td><td>字串</td><td>更新的權限值，例如「user allow」或「group allow」</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>permissionType</td><td>字串</td><td>權限類型。值為 <code>explicit</code> 表示已設定允許或拒絕規則。值為 <code>unspecified</code> 表示規則已移除或設定為繼承。</td></tr><tr><td>templateType</td><td>字串</td><td>用於變更權限的權限範本類型，例如工作簿或資料來源</td></tr></tbody></table>

## user\_create\_delete

建立或刪除使用者時，會記錄 `user_create_delete` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>forUserName</td><td>字串</td><td>建立、更新或刪除帳戶的使用者名稱</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>siteRole</td><td>字串</td><td>使用者的站台角色。決定使用者在站台上可以擁有的最大存取層級</td></tr><tr><td>targetUserId</td><td>整數</td><td>建立、更新或刪除帳戶的使用者的 ID</td></tr><tr><td>targetUserLuid</td><td>字串</td><td>建立、更新或刪除帳戶的使用者的 LUID</td></tr><tr><td>userOperation</td><td>字串</td><td>對使用者執行的動作，建立、刪除或站台角色變更</td></tr></tbody></table>

## vizql\_http\_request

`vizql_http_request` 事件（也稱為檢視互動事件）會記錄使用者如何與已發佈的內容互動。此事件對於監視儀表板效能、提高資料安全性和分析使用者參與度非常有用。有關詳細資訊，請參閱[使用活動記錄檔監視資料匯出](https://help.tableau.com/current/online/zh-tw/activity_log_monitor_data_exports.htm)和[使用活動記錄檔監控檢視載入時間](https://help.tableau.com/current/online/zh-tw/activity_log_monitor_view_load_times.htm)。

**附註：**只有此事件類型的部分資料可透過 API 取得。若要查看完整的事件記錄檔，請設定活動記錄檔，以將記錄檔資料傳送到 Amazon S3 儲存貯體進行分析。有關詳細資訊，請參閱[設定活動記錄](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>duration</td><td>長整數</td><td>處理請求所花費的時間（以毫秒為單位）。</td></tr><tr><td>endpointName</td><td>字串</td><td>被呼叫端點的名稱</td></tr><tr><td>ipAddress</td><td>字串</td><td>啟動請求的用戶端電腦或 VPN 的 IP 位址</td></tr><tr><td>method</td><td>字串</td><td>使用的請求方法，例如 GET、POST、PUT 或 DELETE。</td></tr><tr><td>referrer</td><td>字串</td><td>HTTP 參考者，或請求的來源。</td></tr><tr><td>requestId</td><td>字串</td><td>請求的 ID</td></tr><tr><td>requestUri</td><td>字串</td><td>HTTP 請求的請求 URI</td></tr><tr><td>sessionId</td><td>字串</td><td>工作階段金鑰的新 ID。若建立嘗試失敗，則省略。</td></tr><tr><td>siteName</td><td>字串</td><td>作業發生的站台名稱</td></tr><tr><td>siteUri</td><td>字串</td><td>作業發生的站台的 URI 權杖</td></tr><tr><td>userAgent</td><td>字串</td><td>起始請求的用戶端軟體，例如應用程式、作業系統或版本。</td></tr><tr><td>viewLuid</td><td>字串</td><td>檢視的 LUID</td></tr><tr><td>viewName</td><td>字串</td><td>檢視的名稱</td></tr><tr><td>viewRepoUrl</td><td>字串</td><td>檢視的存放庫 URL</td></tr><tr><td>vizqlSessionId</td><td>字串</td><td>VizQL 工作階段 ID</td></tr><tr><td>workbookLuid</td><td>字串</td><td>工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字串</td><td>工作簿的名稱</td></tr><tr><td>workbookRevision</td><td>整數</td><td>工作簿的修訂編號。從 1.0 開始，每次發佈新版本時遞增 0.1。</td></tr></tbody></table>