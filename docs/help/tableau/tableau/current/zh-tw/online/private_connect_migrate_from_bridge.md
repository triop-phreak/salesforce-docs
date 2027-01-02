---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c59d249147956f7a334630abf2ad67605a2b708daa65b66b98bcae5f8563a84f
title: 從 Tableau Bridge 移轉到出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05c0a1b5b395a7765c142892a36eeda6b8f569d2266270d5addb55b9e68b6ed3
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 從 Tableau Bridge 移轉到出站私人連線

Tableau Bridge、Data Connect 和私人連線皆可滿足使用 Tableau Cloud 和私人資料時常見的安全性和網路需求。在某些情況下，私人連線提供比 Tableau Bridge 或 Data Connect 更簡單、維護成本更低的解決方案，可能想要更新工作簿或資料來源，以便它使用私人連線而不是 Tableau Bridge 或 Data Connect。可以透過變更連線伺服器名稱（如果需要，也包含連接埠）來更新工作簿或資料來源以使用私人連線。

## 更新資料來源或工作簿以使用私人連線

### 必要條件

您需要知道以下資訊：

- 適用於私人連線的連線位址。站台管理員和雲端管理員有權限存取連線位址。
- 資料庫的連接埠編號（如果與目前連接埠編號不同）。連接埠編號取決於 AWS 中端點服務的設定，設定該連接埠編號的人員（或與設定該連接埠編號的一方互動的人員）應該知道是否需要不同的連接埠編號。站台管理員和雲端管理員也應該知道。

### 更新連線資訊

1. 在左方檢視，選取探索。
2. 前往已發佈的資料來源或工作簿。
3. 如果是資料來源，前往連線索引標籤。如果是工作簿，前往資料來源索引標籤。
4. 選取連線或資料來源的動作功能表 (...)，然後選取編輯連線。
5. 將伺服器名稱變更為私人連線的連線位址。
6. 將伺服器連接埠變更為新連接埠（如果需要變更）。
7. 將網路類型變更為 Tableau Cloud。
8. 選取「儲存」。

### 具有排程擷取重新整理資產的注意事項

- 將網路類型從私人網路變更為 Tableau Cloud 不會變更現有擷取重新整理排程所使用的網路類型。如果變更具有與之關聯的現有提擷取重新整理排程資產的網路類型，則必須建立新的擷取重新整理排程。
- 透過私人連線進行的擷取重新整理會計入[並行重新整理](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm#site-extract-refresh-capacity)，而使用 Tableau Bridge 進行的一些資料擷取重新整理則不會計入。