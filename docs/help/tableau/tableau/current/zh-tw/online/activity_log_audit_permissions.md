---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4d6e31ee4451fff70be85ce4b98d4ce9ce5a3034f4bf93289a5413ee806499e
title: 使用活動記錄稽核權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/zh-tw/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee4fe5b4fea3e85b9e31f5f07183a0229a4e51e45a15beaf68f98d32744af92c
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用活動記錄稽核權限

權限稽核允許系統管理員監視哪些使用者修改了對 Tableau 內容的存取控制。修改存取控制有兩種方法：_明確_變更（透過變更專案或內容項目的權限功能）和_有效_變更（透過變更使用者站台角色、群組成員資格、移動內容等）。所有這些變更都會被記錄下來，因此管理員可以證明安全性和存取控制已進行維護。

有關如何評估權限規則的詳情，請參閱[有效權限](https://help.tableau.com/current/online/zh-tw/permission_effective.htm)。

## 記錄格式

修改使用者或群組對內容的存取權限的每個動作都會有一個記錄檔項目。每個記錄檔項目都以 JSON 格式構建，用特定的金輪表示不同的資訊。記錄檔項目包含兩部分：

- 中繼資料：包含有關動作發生的時間和地點以及執行該動作的使用者的資訊。
- 動作：包含有關哪些內容的權限已變更、哪些功能已變更以及功能已變更為哪些值的資訊。

**附註：**活動記錄檔會記錄透過權限對話方塊 UI 和 REST API 所做的變更。有關 API 方法的詳情，請參閱 [權限方法](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_permissions.htm)。

活動記錄檔項目未格式化，並且記錄檔中的金輪未按任何特定順序排序。稽核權限時，可以將活動記錄檔資料與其他資料來源（例如[管理員洞察](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)）相結合，以將 ID 連結到名稱並讓事件更易於詮釋。

### 範例

以下是一個範例記錄檔項目，顯示了一個群組被允許連線到一個資料來源。

{  
"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

記錄檔項目可擷取有關事件的基本資訊，包括：

- `eventType` 會顯示發生設定權限事件
- `permissionType` 顯示對權限的明確變更
- `contentId` 顯示修改內容的 ID
- `authorizableType` 顯示內容類型，在本例中為資料來源
- `capabilityValue` 顯示變更的功能
- `granteeId` 顯示受影響的承授者
- `actorUserId` 顯示執行變更的使用者的 ID
- `eventTime` 顯示變更的日期和時間

## 事件

記錄檔項目包含權限變更的各種事件類型，比如在內容擁有者發生變更時的 `content_owner_change`，或者建立或更新權限規則時的 `set_permissions`。不同的動作會產生不同的事件。有關事件類型、屬性與其記錄時間的詳情，請參閱[活動記錄檔站台事件類型參考](https://help.tableau.com/current/online/zh-tw/activity_log_schema.htm)。