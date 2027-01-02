---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9b052f60b603aa556af83c11b7996f7369115ee89dc810cdd308772128df4ff
title: 伺服器升級 - 驗證帳戶
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c239c145159dae66314d1eb417530ff3f0a34e48ed0f21f098295a8e98bb1707
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 驗證帳戶

在升級 Tableau Server 之前，請確認您擁有以下兩個帳戶的密碼：

- 屬於本機管理員群組成員的帳戶：用來安裝 Tableau Server 的帳戶必須是本機管理員群組的成員。
- 「執行身分」服務帳戶：如果您的組織以 Active Directory 為身分識別存放區且/或您已將 Tableau Server 設為連線到 Active Directory 中的資料來源，則升級時手邊最好持有「執行身分」服務帳戶認證。

Tableau Server 安裝程式不會在升級過程中修改現有目錄權限。但是，在執行安裝程式之前，最好先驗證任何非預設權限組態：

- 如果您已將 Tableau Server 安裝到非預設磁碟上（預設通常為 `C:\Program Files`），則請確認「執行身分」服務帳戶的權限符合[在非預設位置安裝](https://help.tableau.com/current/server/zh-tw/runas_confirm_read_ex.htm#Installi)中指定的必要權限。
- 此外，如果您對執行 Tableau Server 的電腦設定了權限範圍，請確認這些權限符合[Windows 帳戶和權限](https://help.tableau.com/current/server/zh-tw/security_windows_accounts_perms.htm)中指定的必要目錄權限。

繼續參閱[伺服器升級 - 備份 Tableau Server](https://help.tableau.com/current/server/zh-tw/server-upgrade-prepare-backup.htm)。