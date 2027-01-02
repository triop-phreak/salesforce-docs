---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5b360d285ce04aada385d9627c3df75a05dd7651c06bc7ae7333920077cf3d3
title: 從以內核為基礎的授權移轉成以角色為基礎的授權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f36d77dfeaa93bd8d841db5dedb68a9bb2e5b1088f756c59c43ad09f514a1e4f
description: Migrate Tableau Server from core-based to role-based licensing.
---
[跳至主要內容](#main-content)

# 從以內核為基礎的授權移轉成以角色為基礎的授權

您可以將 Tableau Server 從以核心為基礎的授權指標（對在其上安裝了 Tableau Server 的處理器核心進行計數）移轉到以角色為基礎的授權指標（對具名使用者進行計數）。若要瞭解有關授權指標的詳情，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm#Licensing%20Overview)。

## 準備移轉成以角色為基礎的授權

基於內核的授權允許的使用者數不受限制，包括只能進行檢視的來賓帳戶。每個使用者在新增到 Tableau Server 時都擁有一個網站角色，並且，在授權變更時，這些使用者和網站角色將保留。由於以角色為基礎的授權會限制使用者數，因此您應確保新的以角色為基礎的授權可容納當前連線到 Tableau Server 的使用者數，包括當前使用來賓帳戶的使用者數。

> [!IMPORTANT]
> 
> **重要提示：**重要資訊：若以角色為基礎的全新授權無法容納全部數量的使用者，則某些使用者將轉變為**「未授權」**網站角色，這可能會佔用大量 CPU。若您有大量使用者，則在處理完所有使用者之前，應用程式伺服器流程可能會變得不可用。此操作可能需要數小時才能完成，因此請相應地進行計劃。

在移轉之前，請驗證您是否擁有使用者授權和相應的產品金鑰，以允許所有使用者在移轉完成後存取 Tableau Server:

- 登入 [Tableau 客戶入口網站](http://customer.tableausoftware.com/)以認證授權並複製相關的產品金鑰。
- 若要詳細瞭解網站角色，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
- 若要在 Tableau Server 安裝中對使用者數進行計數，請匯出使用者清單，以便使用諸如 Microsoft Excel 等工具對其進行計數。若要瞭解如何匯出使用者清單，請參閱[匯出使用者清單](http://kb.tableau.com/articles/howto/exporting-user-list?lang=zh-tw)。
- 若為降低 CPU 負載，請在移轉前從環境中移除已不存在或不再需要存取權限的使用者。
- 若您使用 Active Directory 且伺服器上仍存在未授權使用者，則關閉移轉同步功能可防止自動向同步群組授與授權。

## 移轉成以角色為基礎的授權

若要移轉成以角色為基礎的授權，您必須停止 Tableau Server，停用以內核為基礎的產品金鑰，啟用以角色為基礎的產品金鑰，然後啟用 Tableau Server。由於此過程將導致 Tableau Server 重新啟動並對 Tableau Server 使用者造成中斷，因此您應在使用率較低的期間遷移授權。

1. 停止 Tableau Server：
    
    使用 [`tsm stop`](https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm) 命令。
2. 停用以核心為基礎的產品金鑰：
    
    將 [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMDeactivate) 命令與以核心為基礎的產品金鑰結合使用。
3. 啟用以角色為基礎的產品金鑰：
    
    將 [`tsm licenses activate`](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMActivate) 命令與以角色為基礎的產品金鑰結合使用。
4. 啟動 Tableau Server：
    
    使用 [`tsm start`](https://help.tableau.com/current/server-linux/zh-tw/cli_start_tsm.htm) 命令。

## 在具有以角色為基礎的授權的伺服器上使用以角色為基礎的授權

2018.1 版本的 Tableau Server 可讓您將 Creator 以角色為基礎的授權新增到具有以核心為基礎之授權的 Tableau Server 安裝。

**附註：**如果您要將 Tableau Server 安裝升級到 2018.1，而不啟用以角色為基礎的授權，Tableau Server 將繼續依照其先前的方式運作，而且不會對 Tableau Server UI 或權限進行任何變更，只是將舊版 **Viewer** 站台角色重新命名為 **Read Only**。在版本 2018.2 中，**Read Only** 站台角色已棄用，並且在此成為 **Viewer** 站台角色。

當 **Creator** 授權已引入 Tableau Server 時，所有伺服器管理員使用者需要具備 **Creator** 授權角色，其可能需要其他授權。管理員可在 Tableau Server 中使用 `tsm licenses activate` 命令來啟用 **Creator** 授權，以便提升授權使用者的能力。啟用這些以角色為基礎的授權可為您提供以角色為基礎的 Creator 授權所授予功能以及以核心為基礎的授權所授予功能的組合。若要詳細瞭解不同類型基於使用者的授權，請參閱[以角色為基礎的授權](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm#user-based)。

**附註：**在以核心為基礎的授權下對 Tableau Server 具有存取權的使用者（數量不受限制）具有和在以角色為基礎的授權下具有 **Explorer** 授權的使用者同等的功能。**Creator** 功能僅限於定義的使用者授權模式。

例如，如果一個 Tableau Server 安裝了一個 16 核心授權，並包括來賓存取權限，且新增可更新的訂閱金鑰，含有 10 個 Creator 授權，那麼該伺服器就會擁有以下功能：

- 執行 Tableau Server 的硬體上有限的 16 個處理器內核
- 來賓存取權限
- 無限制的 Explorer/Viewer 授權（來自核心授權附帶的無限制使用者授權）
- 10 個 Creator 授權

### 完成從基於內核的授權遷移的範例

對上面的範例進行擴展：如果隨後停用了基於內核的授權，則以下能力將可用：

- 伺服器硬體不受限制
- 無來賓存取權限
- 10 個 Creator 授權

如果隨後新增 50 個 Explorer 授權和 200 個 Viewer 授權，在停用以核心為基礎的授權之後，可使用下列功能：

- 伺服器硬體不受限制
- 無來賓存取權限
- 10 個 Creator 授權
- 50 個 \[Explorer\] 授權
- 200 個 \[Viewer（檢視者）\] 授權