---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d3bacd81c5023835cd32e260e396f06e43d0af7bd1cfa3746fa5e9301ecb0d8
title: 實體快照參考
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/activity_log_entity_snapshots_reference.md
canonical_url: https://help.tableau.com/current/online/zh-tw/activity_log_entity_snapshots_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d0fdcc8d03a5135e4f6445eb95f41a3cdb6f30e6da5720b91a7335556b4b4e3
description: 本主題會介紹透過 Tableau Cloud Manager REST API 可用的實體快照表和欄位。有關實體快照的詳情，請參閱使用實體快照和平台資料。
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 實體快照參考

本主題會介紹透過 Tableau Cloud Manager REST API 可用的實體快照表和欄位。有關實體快照的詳情，請參閱[使用實體快照](https://help.tableau.com/current/online/zh-tw/activity_log_entity_snapshots.htm)和[平台資料](https://help.tableau.com/current/api/cloud-manager/zh-tw/docs/platform_data.html)。

## 實體快照表

請使用右側按字母順序排列的實體表清單，或使用 **ctrl/cmd-f** 直接前往您想到的關鍵字。

**附註：**時間戳記以 ISO 8601 UTC 格式記錄。

## capabilities

`capabilities` 實體類型包含有關權限可授與或拒絕的功能的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>description</td><td>字串</td><td>功能允許使用者執行的動作的說明。</td></tr><tr><td>display_name</td><td>字串</td><td>功能對使用者顯示的名稱。</td></tr><tr><td>display_order</td><td>整數</td><td>功能在介面中的列出順序。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>用於在程式碼中引用功能的名稱或 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr></tbody></table>

## data\_connections

`data_connections` 實體類型包含有關工作簿和資料來源使用的連線的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>authentication</td><td>字串</td><td>用於資料連線的驗證方法。</td></tr><tr><td>caption</td><td>字串</td><td>連線在資料窗格中顯示的名稱。</td></tr><tr><td>cloud_file_request_url</td><td>字串</td><td>與資料連線關聯的雲端檔案的請求 URL。此值可以為 Null。</td></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>datasource_id</td><td>整數</td><td>擁有此資料連線的資料來源的 ID。</td></tr><tr><td>db_subclass</td><td>字串</td><td>資料庫類別的子類別。例如，若資料庫類別為 web-data-direct，則子類別為 intuit-quickbook。</td></tr><tr><td>dbclass</td><td>字串</td><td>資料連線的類型，例如 MySQL、PostgreSQL 或 SQL Proxy。</td></tr><tr><td>dbname</td><td>字串</td><td>此連線的資料庫的名稱。</td></tr><tr><td>has_extract</td><td>布林值</td><td>表示資料連線是否為擷取。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>keychain</td><td>字串</td><td>YAML 格式的編碼字串。</td></tr><tr><td>luid</td><td>uuid</td><td>用於識別 Tableau REST API 中連線的唯一識別碼。Tableau 會自動產生此值。</td></tr><tr><td>name</td><td>字串</td><td>資料連線的唯一名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>建立資料連線的工作簿或資料來源的 ID。</td></tr><tr><td>owner_type</td><td>字串</td><td>建立資料連線的內容的類型。工作簿或資料來源。</td></tr><tr><td>password</td><td>布林值</td><td>表示密碼是否內嵌在擁有者中。</td></tr><tr><td>port</td><td>整數</td><td>連線的連接埠號碼。</td></tr><tr><td>query_tagging_enabled</td><td>布林值</td><td>表示針對此資料連線的查詢在 Tableau 中是否使用有關其來源的資訊進行標記。</td></tr><tr><td>server</td><td>字串</td><td>連線的伺服器的名稱。</td></tr><tr><td>site_id</td><td>整數</td><td>資料連線所在站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>state</td><td>字串</td><td>發佈狀態。使用中或已封存。</td></tr><tr><td>tablename</td><td>字串</td><td>連線的資料庫資料表的名稱。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr><tr><td>username</td><td>字串</td><td>用於連線的使用者名稱。</td></tr><tr><td>using_remote_query_agent</td><td>布林值</td><td>表示資料連線是否使用 Tableau Bridge。</td></tr></tbody></table>

## datasources

`datasources` 實體類型包含有關已發佈資料來源的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>certification_note</td><td>字串</td><td>認證狀態的說明。</td></tr><tr><td>certifier_details</td><td>字串</td><td>認證者資訊的快照。</td></tr><tr><td>certifier_user_id</td><td>整數</td><td>認證資料來源的使用者的 ID。若資料來源未經過認證，則此值為 Null。</td></tr><tr><td>connectable</td><td>布林值</td><td>表示資料來源是否支援透過資料伺服器進行連線。</td></tr><tr><td>content_version</td><td>整數</td><td>每次發佈時更新的資料來源版本號碼。</td></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>data_engine_extracts</td><td>布林值</td><td>表示資料是否以 Tableau 資料擷取的形式提供。</td></tr><tr><td>db_class</td><td>字串</td><td>資料連線的類型，例如 Excel 或 Oracle。</td></tr><tr><td>db_name</td><td>字串</td><td>資料庫的名稱或資料來源的檔案路徑。</td></tr><tr><td>description</td><td>字串</td><td>資料來源的說明。</td></tr><tr><td>document_version</td><td>字串</td><td>此記錄的 .tds 檔案的內部版本。</td></tr><tr><td>extracts_incremented_at</td><td>時間戳記</td><td>上次累加式擷取重新整理的日期和時間。</td></tr><tr><td>extracts_refreshed_at</td><td>時間戳記</td><td>上次完整擷取重新整理的日期和時間。</td></tr><tr><td>first_published_at</td><td>時間戳記</td><td>資料來源的首次發佈日期和時間。</td></tr><tr><td>hidden_name</td><td>字串</td><td>從檔案中擷取的資料來源的自動產生名稱。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>incrementable_extracts</td><td>布林值</td><td>表示是否允許對已發佈資料來源進行累加式擷取。</td></tr><tr><td>is_certified</td><td>布林值</td><td>表示資料來源是否已經過認證。</td></tr><tr><td>is_hierarchical</td><td>布林值</td><td>若為 true，則來源為階層式（多維資料集）資料庫。</td></tr><tr><td>last_published_at</td><td>時間戳記</td><td>資料來源的上次發佈日期和時間。</td></tr><tr><td>luid</td><td>字串</td><td>資料來源的唯一識別碼。</td></tr><tr><td>modified_by_user_id</td><td>整數</td><td>上次修改並發佈資料來源的使用者的 ID。對於較舊的記錄，此值與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>已發佈資料來源的名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>資料來源的擁有者或上傳者的使用者 ID。</td></tr><tr><td>parent_type</td><td>字串</td><td>資料來源的父類型。資料角色、工作簿或 Null。</td></tr><tr><td>parent_workbook_id</td><td>整數</td><td>包含此資料來源的工作簿的 ID。對於已發佈資料來源，此為 Null。</td></tr><tr><td>refreshable_extracts</td><td>布林值</td><td>表示可重新整理的擷取是否可用於已發佈資料來源。</td></tr><tr><td>remote_query_agent_id</td><td>整數</td><td>用於遠端查詢的代理程式的 ID。</td></tr><tr><td>repository_url</td><td>字串</td><td>URL 中使用的資料來源的唯一名稱。</td></tr><tr><td>revision</td><td>字串</td><td>資料來源的版本號碼，每次發佈時遞增。</td></tr><tr><td>site_id</td><td>整數</td><td>與資料來源關聯的站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>size</td><td>長整數</td><td>資料來源的大小（以位元組為單位）。</td></tr><tr><td>state</td><td>字串</td><td>發佈狀態。使用中或已封存。</td></tr><tr><td>table_name</td><td>字串</td><td>與已發佈資料來源關聯的資料表或工作表的名稱。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr><tr><td>using_remote_query_agent</td><td>布林值</td><td>表示對此資料來源的查詢是否使用遠端代理程式。</td></tr></tbody></table>

## flows

`flows` 實體類型包含有關已發佈流程的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>content_version</td><td>整數</td><td>每次發佈時更新的流程版本號碼。</td></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>data_engine_extracts</td><td>布林值</td><td>表示資料是否以 Tableau 資料擷取的形式提供。</td></tr><tr><td>description</td><td>字串</td><td>流程的說明。</td></tr><tr><td>document_version</td><td>字串</td><td>此記錄的 .tfl 檔案的內部版本。</td></tr><tr><td>file_type</td><td>字串</td><td>檔案類型。.tfl 或 .tflx。</td></tr><tr><td>hidden</td><td>布林值</td><td>表示是否對內容管理系統隱藏流程。</td></tr><tr><td>id</td><td>整數</td><td>流程的唯一識別碼。</td></tr><tr><td>is_deleted</td><td>布林值</td><td>表示流程是否位於回收筒中。在還原前，已刪除的流程對使用中作業或使用者請求不可見。</td></tr><tr><td>kind</td><td>字串</td><td>流程的類型。</td></tr><tr><td>last_published_at</td><td>時間戳記</td><td>流程的上次發佈日期和時間。</td></tr><tr><td>luid</td><td>uuid</td><td>流程的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>已發佈流程的名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>流程擁有者或發佈者的使用者 ID。</td></tr><tr><td>project_id</td><td>整數</td><td>與流程關聯的專案的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>與流程關聯的站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>size</td><td>長整數</td><td>流程檔案的大小（以位元組為單位）。</td></tr><tr><td>state</td><td>字串</td><td>流程的狀態。使用中或已封存。預設為使用中。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## group\_users

`group_users` 實體類型包含有關指派給群組的使用者的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>group_id</td><td>整數</td><td>群組的 ID。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>site_id</td><td>整數</td><td>群組使用者的站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>user_id</td><td>整數</td><td>使用者的 ID。</td></tr></tbody></table>

## groups

`groups` 實體類型包含有關使用者群組的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>domain_id</td><td>整數</td><td>與群組關聯的網域的 ID。</td></tr><tr><td>external_user_enabled</td><td>布林值</td><td>表示是否可以將外部使用者新增到群組中。</td></tr><tr><td>grant_license_mode</td><td>字串</td><td>表示何時將授權授與群組成員。ON_SYNC 或 ON_LOGIN。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>last_synchronized</td><td>時間戳記</td><td>Active Directory 群組的上次同步日期和時間。</td></tr><tr><td>luid</td><td>uuid</td><td>與站台 ID 合併時的唯一識別碼。</td></tr><tr><td>minimum_site_role</td><td>字串</td><td>指派給 Active Directory 群組成員的最低站台角色。</td></tr><tr><td>minimum_site_role_id</td><td>整數</td><td>群組的最低站台角色的 ID。</td></tr><tr><td>name</td><td>字串</td><td>群組的名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>擁有群組的使用者的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>群組所屬站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>system</td><td>布林值</td><td>表示群組是由 Tableau 還是由使用者建立。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## next\_gen\_permissions

`next_gen_permissions` 實體類型包含有關指派給使用者、群組和群組集的權限的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>authorizable_id</td><td>整數</td><td>為其指定權限的內容的 ID。</td></tr><tr><td>authorizable_type</td><td>字串</td><td>為其指定權限的內容的類型。「專案」、「工作簿」、「資料來源」、「檢視」或「具名資源」。</td></tr><tr><td>capability_id</td><td>整數</td><td>被授與或拒絕的功能的 ID。</td></tr><tr><td>grantee_id</td><td>整數</td><td>被授與權限的使用者、群組或群組集的 ID。</td></tr><tr><td>grantee_type</td><td>字串</td><td>承授者的類型。「使用者」、「群組」或「GroupAND」。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>permission</td><td>整數</td><td>表示是否對使用者或群組授與或拒絕功能的權限層級。值 1 = 授與群組，2 = 拒絕群組，3 = 授與使用者，4 = 拒絕使用者。較高的值優先。例如，使用者特定的授與可以覆寫群組層級的拒絕。</td></tr><tr><td>site_id</td><td>整數</td><td>權限所屬站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr></tbody></table>

## projects

`projects` 實體類型包含有關用於組織內容的專案的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>admin_insights_enabled</td><td>布林值</td><td>表示專案是否為管理員洞察專案。</td></tr><tr><td>controlled_permissions_enabled</td><td>布林值</td><td>表示權限是否在專案層級進行控制。</td></tr><tr><td>controlling_permissions_project_id</td><td>整數</td><td>控制此專案權限的上階專案的 ID。</td></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>description</td><td>字串</td><td>專案的說明。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>luid</td><td>uuid</td><td>記錄的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>專案的名稱。</td></tr><tr><td>nested_projects_permissions_included</td><td>布林值</td><td>表示巢狀專案的權限是否在專案層級進行控制。</td></tr><tr><td>owner_id</td><td>整數</td><td>擁有專案的使用者的 ID。</td></tr><tr><td>parent_project_id</td><td>整數</td><td>父專案的 ID。對於最上層專案，此為 Null。</td></tr><tr><td>site_id</td><td>整數</td><td>包含專案的站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>special</td><td>整數</td><td>表示這是否為系統建立的專案，例如預設專案。對於系統建立的專案，值為 1，否則值為 Null。</td></tr><tr><td>state</td><td>字串</td><td>專案的狀態。使用中或非使用中。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## projects\_contents

`projects_contents` 實體類型包含有關儲存在專案中的內容的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>content_id</td><td>整數</td><td>儲存在專案中的內容的 ID，由 project_id 表示。與 content_type 一起使用，以唯一識別內容。</td></tr><tr><td>content_type</td><td>字串</td><td>專案中內容的類型。與 content_id 一起使用，以唯一識別內容。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>project_id</td><td>整數</td><td>與記錄關聯的專案的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>與記錄關聯的站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr></tbody></table>

## published\_connection\_revision\_tables

`published_connection_revision_tables` 實體類型包含有關與已發佈連線修訂關聯的資料表的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>published_connection_table_luid</td><td>uuid</td><td>關聯的已發佈連線資料表的 ID。</td></tr><tr><td>revisable_properties</td><td>jsonb</td><td>使用者可以修訂的屬性。</td></tr><tr><td>revision_id</td><td>整數</td><td>關聯修訂的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>關聯站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>system_properties</td><td>jsonb</td><td>系統中繼資料。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## published\_connection\_revisions

`published_connection_revisions` 實體類型包含有關已發佈連線修訂的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>luid</td><td>uuid</td><td>站台內修訂的唯一識別碼。</td></tr><tr><td>owner_id</td><td>整數</td><td>擁有修訂的使用者的 ID。</td></tr><tr><td>published_at</td><td>無時區的時間戳記</td><td>此修訂的發佈日期和時間。</td></tr><tr><td>published_connection_id</td><td>整數</td><td>關聯的已發佈連線的 ID。</td></tr><tr><td>revisable_properties</td><td>jsonb</td><td>使用者可以修訂的屬性。</td></tr><tr><td>revisable_properties_updated_at</td><td>無時區的時間戳記</td><td>可修訂屬性的上次更新日期和時間。</td></tr><tr><td>revisable_properties_version</td><td>整數</td><td>每次更新可修訂屬性時遞增的數字。</td></tr><tr><td>revision_type</td><td>整數</td><td>修訂的類型。值 0 = 草稿，1 = 使用中，2 = 歷史。</td></tr><tr><td>site_id</td><td>整數</td><td>關聯站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>system_properties</td><td>jsonb</td><td>系統中繼資料。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr><tr><td>version_number</td><td>整數</td><td>修訂的遞增版本號碼。</td></tr></tbody></table>

## published\_connection\_tables

`published_connection_tables` 實體類型包含有關與已發佈連線關聯的資料表的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>description</td><td>字串</td><td>已發佈連線資料表的說明。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>luid</td><td>uuid</td><td>站台內資料表的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>已發佈連線資料表的名稱。</td></tr><tr><td>published_connection_id</td><td>整數</td><td>關聯的已發佈連線的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>關聯站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## published\_connections

`published_connections` 實體類型包含有關已發佈連線的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>activated</td><td>布林值</td><td>表示已發佈連線是否可供使用。</td></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>description</td><td>字串</td><td>已發佈連線的說明。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>luid</td><td>uuid</td><td>站台內連線的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>已發佈連線的名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>擁有連線的使用者的 ID。</td></tr><tr><td>project_id</td><td>整數</td><td>關聯專案的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>關聯站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## schedules

`schedules` 實體類型包含有關用於執行工作的排程的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>actionable</td><td>布林值</td><td>表示排程是否可採取動作。</td></tr><tr><td>active</td><td>布林值</td><td>表示排程是否處於使用中狀態。若為 false，則在排程觸發時，任何工作都不會執行。</td></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>day_of_month_mask</td><td>整數</td><td>表示排程執行的日期（月份中的日期）的編碼值。將值轉換為二進位以進行解譯，其中每個二進位位置代表一個月中的一天。值 1 = 第 1 日，10 = 第 2 日，100 = 第 3 日，依此類推。</td></tr><tr><td>day_of_week_mask</td><td>整數</td><td>表示排程執行的日期（星期中的日期）的編碼值。將值轉換為二進位以進行解譯，其中每個二進位位置代表一個星期中的一天。值 1 = 星期日，10 = 星期一，100 = 星期二，1000 = 星期三，10000 = 星期四，100000 = 星期五，1000000 = 星期六。</td></tr><tr><td>defined_by</td><td>整數</td><td>建立排程的機制的類型，例如 0 表示系統管理員，1 表示自助服務。</td></tr><tr><td>end_at_minute</td><td>整數</td><td>排程在其頻率週期內停止觸發的分鐘數。</td></tr><tr><td>end_schedule_at</td><td>無時區的時間戳記</td><td>排程不再觸發的日期和時間。</td></tr><tr><td>hidden</td><td>布林值</td><td>表示排程是否在介面中可見。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>linked_task_enabled</td><td>布林值</td><td>表示使用者是否可以按此排程建立連結工作。</td></tr><tr><td>luid</td><td>uuid</td><td>REST API 中使用的排程的唯一識別碼。</td></tr><tr><td>minute_interval</td><td>整數</td><td>排程在啟動後重新觸發的間隔。由 schedule_type、end_at_minute 或 end_schedule_at 定義。</td></tr><tr><td>name</td><td>字串</td><td>排程的名稱。</td></tr><tr><td>priority</td><td>整數</td><td>從 1（最高）到 100（最低）的排程優先順序。</td></tr><tr><td>run_next_at</td><td>無時區的時間戳記</td><td>排程下次觸發的日期和時間。</td></tr><tr><td>schedule_type</td><td>整數</td><td>排程的頻率。值 0 = 每小時，1 = 每日，2 = 每週，3 = 每月。</td></tr><tr><td>scheduled_action</td><td>整數</td><td>指派給排程的工作的類型。值 0 = 擷取，1 = 訂閱，2 = Active Directory 同步，3 = 自動重新整理擷取，4 = 流程。</td></tr><tr><td>serial_collection_id</td><td>整數</td><td>用於防止同時處理連結作業的 ID。具有相同 serial_collection_id 的作業無法同時執行。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>start_at_minute</td><td>整數</td><td>排程在其頻率週期內啟動的分鐘數。例如，對於每日排程，這是午夜過後的分鐘數。</td></tr><tr><td>timezoneid</td><td>字串</td><td>排程的 IANA 時區，例如 America/Los_Angeles。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## subscriptions

`subscriptions` 實體類型包含有關為使用者設定的訂閱的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>attach_image</td><td>布林值</td><td>表示是否將影像附加到訂閱電子郵件。</td></tr><tr><td>attach_pdf</td><td>布林值</td><td>表示是否將 PDF 附加到訂閱電子郵件。</td></tr><tr><td>content_has_user_references</td><td>布林值</td><td>表示訂閱內容是否包含使用者引用。Null 表示訂閱尚未執行。</td></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>creator_id</td><td>整數</td><td>建立訂閱的使用者的 ID。</td></tr><tr><td>data_condition_type</td><td>字串</td><td>觸發訂閱的資料條件的類型。預設為「Always」。其他值包括 DataPresent、Constant、Band 等。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>is_refresh_extract_triggered</td><td>布林值</td><td>表示訂閱是否由擷取重新整理觸發。</td></tr><tr><td>last_sent</td><td>無時區的時間戳記</td><td>訂閱的上次傳送日期和時間。</td></tr><tr><td>luid</td><td>uuid</td><td>REST API 中使用的訂閱的唯一識別碼。</td></tr><tr><td>schedule_id</td><td>整數</td><td>觸發訂閱的排程的 ID。</td></tr><tr><td>site_id</td><td>整數</td><td>訂閱所在站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>subject</td><td>字串</td><td>訂閱的主旨列或說明。</td></tr><tr><td>subscription_message_id</td><td>整數</td><td>訂閱訊息的 ID。</td></tr><tr><td>target_id</td><td>整數</td><td>所訂閱內容的 ID。</td></tr><tr><td>target_type</td><td>字串</td><td>所訂閱內容的類型。檢視或工作簿。</td></tr><tr><td>user_id</td><td>整數</td><td>接收訂閱的使用者的 ID。</td></tr></tbody></table>

## system\_users

`system_users` 實體類型包含有關系統層級使用者帳戶的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>admin_level</td><td>整數</td><td>表示使用者是否為系統管理員。值 10 = 系統管理員，0 = 非系統管理員。</td></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>custom_display_name</td><td>布林值</td><td>表示是否要防止 Active Directory 覆寫易記名稱。</td></tr><tr><td>domain_id</td><td>整數</td><td>使用者的網域的 ID。</td></tr><tr><td>email</td><td>字串</td><td>該使用者的電子郵件地址。</td></tr><tr><td>failed_login_attempts</td><td>整數</td><td>自上次成功登入以來的登入失敗嘗試次數。</td></tr><tr><td>force_password_update</td><td>布林值</td><td>表示使用者是否必須在下次登入時重設密碼。</td></tr><tr><td>friendly_name</td><td>字串</td><td>介面中用於指稱使用者的名稱。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>last_failed_login</td><td>無時區的時間戳記</td><td>使用者上次登入失敗的日期和時間。</td></tr><tr><td>last_password_update</td><td>無時區的時間戳記</td><td>使用者上次更新密碼的日期和時間。</td></tr><tr><td>name</td><td>字串</td><td>使用者名稱。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## taggings

`taggings` 實體類型包含有關標記和已標記內容之間關係的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>site_id</td><td>整數</td><td>標記所屬站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>tag_id</td><td>整數</td><td>標記的 ID。</td></tr><tr><td>taggable_id</td><td>整數</td><td>已標記項目的 ID。</td></tr><tr><td>taggable_type</td><td>字串</td><td>所標記項目的類型。此值可識別要聯結到哪個資料表。</td></tr><tr><td>user_id</td><td>整數</td><td>擁有標記的使用者的 ID。</td></tr></tbody></table>

## tags

`tags` 實體類型包含有關用於標示內容的標記的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>標記的名稱。</td></tr><tr><td>site_id</td><td>整數</td><td>標記所屬站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## tasks

`tasks` 實體類型包含有關排程工作的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>active</td><td>布林值</td><td>表示工作是否處於使用中狀態。若為 false，則在排程觸發時，工作不會執行。</td></tr><tr><td>args</td><td>字串</td><td>設定為 YAML 格式的工作參數。</td></tr><tr><td>consecutive_failure_count</td><td>整數</td><td>此工作的失敗次數。</td></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>creator_id</td><td>整數</td><td>建立工作的使用者的 ID。</td></tr><tr><td>historical_queue_time</td><td>整數</td><td>工作的歷史佇列時間（以秒為單位）。</td></tr><tr><td>historical_run_time</td><td>整數</td><td>工作的歷史執行時間（以秒為單位）。</td></tr><tr><td>id</td><td>整數</td><td>工作的唯一識別碼。</td></tr><tr><td>last_success_completed_at</td><td>無時區的時間戳記</td><td>工作上次成功完成的日期和時間。</td></tr><tr><td>luid</td><td>uuid</td><td>REST API 中使用的工作的唯一識別碼。</td></tr><tr><td>obj_id</td><td>整數</td><td>與工作關聯的工作簿或資料來源的 ID。</td></tr><tr><td>obj_type</td><td>字串</td><td>與工作關聯的物件的類型。工作簿或資料來源。與 obj_id 一起使用，以唯一識別物件。</td></tr><tr><td>priority</td><td>整數</td><td>工作的優先順序，其中 0 為最高優先順序，10 為預設優先順序。</td></tr><tr><td>run_count</td><td>整數</td><td>自從新增此欄位以來，此工作已執行的次數。對於在欄位存在之前建立的工作，此值可能不准確。</td></tr><tr><td>schedule_id</td><td>整數</td><td>連結到工作的排程的 ID。排程的 run_next_at 時間到達時，連結工作會執行。</td></tr><tr><td>site_id</td><td>整數</td><td>與工作關聯的站台的 ID。用於站台特定的工作。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>state</td><td>整數</td><td>工作的目前狀態。值 0 = 使用中，1 = 暫停，2 = 已停用。</td></tr><tr><td>subtitle</td><td>字串</td><td>有關工作的其他資訊。</td></tr><tr><td>title</td><td>字串</td><td>有關工作的其他資訊。</td></tr><tr><td>type</td><td>字串</td><td>工作的類型。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## users

`users` 實體類型包含有關站台使用者的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>login_at</td><td>無時區的時間戳記</td><td>使用者最近一次登入的日期和時間。</td></tr><tr><td>luid</td><td>uuid</td><td>記錄的唯一識別碼。</td></tr><tr><td>site_id</td><td>整數</td><td>使用者所屬站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>site_role_id</td><td>整數</td><td>使用者的站台角色的 ID。值 0 = 站台管理員，1 = 支援使用者，2 = 發佈者，3 = Explorer，4 = Viewer (可發佈)，5 = Viewer，6 = 未授權(可發佈)，7 = 訪客，8 = 未授權和 9 = 基本使用者。</td></tr><tr><td>system_admin_auto</td><td>布林值</td><td>表示使用者是否為未明確指派給站台的系統管理員。</td></tr><tr><td>system_user_id</td><td>整數</td><td>與此使用者關聯的系統使用者的 ID。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr></tbody></table>

## views

`views` 實體類型包含有關工作簿中檢視的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>caption</td><td>字串</td><td>基於工作簿定義的工作表的說明。</td></tr><tr><td>created_at</td><td>無時區的時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>description</td><td>字串</td><td>檢視的說明。</td></tr><tr><td>fields</td><td>字串</td><td>從工作簿的 .twb 檔案中擷取的欄位。</td></tr><tr><td>first_published_at</td><td>無時區的時間戳記</td><td>檢視的首次發佈日期和時間。若重新發佈包含檢視的工作簿，此值不會變更。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>index</td><td>整數</td><td>檢視在其工作簿中的索引編號。</td></tr><tr><td>is_deleted</td><td>布林值</td><td>表示檢視是否位於回收筒中。</td></tr><tr><td>luid</td><td>uuid</td><td>記錄的唯一識別碼。</td></tr><tr><td>name</td><td>字串</td><td>檢視的名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>擁有檢視的使用者的 ID。</td></tr><tr><td>repository_url</td><td>字串</td><td>URL 中使用的檢視的唯一名稱。</td></tr><tr><td>revision</td><td>字串</td><td>檢視的版本號碼。值從 1.0 開始，每次重新發佈時遞增 0.1</td></tr><tr><td>sheet_id</td><td>字串</td><td>工作表的識別碼。</td></tr><tr><td>sheettype</td><td>字串</td><td>工作表的類型。故事、儀表板或檢視。</td></tr><tr><td>site_id</td><td>整數</td><td>檢視所屬站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>state</td><td>字串</td><td>檢視的狀態。使用中或已停用。</td></tr><tr><td>title</td><td>字串</td><td>從工作簿的 .twb 檔案中擷取的工作表的標題。</td></tr><tr><td>updated_at</td><td>無時區的時間戳記</td><td>記錄的上次更新日期和時間。</td></tr><tr><td>workbook_id</td><td>整數</td><td>包含檢視的工作簿的 ID。</td></tr></tbody></table>

## workbooks

`workbooks` 實體類型包含有關已發佈工作簿的資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td>content_version</td><td>整數</td><td>每次發佈時更新的工作簿版本號碼。</td></tr><tr><td>created_at</td><td>時間戳記</td><td>此記錄的建立日期和時間。</td></tr><tr><td>data_engine_extracts</td><td>布林值</td><td>表示工作簿是否具有關聯的資料引擎擷取。</td></tr><tr><td>default_view_index</td><td>整數</td><td>表示預設顯示哪個檢視。</td></tr><tr><td>display_tabs</td><td>布林值</td><td>若為 true，則工作表在工作簿中顯示為索引標籤。</td></tr><tr><td>document_version</td><td>字串</td><td>儲存工作簿時使用的文件說明的版本。</td></tr><tr><td>first_published_at</td><td>時間戳記</td><td>工作簿的首次發佈日期和時間。重新發佈工作簿時，此值不會變更。</td></tr><tr><td>id</td><td>整數</td><td>記錄的唯一識別碼。</td></tr><tr><td>incrementable_extracts</td><td>布林值</td><td>表示此工作簿是否可以進行累加式擷取重新整理。</td></tr><tr><td>is_deleted</td><td>布林值</td><td>表示工作簿是否位於回收筒中。在還原前，已刪除的工作簿對使用中作業或使用者請求不可見。</td></tr><tr><td>last_published_at</td><td>時間戳記</td><td>工作簿的上次發佈日期和時間。</td></tr><tr><td>luid</td><td>uuid</td><td>記錄的唯一識別碼。</td></tr><tr><td>modified_by_user_id</td><td>整數</td><td>上次修改並發佈工作簿的使用者的 ID。對於較舊的記錄，此值與 owner_id 相同。</td></tr><tr><td>name</td><td>字串</td><td>工作簿名稱。</td></tr><tr><td>owner_id</td><td>整數</td><td>擁有此工作簿的使用者的 ID。</td></tr><tr><td>published_all_sheets</td><td>布林值</td><td>表示是否已發佈工作簿中的所有工作表。</td></tr><tr><td>refreshable_extracts</td><td>布林值</td><td>表示是否可以重新整理工作簿中的擷取。</td></tr><tr><td>repository_url</td><td>字串</td><td>URL 中使用的工作簿的唯一名稱。</td></tr><tr><td>revision</td><td>字串</td><td>工作簿的版本號碼。值從 1.0 開始，每次重新發佈時遞增 0.1</td></tr><tr><td>site_id</td><td>整數</td><td>發佈工作簿的站台的 ID。</td></tr><tr><td>site_luid</td><td>字串</td><td>站台的 LUID。</td></tr><tr><td>size</td><td>長整型</td><td>工作簿的大小（以位元組為單位）。</td></tr><tr><td>thumb_user</td><td>整數</td><td>用於產生縮圖影像的使用者的 ID。除非另有指定，否則此值為 Null。</td></tr><tr><td>updated_at</td><td>時間戳記</td><td>記錄的上次更新日期和時間。</td></tr><tr><td>view_count</td><td>整數</td><td>與工作簿關聯的檢視的總數。</td></tr></tbody></table>