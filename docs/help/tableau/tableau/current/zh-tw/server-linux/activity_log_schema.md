---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ee30e059594730053b0f06095e651c24c455d13320d5449e71d2e248ed7949a
title: 活動記錄檔站台事件類型參考
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7a13de6b4e6fd73d84505e338a4bf556643854248367dd4c5ffbb874772b16f
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 活動記錄檔站台事件類型參考

本主題會介紹活動記錄檔站台事件類型和屬性。

## 事件類型詳細資料

以下內容會介紹活動記錄檔中的站台事件類型和屬性。請使用右側按字母順序排列的事件類型清單，或使用 **ctrl/cmd-f** 直接前往您想到的關鍵字。

**附註：**事件的時間戳記以 ISO 8601 UTC 記錄。

## 通用屬性

此表包含所有活動記錄檔站台事件的通用屬性。有關事件特定的屬性，請檢閱本主題中的個別事件表。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>actorUserId</td><td>整數</td><td>執行啟動事件之動作的使用者的 ID</td></tr><tr><td>actorUserLuid</td><td>字串</td><td>執行啟動事件之動作的使用者的 LUID</td></tr><tr><td>eventOutcome</td><td>字串</td><td>表示作業的最終結果。可能的值有：<ul><li><b>success:</b>嘗試的作業已成功完成。</li><li><b>unauthorized:</b>起始使用者無權執行作業。</li><li><b>client_error:</b>由於用戶端/呼叫端的原因，作業失敗。例如，API 請求參數無效、用戶端連線逾時或節流。</li><li><b>internal_error:</b>由於意外的內部錯誤，作業失敗。</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>字串</td><td>提供有關事件結果的其他詳細資訊</td></tr><tr><td>eventProcessedTime</td><td>字串</td><td>事件在活動記錄檔中可用時的時間戳記。此屬性適用於 2026 年 3 月的 Hyperforce 移轉後寫入的事件。若要查看事件發生時的時間戳記，請使用 <code>eventTime</code> 屬性。</td></tr><tr><td>eventTime</td><td>字串</td><td>事件發生時的時間戳記</td></tr><tr><td>initiatingUserId</td><td>整數</td><td>啟動使用者的 ID。此值通常與 <code>actorUserId</code> 相同，僅在委派驗證（例如受信任票證或模擬）時有所不同。在模擬期間，它是啟動工作階段的管理使用者的 ID。工作階段沒有啟動使用者或不存在工作階段時，<code>initiatingUserId</code> 會使用 <code>actorUserId</code> 的值。</td></tr><tr><td>initiatingUserLuid</td><td>字串</td><td>啟動使用者的 ID。如果是模擬，則它是啟動模擬的管理使用者的 LUID。如果是標準登入，則該值與 <code>actorUserLuid</code> 相同。</td></tr><tr><td>licensingRoleName</td><td>字串</td><td>事件發生時使用者的授權角色名稱</td></tr><tr><td>serviceName</td><td>字串</td><td>啟動該事件的服務名稱，例如 vizportal、vizqlserver 或 sitesaml。</td></tr><tr><td>siteLuid</td><td>字串</td><td>發生事件的 Tableau 站台 LUID</td></tr><tr><td>siteRoleId</td><td>整數</td><td>使用者的站台角色 ID。值 0 = SiteAdministratorExplorer、1 = SupportUser、2 = ExplorerCanPublish、3 = Explorer、7 = Guest、8 = Unlicensed、9 = Viewer、10 = Creator 和 11 = SiteAdministratorCreator。</td></tr><tr><td>systemAdminLevel</td><td>整數</td><td>指明使用者是否為系統管理員。值 10 = 管理員，0 = 非管理員。</td></tr></tbody></table>

## add\_delete\_user\_to\_group

