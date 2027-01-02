---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb7c6985df07b71fec32ef20aebbb48fa35b42786c0cc1bd76ec76a9562fd14a
title: 外部檔案存放區的效能注意事項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4333354bba74f0fcc3facab68a1a0c22cdd582b75c7c502114adbc5e2a311a2
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 外部檔案存放區的效能注意事項

本主題列出了您在擁有外部檔案存放區時必須考慮的因素，以確保享有最佳效能。

在 Tableau Server 外部設定檔案存放區的這種情況下，您將擷取儲存在網路共用上。這表示，Tableau Server 將在網路間存取此資料。為了確保最佳效能，我們建議以下事項：

- 使用企業級儲存系統以確保可靠性和高資料存取效能。
- 儲存系統支援足夠的讀取 IOPS：
    - 使用固態硬碟。如果使用轉動式硬碟是唯一選項，請使用最快速的磁碟，且盡可能使用更多磁碟。
- 網路基礎結構支援以下內容：
    
    - 至少 10 GB 乙太網路，以支援 Tableau Server 和儲存系統之間的高速資料傳輸。
    - Tableau Server 和儲存系統之間的儲存延遲不超過 10 毫秒。
    
    以上建議是依據 Tableau 團隊進行的測試。您的需求和效能可能會有所不同。強烈建議您建立自己的基準，以評估效能和判斷資源需求。
    
    建立基準時，請將包含工作簿載入時間的 Tableau Server 整體效能視為關鍵指標之一。這一點和此組態特別相關，因為外部檔案存放區主要會影響基於擷取的工作簿。
    
    您可以使用 [Tabjolt](https://github.com/tableau/tabjolt) 建立基準。

## 誰可以執行此動作

Tableau Server 管理員可監視 Tableau Server 效能。不過，您還需要網路、硬體和儲存體的存取權，才能對上述資源進行組態變更。如果您無法存取這些資源，您也可以選擇與網路管理員合作進行變更。