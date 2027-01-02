---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45d40c13b6b27c11d6e40f5f470e67d16ef0e620b1a0eb229003c71f448265f8
title: 檢視伺服器授權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f6ddad613b09197200baf2a2b7c85058f7a3fb531a7597c04555cac6a25b117
description: View Tableau Server licenses and product key information.
---
[跳至主要內容](#main-content)

# 檢視伺服器授權

伺服器管理員可檢視 Tableau Server 的授權和產品金鑰資訊。

## 透過 Tableau Server Web UI 檢視授權

您在 Tableau Server 中巡覽到 \[授權\] 頁面的方式取決於您是有單一網站還是多個網站。

- 在包含單一網站的伺服器上，按一下 \[設定\] ，並按一下 \[授權\] ：
- 在多網站伺服器上，依序按一下網站功能表上的 \[管理所有網站\]、\[設定\] 和 \[授權\]：
    
    **附註：**只有在您以伺服器管理員身分登入後，才會顯示 \[管理所有網站\] 選項。

此頁面顯示已在伺服器上啟用的任何授權的資訊，這些授權包括任何基於使用者的（短期）授權或基於內核的授權。

1. 在瀏覽器中開啟 TSM：
    
    http://<tsm-computer-name>:8850
2. 按一下 \[**設定**\]，然後按一下 \[授權\]：
    
    表格將顯示產品金鑰、過期日期和維護過期資訊。
    
    **附註：**TSM Web UI 提供的授權資訊量有限。使用 TSM CLI 或 Tableau Server Web UI 來檢視其他授權資訊，包括各種類型基於使用者的授權（Creator、Explorer 和 Viewer）的數量。

1. 在初始節點（安裝了 TSM 的節點）上以管理員身分開啟命令提示字元。
2. 執行以下命令：
    
    `tsm licenses list`

此命令會列出 Tableau Server 部署中已啟用的授權。

例如，具有五個 Creator 授權、五個 Explorer 授權、100 個 Viewer 授權和 資料管理 的伺服器可能會提供類似下列的命令輸出：

![四個 Tableau 授權的清單以及有關其到期日期的詳細資訊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/license_list.png)

會傳回以下欄位：

- **KEY**：識別授權的全域唯一 16 字元字串。
- **TYPE**：說明授權類型
    - 短期：短期授權會映像到訂閱排程，且必須續訂。到期日期會列在 LIC EXP 欄位下方。
    - 永久：永久授權僅須購買一次，不需要續訂，但必須重新整理以更新 MAINT EXP 或維護到期日期。
    - 核心：核心授權為映像至執行特定 Tableau Server 服務之電腦的核心數的授權。核心授權允許來賓使用者存取伺服器上的檢視，或內嵌到其他 Web 伺服器。核心授權亦允許無限個 Explorer 和 Viewer 使用者。
- **CREATOR**：核發至 Tableau Server 部署的 Creator 授權數量。
- **EXPLORER**：核發至 Tableau Server 部署的 Explorer 授權數量。
- **VIEWER**：核發至 Tableau Server 部署的 Viewer 授權數量。
- **DATA MANAGEMENT**：Tableau Server 已取得 資料管理 授權 (`True`/`False`)。請參閱[關於 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_overview.htm)。
- **GUEST ACCESS**：Tableau Server 已授權來賓使用者使用。請參閱[來賓使用者](https://help.tableau.com/current/server-linux/zh-tw/users_guest.htm)。使用來賓使用者的功能需要核心授權。請參閱「類型」欄位。
- **LIC EXP**：授權到期的日期，此時 Tableau Server 將會停止運作。短期授權到期。請參閱「類型」欄位。造訪 Tableau [客戶入口網站](https://customer.tableausoftware.com/)，以重新整理授權。
- **MAINT EXP**：僅適用於舊版永久授權 (TYPE = Perpetual)。如為短期授權，此欄位會輸出 `N/A`。MAINT EXP 會顯示 Tableau Server 部署之維護合約的日期到期。若要更新授權維護金鑰，請參閱[重新整理產品金鑰和屬性的到期日期](https://help.tableau.com/current/server-linux/zh-tw/license_refresh.htm)。造訪 Tableau [客戶入口網站](https://customer.tableausoftware.com/)，以檢視維護購買歷程記錄，以及購買額外維護。
- **可更新**：指定授權是否為可更新的訂閱授權（`True`/`False`）
- **LBLM**：指出是否已針對 Tableau Server 部署啟用以登入為基礎的授權管理 (LBLM) (`True`/`False`)。啟用時，LBLM 會允許使用者登入 Tableau Server 以授權其 Tableau Desktop 或 Prep 執行個體，而不用輸入產品金鑰。有關 LBLM 的詳情，請參閱[登入型授權管理](https://help.tableau.com/current/server-linux/zh-tw/license_lblm.htm)。
- **SERVER MANAGEMENT**：Tableau Server 已取得 Advanced Management（之前稱為 Server Management Add-on） 授權 (`True`/`False`)。有關 Advanced Management 詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm) 。

**附註：** Creator 、 Explorer 和 \[Viewer\] 使用者的授權條款是依據基於使用者的授權（短期授權）的條款（如果存在）設定的。因此，只擁有基於內核的授權的伺服器將有不受限制的 Explorer 和 Viewer 使用者和來賓存取權限，但沒有 Creator 使用者。若要瞭解詳情，請參閱[在具有以角色為基礎的授權的伺服器上使用以角色為基礎的授權](https://help.tableau.com/current/server-linux/zh-tw/licensing_migrate_from_core.htm#user-based-with-core)。