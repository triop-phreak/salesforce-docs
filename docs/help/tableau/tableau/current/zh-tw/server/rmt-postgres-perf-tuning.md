---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a84dc5baa60caf1672e09947f12be6b43df3b6173ed329f52574afa574e8557
title: RMT 伺服器的硬體變更 - 調整 PostgreSQL 資料庫
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a66bace5208f0661ca607b264e5bfa24fca9a54c585716b0809025ae15ff6f0
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# RMT 伺服器的硬體變更 - 調整 PostgreSQL 資料庫

有時可能需要升級或變更已安裝 RMT 伺服器的電腦上的硬體。無論作出任何硬體變更（尤其針對記憶體和 CPU），調整安裝於 RMT 伺服器的基礎 PostgreSQL 資料庫時都能受益。

安裝 RMTr 伺服器時，安裝程式會設定 PostgreSQL 資料庫，以便最佳化電腦上可用硬體的使用情形。最佳化範例包括管理緩衝和快取大小。變更電腦上的硬體時，效能可能會受影響。

按照以下步驟操作，就能確保因應硬體變更而更新組態：

1. 開啟 PowerShell 命令提示字元。以管理員身分執行。
2. 巡覽到 Tableau Resource Monitoring Tool 下的必要條件目錄。預設位置為：_C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_。
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. 執行以下命令：
    
    `.\tunePostgres.psl`
    
    您應該會看到一則訊息指出組態檔案已更新。此外也會指出您必須重新啟動 PostgreSQL 服務，變更才會生效。組態檔案的更新不需要伺服器停機。
4. 請重新啟動 PostgreSQL 資料庫。您可以在 Resource Monitoring Tool 未使用的時間執行此操作。