---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a24e0c37987413df42fcefc26cb2c9c155bb45c27c7efe66e8b6f881c7f318ca
title: 從客戶管理的加密金鑰移轉到外部 KMS
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7ab332f51f806e1a63aeedb18d7d9a6e78823194063f2ee29c4dfd5704e8be1
description: 附註：從客戶管理的加密金鑰切換為外部金鑰管理服務 (KMS) 為永久性動作，無法復原。有關使用外部 KMS 的詳細資訊，請參閱將外部 KMS 用於金鑰管理。
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 從客戶管理的加密金鑰移轉到外部 KMS

> [!WARNING]
> 
> **附註：**從客戶管理的加密金鑰切換為外部金鑰管理服務 (KMS) 為永久性動作，無法復原。有關使用外部 KMS 的詳細資訊，請參閱[將外部 KMS 用於金鑰管理](https://help.tableau.com/current/online/zh-tw/to_external_kms.htm)。

從客戶管理的加密金鑰（使用 Salesforce 的 KMS）移轉至外部 KMS 很簡單，但這是永久性動作，無法復原。變更後，您將在外部 KMS 中管理金鑰，而非 Salesforce 的 KMS。從客戶管理的加密金鑰移轉到外部 KMS 前，請確保瞭解如何在外部 KMS 中執行基本金鑰功能。

移轉後，從外部 KMS 派生的金鑰將寫入新的擷取。Salesforce KMS 金鑰將繼續讀取其寫入的擷取，直到使用基於外部 KMS 的金鑰重新整理擷取為止。

有關客戶管理的加密金鑰和 Salesforce KMS 的更多資訊，請參閱[客戶自管加密金輪](https://help.tableau.com/current/online/zh-tw/to_customer_managed_encryption_keys.htm)。

要從客戶管理的加密金鑰移轉至外部 KMS：

1. 登入 Tableau Cloud 站台。
2. 在左側瀏覽窗格中選取「設定」。
3. 選取「安全」索引標籤。
4. 在「擷取加密 」區段下，將選取從「使用 Salesforce KMS 」變更為「使用外部 KMS」。
5. 閱讀警告，然後選取「切換到外部 KMS」。