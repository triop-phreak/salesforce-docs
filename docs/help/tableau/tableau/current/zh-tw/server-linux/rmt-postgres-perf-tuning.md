---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53697c3a3e1efefc8cb611d0ceaa43957c9aea9d966fcf75f0dcda26ad1f6c4c
title: RMT 伺服器的硬體變更 - 調整 PostgreSQL 資料庫
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b49a6dadf58186da827f9423cbb70b59f7429d83f0883520821cdaaea33f7d1
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# RMT 伺服器的硬體變更 - 調整 PostgreSQL 資料庫

有時可能需要升級或變更已安裝 RMT 伺服器的電腦上的硬體。無論作出任何硬體變更（尤其針對記憶體和 CPU），調整安裝於 RMT 伺服器的基礎 PostgreSQL 資料庫時都能受益。

安裝 RMTr 伺服器時，安裝程式會設定 PostgreSQL 資料庫，以便最佳化電腦上可用硬體的使用情形。最佳化範例包括管理緩衝和快取大小。變更電腦上的硬體時，效能可能會受影響。

按照以下步驟操作，就能確保因應硬體變更而更新組態：

1. 以具有完整 sudo 存取權限的使用者身分連線到 RMT 伺服器。
2. 巡覽到「master」目錄，並執行以下命令：
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    您應該會看到一則訊息指出組態檔案已更新。此外也會指出您必須重新啟動 PostgreSQL 服務，變更才會生效。組態檔案的更新不需要伺服器停機。
3. 請重新啟動 PostgreSQL 資料庫。您可以在 Resource Monitoring Tool 未使用的時間執行此操作。