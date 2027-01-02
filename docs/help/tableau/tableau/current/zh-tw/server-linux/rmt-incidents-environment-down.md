---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccb73a723b953d01578b7eedec8c97be5aae5cec3f74e4dbd8be66e873876c5d
title: 環境關閉
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-incidents-environment-down.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-environment-down.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 097fafdfe11a5c36fb06d3845faa37111e01b1e6994fb0980ea63bf10a7a835e
description: Understand Environment Down incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 環境關閉事件

_環境關閉_事件會由系統記錄為嚴重事件，只要我們偵測到您的 Tableau Server 處於離線狀態就會如此記錄。以下是幾個使用案例，其中 Tableau Server 被 Tableau Resource Monitoring Tool 視為離線：

- Resource Monitoring Tool無法從 Tableau Server 獲得回應。在記錄事件之前，Resource Monitoring Tool 將重試三次。
- Resource Monitoring Tool 如果偵測到在所有節點上已停用一程序，則將記錄環境關閉事件。

根據預設，Resource Monitoring Tool 每 30 秒就會輪詢 Tableau Server 的 `http://{TableauServerUrl}/admin/systeminfo.xml` 頁面以檢查狀態。若 30 秒的輪詢間隔不足，請將間隔增加到 60 秒。若狀態為離線，或者在設定值內未回應達到三個連續的輪詢間隔，則會建立嚴重事件。

**附註：**無法使用 rmtadmin set 命令設定輪詢間隔。只能透過編輯 config.json 檔案來變更此設定。

範例 `config.json` 片段如下：

```
{  
  "background":  {  
   "run":true,
   "loglevel":"Information",
    "pollRates":  {  
      "processStatus":  30000  
      }  
    }  
}
```

| 主要 | 資料類型 | 是否為必要項目？ | 描述 |
| --- | --- | --- | --- |
| `processStatus` | 數字 | 選用 | 在 Tableau Server 狀態輪詢之間暫停的時間長度，單位為毫秒。 |

## 誰可以執行此動作

Resource Monitoring Tool 管理員或具備**伺服器/環境管理**角色的 Resource Monitoring Tool 使用者。