---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 232d2e95c508bfa79fce58e50782477a4274d1637d00b3a385d2276a6403ab20
title: 伺服器升級 - 驗證授權狀態
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd2c38d715fdc469ab6b90a317b052e44de90f0b46ef3f623ee6a38f735789cd
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 驗證授權狀態

在升級 Tableau Server 之前，請先檢查目前安裝的產品金鑰，然後比對 Tableau 客戶入口網站列出的產品金鑰、維護到期日期和授權結束日期。

升級前，與產品金鑰相關聯的所有到期日期和結束日期都必須處於最新狀態。

**步驟 1：檢視授權到期日資訊**。

執行以下命令，以便檢視安裝在 Tableau Server 安裝項目中的所有授權：

tsm licenses list

[tsm licenses list](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 命令會傳回所有授權，各自都有一系列欄位。如要升級，您需要記下兩個欄位：

- 針對每個訂閱授權，請記下 LIC EXP 欄位中的日期。LIC EXP 會顯示授權到期的日期，屆時 Tableau Server 將會停止運作。
- 針對每個舊版永久金鑰，請記下 MAINT EXP 欄位。MAINT EXP 會顯示 Tableau Server 部署的維護合約到期日期。

步驟 2：比對 TSM 的授權到期日期與 [Tableau 客戶入口網站](http://customer.tableausoftware.com/)中的授權。

**步驟 3：如果需要，請更新授權**。

如果您的 TSM 維護日期並非最新、到期日期將屆，或者與 Tableau 客戶入口網站所列日期不同，請更新授權。

如要更新授權：

1. 如果您執行 Tableau Server 的電腦已經設定為透過正向 Proxy 連線至網際網路，在啟用之前，請遵循主題[設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)中的程序。
2. 在瀏覽器中開啟 TSM：
    
    http://<tsm-computer-name>:8850
3. 按一下**「設定」**和「授權」，並按一下「全部重新整理」：
    
    ![顯示 Tableau Server 授權清單及其到期日期的授權設定頁面。](/tableau/current/zh-tw/server/zh-tw/Img/licensing.png)

如果這麼做並未更新維護或到期日期，但 Tableau 客戶入口網站卻有顯示其他目前結束日期，請聯絡 [Tableau 技術支援](http://www.tableau.com/zh-tw/support/request)。

升級過程中將重新啟動產品金鑰。

繼續參閱[伺服器升級 - 驗證帳戶](https://help.tableau.com/current/server/zh-tw/server-upgrade-prepare-verify-accounts.htm)。