從群組中新增或移除使用者時，會記錄 `add_delete_user_to_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupId</td><td>整數</td><td>群組的 ID</td></tr><tr><td>groupLuid</td><td>字串</td><td>群組的 LUID</td></tr><tr><td>groupOperation</td><td>字串</td><td>群組作業，向群組中新增或刪除使用者</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>userId</td><td>整數</td><td>使用者的 ID</td></tr><tr><td>userLuid</td><td>字串</td><td>使用者的 LUID</td></tr></tbody></table>

## content\_owner\_change

內容擁有者變更時，會記錄 `content_owner_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentId</td><td>整數</td><td>擁有者已變更的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>擁有者已變更的內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>擁有者已變更的內容的名稱</td></tr><tr><td>contentType</td><td>字串</td><td>內容的類型，例如資料來源、工作簿或檢視</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>newOwnerId</td><td>整數</td><td>新內容擁有者的 ID</td></tr><tr><td>newOwnerLuid</td><td>字串</td><td>新內容擁有者的 LUID</td></tr><tr><td>oldOwnerId</td><td>整數</td><td>舊內容擁有者的 ID</td></tr><tr><td>oldOwnerLuid</td><td>字串</td><td>舊內容擁有者的 LUID</td></tr></tbody></table>

## create\_delete\_group

建立或刪除群組時，會記錄 `create_delete_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>groupDomain</td><td>字串</td><td>群組的網域，例如 local</td></tr><tr><td>groupId</td><td>整數</td><td>群組的 ID</td></tr><tr><td>groupLuid</td><td>字串</td><td>群組的 LUID</td></tr><tr><td>groupName</td><td>字串</td><td>權限已變更的群組的名稱</td></tr><tr><td>groupOperation</td><td>字串</td><td>群組作業，建立或刪除</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr></tbody></table>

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

## move\_content

移動內容（例如，在專案之間移動工作簿）時，會記錄 `move_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>contentId</td><td>整數</td><td>擁有者已變更的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>擁有者已變更的內容的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>擁有者已變更的內容的名稱</td></tr><tr><td>contentType</td><td>字串</td><td>內容的類型，例如資料來源、工作簿或檢視</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>newContainerLuid</td><td>字串</td><td>新容器的 LUID</td></tr><tr><td>newContainerType</td><td>字串</td><td>新容器的類型，例如專案</td></tr><tr><td>oldContainerLuid</td><td>字串</td><td>先前容器的 LUID</td></tr><tr><td>oldContainerType</td><td>字串</td><td>先前容器的類型，例如專案</td></tr></tbody></table>

## project\_lock\_unlock

專案權限被鎖定或解除鎖定時，會記錄 `project_lock_unlock` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>controllingProjectLuid</td><td>字串</td><td>控制巢狀專案權限的專案的 LUID</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>projectLuid</td><td>字串</td><td>專案的 LUID</td></tr><tr><td>projectOperation</td><td>字串</td><td>專案作業，鎖定或解除鎖定</td></tr></tbody></table>

## set\_permissions

為內容項目建立或更新權限規則時（通常是在「權限」對話方塊中儲存變更時），會記錄 `set_permissions` 事件。移除權限規則也會記錄為此事件，`permissionType` 為 `unspecified`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字串</td><td><p>已變更其權限的內容類型，例如專案或工作簿</p></td></tr><tr><td>capabilityId</td><td>整數</td><td>功能的 ID。功能是可以對內容執行指定動作的能力，例如檢視、篩選、下載或刪除。</td></tr><tr><td>capabilityValue</td><td>字串</td><td>功能說明</td></tr><tr><td>contentId</td><td>整數</td><td>有權限集的內容的 ID</td></tr><tr><td>contentLuid</td><td>字串</td><td>內容項目的 LUID</td></tr><tr><td>contentName</td><td>字串</td><td>有權限集的內容的名稱</td></tr><tr><td>granteeId</td><td>整數</td><td>承授者的 ID</td></tr><tr><td>granteeLuid</td><td>字串</td><td>承授者的 LUID。若承授者最近已刪除，或 LUID 查閱服務無法使用，此值可能為 null。<code>granteeId</code> 屬性始終存在。</td></tr><tr><td>granteeType</td><td>字串</td><td>承授者的類型，使用者或群組</td></tr><tr><td>granteeValue</td><td>字串</td><td>集合權限值，比如「user allow」或「group allow」</td></tr><tr><td>isError</td><td>布林值</td><td>表示稽核情境是成功完成還是因錯誤而失敗</td></tr><tr><td>permissionType</td><td>字串</td><td>權限類型。值為 <code>explicit</code> 表示已設定允許或拒絕規則。值為 <code>unspecified</code> 表示規則已移除或設定為繼承。</td></tr></tbody></table>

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