---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38b14a0eb644da75d69dae9406efd7e8cc4fab1a0992f5ea074c8ff0b1b584a9
title: 升級您的 RDS 執行個體
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 949dfd21def908edb903f689fd5958d3f85a37c1a61c4de9258c877fa53bad91
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 升級您的 RDS 執行個體

如果您發現用於託管 Tableau 存放庫的目前 RDS 執行個體是效能瓶頸，則可以將 RDS 執行個體大小升級到更大。本主題說明升級 RDS 執行個體的可用步驟。

1. [備份 Tableau Server 資料](https://help.tableau.com/current/server-linux/zh-tw/db_backup.htm)。
2. 停止 Tableau Server：
    
    `tsm stop`
3. 確認伺服器已關機之後，請登入 AWS Management Console，然後開啟 Amazon RDS 主控台，網址為
    
    https://console.aws.amazon.com/rds/。
4. 在巡覽窗格中，選擇**「資料庫」**，然後選擇您要修改的資料庫執行個體。
5. 選擇**「修改」**。「修改資料庫執行個體」頁面隨即出現。
6. 藉由將資料庫執行個體類別設定為所需的類別，以修改 RDS 執行個體。
7. 選擇**「立即套用」**以確保立即套用變更。有關詳情，請參閱 AWS 文件網站上的[修改執行 PostgreSQL 資料庫引擎的資料庫執行個體](https://docs.aws.amazon.com/zh_tw/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html)。
8. 在 AWS 主控台監視 RDS 執行個體的狀態。可能需要一些時間，但是當狀態顯示為「可用」時，您可以啟動 Tableau Server 並恢復正常運作：
    
    `tsm start`

## 誰可以執行此動作

有權存取 Amazon RDS 帳戶的 Tableau Server 管理員可以執行所有升級 Amazon RDS 執行個體所需的步驟。