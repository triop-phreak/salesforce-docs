---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a5ef8dbd74573cf91e59a0ddfe700b62fb586bfd5f6dc264f2af097f068d877
title: 活動記錄檔租用戶事件類型參考
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/zh-tw/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac625e11877a6861d3decfa98bbb8f233100ff6538078303e455eb9e11a97613
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 活動記錄檔租用戶事件類型參考

本主題會介紹活動記錄檔租用戶事件類型和屬性。有關站台事件的資訊，請參閱[活動記錄檔站台事件類型參考](https://help.tableau.com/current/online/zh-tw/activity_log_schema.htm)。

## 事件類型詳細資料

以下內容會介紹活動記錄檔中的租用戶事件類型和屬性。請使用右側按字母順序排列的事件類型清單，或使用 **ctrl/cmd-f** 直接前往您想到的關鍵字。

**附註：**事件的時間戳記以 ISO 8601 UTC 記錄。

## 通用屬性

此表包含所有活動記錄檔租用戶事件的通用屬性。有關事件特定的屬性，請檢閱本主題中的個別事件表。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>eventId</td><td>字串</td><td>事件的唯一識別碼</td></tr><tr><td>eventOutcome</td><td>字串</td><td>表示作業的最終結果。可能的值有：<ul><li><b>success:</b>嘗試的作業已成功完成。</li><li><b>unauthorized:</b>起始使用者無權執行作業。</li><li><b>client_error:</b>由於用戶端/呼叫端的原因，作業失敗。例如，API 請求參數無效、用戶端連線逾時或節流。</li><li><b>internal_error:</b>由於意外的內部錯誤，作業失敗。</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>字串</td><td>提供有關事件結果的其他詳細資訊</td></tr><tr><td>eventProcessedTime</td><td>字串</td><td>事件在活動記錄檔中可用時的時間戳記。若要查看事件發生時的時間戳記，請使用 <code>eventTime</code> 屬性。</td></tr><tr><td>eventTime</td><td>字串</td><td>事件發生時的時間戳記</td></tr><tr><td>eventType</td><td>字串</td><td>事件的類型</td></tr><tr><td>eventVersion</td><td>字串</td><td>事件的結構描述版本</td></tr><tr><td>initiatingSessionId</td><td>字串</td><td>起始作業的使用者工作階段 ID</td></tr><tr><td>initiatingUrl</td><td>字串</td><td>與起始作業的請求關聯的 URL，例如叫用的 REST API 端點的 URL。</td></tr><tr><td>initiatingUserAgent</td><td>字串</td><td>與起始作業的請求關聯的使用者代理程式 HTTP 標頭</td></tr><tr><td>initiatingUserDisplayName</td><td>字串</td><td>起始作業的使用者的顯示名稱</td></tr><tr><td>initiatingUserEmail</td><td>字串</td><td>起始作業的使用者的電子郵件地址</td></tr><tr><td>initiatingUserId</td><td>字串</td><td>起始作業的使用者 ID</td></tr><tr><td>initiatingUserIpAddress</td><td>字串</td><td>起始作業的請求的遠端用戶端 IP 位址。有效的 IPv4 或 IPv6 位址。</td></tr><tr><td>initiatingUserRole</td><td>字串</td><td>允許起始使用者執行作業的角色或權限層級</td></tr><tr><td>podUri</td><td>字串</td><td>作業發生的 Pod 的統一資源識別碼 (URI)</td></tr><tr><td>siteId</td><td>字串</td><td>作業發生的站台的 ID</td></tr><tr><td>siteName</td><td>字串</td><td>作業發生的站台的名稱</td></tr><tr><td>siteUri</td><td>字串</td><td>作業發生的站台的統一資源識別碼 (URI)</td></tr><tr><td>tenantId</td><td>字串</td><td>作業發生的租用戶的 ID</td></tr><tr><td>tenantName</td><td>字串</td><td>作業發生的租用戶的名稱</td></tr><tr><td>tenantUri</td><td>字串</td><td>作業發生的租用戶的統一資源識別碼 (URI)</td></tr><tr><td>traceUuid</td><td>字串</td><td>自動產生的 UUID 在批次中的所有事件中都相同，例如單一使用者動作變更的多個權限。</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

租用戶被暫停或刪除，或使用者被移除時，會發生 `batch_revoke_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>patUserId</td><td>字串</td><td>PAT 被撤銷的使用者的 ID。若整個租用戶的 PAT 被撤銷，則不包括在內。</td></tr></tbody></table>

## batch\_revoke\_session

與租用戶或使用者關聯的所有工作階段都被撤銷時，會發生 `batch_revoke_sessions` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>sessionUserId</td><td>字串</td><td>工作階段被撤銷的使用者的 ID。若整個租用戶的工作階段被撤銷，則不包括在內。</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

OIDC 組態發生變更時，會發生 `create_or_update_oidc_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>isSecretUpdated</td><td>布林值</td><td>表示密碼是否已更新。實際的密碼值沒有被記錄。此屬性可協助管理員追蹤組織中的變更，例如影響系統功能的變更或確保正確執行已排程密碼變換的變更。</td></tr><tr><td>newSettingsValue</td><td>字串</td><td>新的 OIDC 組態設定</td></tr><tr><td>oldSettingsValue</td><td>字串</td><td>先前的 OIDC 組態設定</td></tr><tr><td>resourceId</td><td>字串</td><td>OIDC 組態的資源 ID</td></tr></tbody></table>

## create\_or\_update\_saml\_config

SAML 組態發生變更時，會發生 `create_or_update_saml_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>newSettingsValue</td><td>字串</td><td>新的 SAML 組態設定</td></tr><tr><td>oldSettingsValue</td><td>字串</td><td>先前的 SAML 組態設定</td></tr><tr><td>resourceId</td><td>字串</td><td>SAML 組態的資源 ID</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

統一存取權杖 (UAT) JSON Web 權杖 (JWT) 設定發生變更時，會發生 `create_or_update_uat_configuration` 事件。此事件用於追蹤變更，以確保安全合規性並進行疑難排解。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>configId</td><td>字串</td><td>UAT JWT 設定的唯一識別碼 (UUID)</td></tr><tr><td>isSecretUpdated</td><td>布林值</td><td>表示密碼是否已更新。實際的密碼值沒有被記錄。此屬性可幫助管理員追蹤對公開金鑰或 jwks_uri 值的變更。</td></tr><tr><td>issuer</td><td>字串</td><td>JWT 簽發者宣告值。用於識別受設定變更影響的 IdP。</td></tr><tr><td>newSettingsValue</td><td>字串</td><td>新的 UAT JWT 組態設定。這些值已 JSON 序列化，並排除敏感金鑰，如 publicKey 和 publicKeyActive。</td></tr><tr><td>oldSettingsValue</td><td>字串</td><td>先前的 UAT JWT 組態設定。這些值已 JSON 序列化，並排除敏感金鑰，如 publicKey 和 publicKeyActive。</td></tr></tbody></table>

## create\_personal\_access\_token

產生個人存取權杖 (PAT) 時，會發生 `create_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字串</td><td>PAT 過期時的時間戳記。若建立嘗試失敗，則不包括在內。</td></tr><tr><td>tokenId</td><td>字串</td><td>已建立 PAT 的 ID。若建立嘗試失敗，則不包括在內。</td></tr><tr><td>tokenName</td><td>字串</td><td>PAT 的名稱</td></tr></tbody></table>

## create\_private\_connection

建立私人連線時會發生 `create_private_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>私人連線的說明</td></tr><tr><td>endpointServiceName</td><td>字串</td><td>私人連線的 AWS 端點服務名稱</td></tr><tr><td>name</td><td>字串</td><td>私人連線的名稱</td></tr><tr><td>privateConnectionId</td><td>字串</td><td>已建立之私人連線的 ID</td></tr><tr><td>region</td><td>字串</td><td>建立私人連線的 AWS 區域</td></tr></tbody></table>

## create\_site

在租用戶中建立站台時，會發生 `create_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## create\_tenant

建立租用戶時，會發生 `create_tenant` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## create\_user

在租用戶中建立新使用者時，會發生 `create_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>已新增至租用戶的使用者的電子郵件</td></tr><tr><td>language</td><td>字串</td><td>已新增至租用戶的使用者的語言代碼</td></tr><tr><td>locale</td><td>字串</td><td>已新增至租用戶的使用者的地區設定代碼</td></tr><tr><td>userId</td><td>字串</td><td>已新增至租用戶的使用者的唯一識別碼</td></tr><tr><td>userName</td><td>字串</td><td>已新增至租用戶的使用者的使用者名稱</td></tr></tbody></table>

## create\_uat\_revocation

將 JSON Web 權杖 (JWT) 新增到封鎖清單時，會發生 `create_uat_revocation` 事件。此事件用於追蹤變更，以確保安全合規性並進行存取控制。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>revokedJwtRecords</td><td>字串</td><td>已新增至封鎖清單中的 JWT 記錄的 JSON 陣列。每筆記錄都包含「jti」(JWT ID) 和「exp」（以 Unix epoch 秒為單位的到期時間戳記）。</td></tr></tbody></table>

## delete\_oidc\_config

刪除 OIDC 組態時，會發生 `delete_oidc_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>idpConfigurationId</td><td>字串</td><td>IdP 組態的 ID</td></tr><tr><td>idpConfigurationName</td><td>字串</td><td>IdP 組態的名稱</td></tr><tr><td>resourceId</td><td>字串</td><td>OIDC 組態的資源 ID</td></tr></tbody></table>

## delete\_private\_connection

在租用戶中刪除私人連線時，會發生 `delete_private_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>privateConnectionId</td><td>字串</td><td>已刪除的私人連線的 ID</td></tr></tbody></table>

## delete\_saml\_config

刪除 SAML 組態時，會發生 `delete_saml_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>idpConfigurationId</td><td>字串</td><td>IdP 組態的 ID</td></tr><tr><td>idpConfigurationName</td><td>字串</td><td>IdP 組態的名稱</td></tr><tr><td>resourceId</td><td>字串</td><td>SAML 組態的資源 ID</td></tr></tbody></table>

## delete\_site

從租用戶中刪除站台時，會發生 `delete_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## delete\_tenant

租用戶被刪除時，會發生 `delete_tenant` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## delete\_user

從租用戶中刪除使用者時，會發生 `delete_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>已移除使用者的電子郵件</td></tr><tr><td>userId</td><td>字串</td><td>已移除使用者的 ID</td></tr><tr><td>userName</td><td>字串</td><td>已移除使用者的使用者名稱</td></tr></tbody></table>

## delete\_uat\_configuration

移除針對身分提供程式 (IdP) 的 JSON Web 權杖 (JWT) 設定時，會發生 `delete_uat_configuration` 事件。此事件用於追蹤變更，以確保安全合規性並進行存取監視。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>configId</td><td>字串</td><td>已刪除的 UAT JWT 設定的唯一識別碼 (UUID)</td></tr><tr><td>issuer</td><td>字串</td><td>已刪除設定的 JWT 簽發者宣告值。用於識別受影響的 IdP。</td></tr></tbody></table>

## delete\_uat\_revocation

從封鎖清單中刪除 JSON Web 權杖 (JWT) 時，會發生 `delete_uat_revocation` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>jti</td><td>字串</td><td>已從封鎖清單中刪除的 JWT ID</td></tr></tbody></table>

## get\_sites

請求租用戶下的站台清單時，會發生 `get_sites` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## get\_users

請求租用戶或站台內的使用者清單時，會發生 `get_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## jwt\_login

使用 JSON Web 權杖 (JWT) 登入 Tableau Cloud Manager (TCM) 時，會發生 `jwt_login` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>jti</td><td>字串</td><td>JWT ID 宣告。用於在登入 TCM 時追蹤權杖。</td></tr><tr><td>jwtType</td><td>字串</td><td>用於登入請求的 JWT 類型</td></tr><tr><td>newSessionId</td><td>字串</td><td>登入請求建立的工作階段 ID。失敗的登入嘗試不包含此屬性。</td></tr></tbody></table>

## list\_personal\_access\_tokens

請求 Tableau Cloud Manager (TCM) 中所有有效的個人存取權杖 (PAT) 時，會發生 `list_personal_access_tokens` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## merge\_tenant

Tableau Cloud Manager 租用戶合併到另一個租用戶時，會發生 `merge_tenant` 事件。透過這種合併，雲端管理員可以管理一個租用戶下的所有站台，並從統一控管中受益。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>sourceTenantId</td><td>字串</td><td>合併作業中來源租用戶的 ID</td></tr><tr><td>sourceTenantName</td><td>字串</td><td>合併作業中來源租用戶的名稱</td></tr><tr><td>sourceTenantUri</td><td>字串</td><td>合併作業中來源租用戶的統一資源識別碼 (URI)</td></tr></tbody></table>

## migrate\_site

站台移轉到租用戶時，會發生 `migrate_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## personal\_access\_token\_login

使用個人存取權杖 (PAT) 登入 Tableau Cloud Manager 時，會發生 `personal_access_token_login` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>newSessionId</td><td>字串</td><td>本次登入請求所建立的工作階段的 ID。若登入失敗，則不包括在內。</td></tr><tr><td>tokenId</td><td>字串</td><td>用於登入的 PAT 的 ID</td></tr><tr><td>tokenName</td><td>字串</td><td>PAT 的名稱</td></tr></tbody></table>

## reactivate\_site

租用戶中的站台重新啟用時，會發生 `reactivate_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## revoke\_personal\_access\_token

個人存取權杖 (PAT) 在 Tableau Cloud Manager 中被撤銷時，會發生 `revoke_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>tokenId</td><td>字串</td><td>已撤銷 PAT 的 ID</td></tr><tr><td>tokenName</td><td>字串</td><td>PAT 的名稱</td></tr></tbody></table>

## revoke\_session

使用者因工作階段撤銷而登出時（例如使用者明確登出或工作階段過期），會發生 `revoke_session` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td colspan="3">此事件僅使用通用屬性。有關更多資訊，請參閱本主題中的<a href="#common-attributes">通用屬性</a>部分。</td></tr></tbody></table>

## site\_capacity\_change

特定站台的容量配置變更時，會發生 `site_capacity_change` 事件。每個事件適用於單一容量類型。變更多個容量會為每個容量產生單獨的事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>capacityName</td><td>字串</td><td>變更的容量類型的正式名稱</td></tr><tr><td>newCapacityAmount</td><td>整數</td><td>配置給站台的新容量</td></tr><tr><td>oldCapacityAmount</td><td>整數</td><td>先前配置給站台的容量</td></tr></tbody></table>

## site\_capacity\_default\_change

租用戶層級的預設站台容量配置變更時，會發生 `site_capacity_default_change` 事件。預設適用於新增至租用戶的新站台，不會變更現有站台。由於變更會設定租用戶預設值，而不是修改特定站台，因此 `siteId`、`siteName` 和 `siteUri` 屬性為 NULL。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>capacityName</td><td>字串</td><td>變更的容量類型的正式名稱</td></tr><tr><td>newCapacityAmount</td><td>整數</td><td>新的預設容量</td></tr><tr><td>oldCapacityAmount</td><td>整數</td><td>先前的預設容量</td></tr></tbody></table>

## site\_limits\_change

站台角色（Creator、Explorer 或 Viewer）的站台層級授權容量限制變更時，會發生 `site_limits_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>newCreatorCapacity</td><td>整數</td><td>Creator 站台角色限制的新值。若新限制為預設雲端限制，則不包括在內。</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>布林值</td><td>新的 Creator 限制已設定為預設雲端限制</td></tr><tr><td>newExplorerCapacity</td><td>整數</td><td>Explorer 站台角色限制的新值。若新限制為預設雲端限制，則不包括在內。</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>布林值</td><td>新的 Explorer 限制已設定為預設雲端限制</td></tr><tr><td>newViewerCapacity</td><td>整數</td><td>Viewer 站台角色限制的新值。若新限制為預設雲端限制，則不包括在內。</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>布林值</td><td>新的 Viewer 限制已設定為預設雲端限制</td></tr><tr><td>oldCreatorCapacity</td><td>整數</td><td>Creator 站台角色限制的先前值。若先前的限制為預設雲端限制，則不包括在內。</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>布林值</td><td>先前的 Creator 限制已設定為預設雲端限制</td></tr><tr><td>oldExplorerCapacity</td><td>整數</td><td>Explorer 站台角色限制的先前值。若先前的限制為預設雲端限制，則不包括在內。</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>布林值</td><td>先前的 Explorer 限制已設定為預設雲端限制</td></tr><tr><td>oldViewerCapacity</td><td>整數</td><td>Viewer 站台角色限制的先前值。若先前的限制為預設雲端限制，則不包括在內。</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>布林值</td><td>先前的 Viewer 限制已設定為預設雲端限制</td></tr></tbody></table>

## suspend\_site

租用戶中的站台暫停時，會發生 `suspend_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>suspensionSource</td><td>字串</td><td>站台暫停的來源</td></tr></tbody></table>

## tcm\_activity\_log\_access

存取 Tableau Cloud Manager (TCM) 活動記錄檔資料時，會發生 `tcm_activity_log_access` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>eventProcessedTimeEnd</td><td>字串</td><td>存取資料的結束時間（基於事件的處理時間戳記）。若未包括，則假定已存取所有可用資料。</td></tr><tr><td>eventProcessedTimeStart</td><td>字串</td><td>存取資料的開始時間（基於事件的處理時間戳記）。若未包括，則假定已存取所有可用資料。</td></tr><tr><td>eventTypeAccessed</td><td>字串</td><td>存取的事件類型。若未包括，則假定已存取所有可用資料。</td></tr></tbody></table>

## track\_private\_connection\_usage

`track_private_connection_usage` 事件監視租戶的私人連線使用，每小時記錄一次資料。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>endpointId</td><td>字串</td><td>私人連線的虛擬私人雲端 (VPC) 端點 ID</td></tr><tr><td>endpointServiceName</td><td>字串</td><td>私人連線的 AWS 端點服務名稱</td></tr><tr><td>endpointServiceRegion</td><td>字串</td><td>私人連線的 AWS 端點服務區域</td></tr><tr><td>usageQuantity</td><td>長整數</td><td>透過私人連線傳送的資料量，以位元組為單位。此數值代表該記錄項目前一小時的用量。</td></tr></tbody></table>

## update\_personal\_access\_token

個人存取權杖 (PAT) 更新時，會發生 `update_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字串</td><td>PAT 過期時的時間戳記</td></tr><tr><td>tokenId</td><td>字串</td><td>已建立 PAT 的 ID。若建立嘗試失敗，則不包括在內。</td></tr><tr><td>tokenName</td><td>字串</td><td>PAT 的名稱</td></tr></tbody></table>

## update\_private\_connection

私人連線更新時，會發生 `update_private_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>newDescription</td><td>字串</td><td>新增私人連線說明</td></tr><tr><td>newSiteIds</td><td>字串</td><td>使用逗號分開的新私人連線站台 ID 清單。</td></tr><tr><td>oldDescription</td><td>字串</td><td>上一個私人連線說明</td></tr><tr><td>oldSiteIds</td><td>字串</td><td>使用逗號分開的上一個新私人連線站台 ID 清單。</td></tr><tr><td>privateConnectionId</td><td>字串</td><td>已更新私人連線的 ID</td></tr></tbody></table>

## update\_session

工作階段的過期時間更新時，會發生 `update_session` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字串</td><td>工作階段的新過期時間</td></tr></tbody></table>

## update\_tenant

租用戶名稱或狀態更新時，會發生 `update_tenant` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>newStatus</td><td>字串</td><td>更新後的租用戶狀態</td></tr><tr><td>newTenantName</td><td>字串</td><td>更新後的租用戶名稱</td></tr><tr><td>newTenantOrg62Id</td><td>字串</td><td>更新後的租用戶 Org62 ID</td></tr><tr><td>newTenantUri</td><td>字串</td><td>更新後的租用戶統一資源識別碼 (URI)</td></tr><tr><td>oldStatus</td><td>字串</td><td>更新前的租用戶狀態</td></tr><tr><td>oldTenantOrg62Id</td><td>字串</td><td>更新前的租用戶 Org62 ID</td></tr></tbody></table>

## update\_user

租用戶中的現有使用者更新時，會發生 `update_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>newEmail</td><td>字串</td><td>使用者的新電子郵件</td></tr><tr><td>newLanguage</td><td>字串</td><td>使用者的新語言代碼</td></tr><tr><td>newLocale</td><td>字串</td><td>使用者的新地區設定代碼</td></tr><tr><td>oldEmail</td><td>字串</td><td>使用者先前的電子郵件</td></tr><tr><td>oldLanguage</td><td>字串</td><td>使用者先前的語言代碼</td></tr><tr><td>oldLocale</td><td>字串</td><td>使用者先前的地區設定代碼</td></tr><tr><td>userId</td><td>字串</td><td>已新增使用者的唯一 ID</td></tr><tr><td>userName</td><td>字串</td><td>已新增至租用戶的使用者的使用者名稱</td></tr></tbody></table>

## update\_user\_site\_role

透過新增、變更或移除其站台角色來更新使用者對站台的存取權時，會發生 `update_user_site_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>已新增至租用戶的使用者的電子郵件</td></tr><tr><td>newIdp</td><td>字串</td><td>指派給站台使用者的新驗證方法，若使用者正在從站台中移除，則為 null。</td></tr><tr><td>newRole</td><td>字串</td><td>使用者在站台上的新角色，若使用者正在從站台上移除，則為 null。</td></tr><tr><td>oldIdp</td><td>字串</td><td>先前指派給站台使用者的驗證方法，若使用者先前在站台上沒有角色，則為 null。</td></tr><tr><td>oldRole</td><td>字串</td><td>使用者在站台上的先前角色，若使用者先前在站台上沒有角色，則為 null。</td></tr><tr><td>userId</td><td>字串</td><td>使用者的唯一識別碼</td></tr><tr><td>userName</td><td>字串</td><td>已新增至站台的使用者的使用者名稱</td></tr></tbody></table>

## update\_user\_tenant\_role

透過新增、變更或移除雲端管理員角色來更新使用者對租用戶的存取權時，會發生 `update_user_tenant_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>email</td><td>字串</td><td>已新增至租用戶的使用者的電子郵件</td></tr><tr><td>newIdp</td><td>字串</td><td>指派給租用戶使用者的新驗證方法，若使用者正在從租用戶中移除，則為 null。</td></tr><tr><td>newRole</td><td>字串</td><td>使用者在租用戶上的新角色，若使用者正在從租用戶中移除，則為 null。</td></tr><tr><td>oldIdp</td><td>字串</td><td>先前指派給租用戶使用者的驗證方法，若使用者先前在租用戶上沒有角色，則為 null。</td></tr><tr><td>oldRole</td><td>字串</td><td>使用者在租用戶上的先前角色，若使用者先前在租用戶上沒有角色，則為 null。</td></tr><tr><td>userId</td><td>字串</td><td>使用者的唯一識別碼</td></tr><tr><td>userName</td><td>字串</td><td>已新增至租用戶的使用者的使用者名稱</td></tr></tbody></table>

## user\_login\_create\_session

使用者透過登入頁面或其他互動式登入登入 Tableau Cloud Manager (TCM) 時，會發生 `user_login_create_session` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字串</td><td>工作階段過期時的時間戳記。若建立嘗試失敗，則不包括在內。</td></tr><tr><td>idpId</td><td>字串</td><td>IdP 的 ID，表示如何對使用者進行驗證。</td></tr><tr><td>idpName</td><td>字串</td><td>IdP 的名稱，表示如何對使用者進行驗證。</td></tr><tr><td>newSessionId</td><td>字串</td><td>工作階段金鑰的新 ID。若建立嘗試失敗，則不包括在內。</td></tr></tbody></table>

## validate\_uat\_jwt

驗證 JSON Web 權杖 (JWT) 時，會發生 `validate_uat_jwt` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>屬性名稱</th><th>類型</th><th>描述</th></tr><tr><td>configId</td><td>字串</td><td>用於驗證的 JWT 設定 ID</td></tr><tr><td>jti</td><td>字串</td><td>JWT ID 宣告。用於在登入時追蹤權杖。</td></tr><tr><td>jwtIssuer</td><td>字串</td><td>JWT 簽發者 (iss) 宣告</td></tr><tr><td>resourceId</td><td>字串</td><td>傳遞給驗證端點的資源 ID。tenantId 或 siteId。</td></tr><tr><td>scope</td><td>字串</td><td>用於授權的 JWT 範圍宣告</td></tr><tr><td>tokenExpirationTime</td><td>字串</td><td>JWT 到期時間 (exp) 宣告值</td></tr><tr><td>使用者名稱</td><td>字串</td><td>JWT 中包含的使用者名稱</td></tr></tbody></table>