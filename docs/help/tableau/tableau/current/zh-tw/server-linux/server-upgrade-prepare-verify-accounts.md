---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e4caa7dc45016d62468dfc5f2058a4943ea2dcbf01d16eddf521025fac7aa5d
title: 伺服器升級 - 驗證帳戶
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 152712f9e12f1f241a1c68878d079e471af5cfa2b2ba98dc840e1d30b119f98e
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 驗證帳戶

在升級 Tableau Server 之前，請確認您要用於執行 Tableau Server 安裝程式的帳戶具有 `sudo` 存取權。

如果您的組織使用外部身分識別存放區（LDAP 或 Active Directory），最佳做法是針對用於繫結 LDAP 的帳戶取得認證或 keytab 檔案。

繼續參閱[伺服器升級 - 備份 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare-backup.htm)。