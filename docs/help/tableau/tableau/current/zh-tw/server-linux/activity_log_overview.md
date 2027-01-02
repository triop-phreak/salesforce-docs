---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3be1b8f83d3e4554f5da0d8515aa774824bc51f377da3eb83585f53ff364fb7
title: 活動記錄檔
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44db85db0c4ff6d4c77f0cf89e571b7e1f0d6472f5a6df7448603888d5ddfabb
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 活動記錄檔

若您具有包含 Advanced Management 的 Tableau Server，則會自動記錄活動記錄檔，以進行詳細分析和稽核。

使用這些記錄檔可以：

- **檢視和分析事件資料：**存取 Tableau Server 的詳細事件資料，擷取合規性資訊，並跨站台追蹤活動。所有事件都包含時間戳記和動作項目的 ID，若相關，還包含受影響內容的 ID。
- **稽核權限變更：**追蹤和稽核權限變更，例如從群組中新增或移除使用者、在專案之間移動內容以及明確變更內容權限。這對於實作強有力的合規控制至關重要。
- **補充管理員檢視：**增強管理員檢視提供的資訊，以追蹤站台活動和使用情況指標。可以將活動記錄檔資料與監視工具（例如 Splunk 或 Amazon EventBridge）整合，以查詢記錄檔欄位並回答問題，例如使用者執行的最後 10 個動作、誰最後對內容執行了事件以及對內容執行的最後動作是什麼。

## 存取活動記錄檔事件

活動記錄檔事件儲存在本機硬碟上的 `vizportal` 和 `vizqlserver` 資料夾中。預設情況下，資料夾位於 `/var/opt/tableau/tableau_server/data/tabsvc/logs/`。在每個目錄中，您會找到名稱為 `<process name>-cepp-canonical-events_*.log` 的檔案，這些檔案會記錄部署的事件和作業。

有關活動記錄檔事件的完整清單，請參閱[活動記錄檔站台事件類型參考](https://help.tableau.com/current/server-linux/zh-tw/activity_log_schema.htm)。

## 此區段的其他文章