---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a150653930c014eeb4f225bd9a728a6ac225eb85e2a90ce44b327c788e39b3b
title: 撤銷執行身分服務帳戶權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/runas_change.md
canonical_url: https://help.tableau.com/current/server/zh-tw/runas_change.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b97884040b79ab642dd7447df0eb5e500e995d33f3403f06b7d44cb28495364
description: Revoke permissions from a previous Run As service account.
---
[跳至主要內容](#main-content)

# 撤銷執行身分服務帳戶權限

在 Tableau Sever 設定公用程式中變更執行身分服務帳戶不會從以前的帳戶中移除使用權限。因此，在變更執行身分服務帳戶之後，作為一項安全最佳做法，我們建議從以前的帳戶中手動撤銷使用權限。按照下面的過程進行操作，從以前的執行身分服務帳戶中撤銷使用權限。

如果已變更了您的執行身分服務帳戶，並且組織使用正向 Proxy 解決方案，則您可能需要使用新的執行身分服務帳戶重新設定本機 LAN 設定。有關詳情，請參閱[設定正向 Proxy 伺服器](https://help.tableau.com/current/server/zh-tw/proxy.htm#Configur2)。

您必須使用管理員帳戶登入到 Tableau Server 電腦才能執行以下過程。

## 移除資料夾使用權限

Tableau Server 根據您安裝 Tableau Server 的位置設定 Windows 資料夾使用權限。移除資料夾使用權限之前，請檢閱[驗證資料夾權限](https://help.tableau.com/current/server/zh-tw/runas_confirm_read_ex.htm)以確定將需要為其移除使用權限的資源。為您已確定的每個資源執行以下過程：

1. 對於每個資源（驅動器、資料夾、可執行檔案夾），以右鍵按一下資源，然後按一下 **\[屬性\]** 。
2. 在資源屬性頁面上，按一下 **\[安全\]** 索引標籤，然後按一下 **\[編輯\]** 以變更使用權限。
3. 在 \[使用權限\] 頁面上，選取以前的執行身分服務帳戶，然後按一下 **\[移除\]** 。
4. 按一下 \[**OK**\] （確定）。

## 移除登錄使用權限

從以下登錄位置中移除以前的執行身分服務帳戶：

- HKEY\_CURRENT\_USER\\Software\\Tableau
- HKEY\_LOCAL\_MACHINE\\Software\\Tableau

**警告**：不正確地編輯 Windows 登錄可能會對電腦造成嚴重影響。

1. 透過在 Windows 的 \[執行\] 中輸入 `regedit`，然後按一下 **\[確定\]**，以開啟登入編輯程式。
2. 對於每個登錄目錄，以右鍵按一下 **Tableau** 資料夾，然後按一下 **\[使用權限\]** 。
3. 在 **\[Tableau 的使用權限\]** 頁面上，選取以前的執行身分服務帳戶，然後按一下 **\[移除\]** 。
4. 按一下 \[**OK**\] （確定）。

## 移除安全性原則

從以下安全性原則中移除以前的執行身分服務帳戶：

- 「作為服務登入」原則
- 「允許本機登入」原則

1. 選取 **\[開始\]** \> **\[控制台\]** \> **\[管理工具\]** \> **\[本機安全性原則\]** 。
2. 在 **\[本機安全性原則\]** 中，開啟 **\[本機原則\]** ，選取 **\[使用者使用權限指派\]** 。
3. 對於每個原則：
    1. 以右鍵按一下原則，然後選取 **\[屬性\]** 。
    2. 在屬性原則頁面上，選取以前的執行身分服務帳戶，然後按一下 **\[移除\]** 。
    3. 按一下 \[**OK**\] （確定）。