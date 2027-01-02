---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 627a87a9e21b1ec8eae5a69e4e162f5b89f31f8d1ede858d54888bda600b1ff3
title: 重新整理產品金鑰和屬性的到期日期
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/license_refresh.md
canonical_url: https://help.tableau.com/current/server/zh-tw/license_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85b7e73b9388e5f6546b4b9425e5833f51fd032a2afc75492c7081d0c87dbcf9
description: Refresh the expiration date and attributes of a Tableau Server product key.
---
[跳至主要內容](#main-content)

# 重新整理產品金鑰和屬性的到期日期

使用伺服器 ATR 和可更新訂閱授權 (USL) 時，無須在購買新訂閱期限或向部署新增角色和/或功能時重新整理產品金鑰。這是因為可以更新 USL 產品金鑰以反映 Tableau Server 隨著時間推移的授權容量、功能和訂閱期限變更，伺服器 ATR 會作為背景程式處理序自動重新整理產品金鑰。

**請注意：**如果最近在訂閱續訂的同時啟用了 USL，則無法按照此處所述重新整理授權。相反地，請參閱 Tableau 客戶入口網站以獲取必須在部署中啟用的新 USL 相容產品金鑰；請參見[啟用並註冊 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate.htm)。原始產品金鑰尚未更新，不應再於部署中使用。

若不使用伺服器 ATR，可以手動重新整理產品金鑰。如果在到期日期發生之前重新整理訂用服務(期限)產品金鑰，則產品金鑰不會變更，但到期日期將會變更。這會造成 Tableau 客戶入口網站中列出的產品金鑰與 Tableau Server TSM 產品金鑰清單中列出的產品金鑰不匹配。產品金鑰將在到期日已屆或不久之後變更。如果訂閱（期限）產品金鑰未重新整理且已過期，則 Tableau 將停止工作，必須從 Tableau 客戶入口網站啟用新產品金鑰以重新授權 Tableau Server 安裝，無論使用的是伺服器 ATR 還是手動啟用方法。

另一方面，如果產品金鑰是永久的（舊版），並且其維護已過期，Tableau 將繼續運作，但在續訂維護之前，您將無法存取升級。續訂維護後，若不使用伺服器 ATR，則必須重新整理現有產品金鑰以更新其維護到期日期。產品金鑰永遠不會更改。有關不同產品金鑰類型和相關授權的詳情，請參閱 [tsm licenses list](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMLicenseList)。

**附註**：本主題介紹如何重新整理 Tableau Server、Advanced Management 和 資料管理 的到期日期。有關在 Tableau Desktop 上重新整理維護日期的資訊，請參閱 Tableau Desktop 和 Tableau Prep 部署指南的[重新整理 Tableau Desktop 產品金鑰](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only)。

## 開始之前

驗證授權的到期日期。您可以依照以下 TSM Web 介面程序，或藉由在 CLI 中執行 [tsm licenses list](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMLicenseList)，檢視到期日期。

- 將此日期與 [Tableau 客戶入口網站](http://customer.tableausoftware.com/)中顯示的日期進行比較。
- 如果入口網站未顯示您預期的日期，請聯絡[客戶成功](https://www.tableau.com/zh-tw/support/customer-success)。
- 若要續訂授權，請造訪 [Tableau 續訂](https://www.tableau.com/zh-tw/support/renew)網頁。

如果 TSM 日期與 Tableau 客戶入口網站中顯示的日期不相符，並且以下重新整理動作失敗，請聯絡 [Tableau 支援](https://www.tableau.com/zh-tw/support)。

**附註：**要在離線環境中重新整理產品金鑰，請造訪 Tableau 客戶入口網站，以取得最新的金鑰，然後將其啟動。有關離線啟用的詳細資訊，請參 [離線啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate_off.htm)。在啟用 Tableau Server 之前使用所有授權金鑰。否則，某些使用者可能會變成未授權。

1. 如果您執行 Tableau Server 的電腦已經設定為透過正向 Proxy 連線至網際網路，在啟用之前，請遵循主題[設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)中的程序。
2. 在瀏覽器中開啟 TSM：
    
    https://<tsm-computer-name>:8850
3. 按一下「**設定**」和「授權」，並按一下「全部重新整理」：
    
    ![授權頁面，其中醒目提示「全部重新整理」按鈕。](/tableau/current/zh-tw/server/zh-tw/Img/licensing-refresh.png)

1. 在初始節點（安裝了 TSM 的節點）上以管理員身分開啟命令提示字元。
2. 執行以下命令：
    
    `tsm licenses refresh`