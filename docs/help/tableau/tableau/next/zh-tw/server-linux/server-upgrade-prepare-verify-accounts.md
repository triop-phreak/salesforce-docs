---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a446a0c3840f2d8a736fb35acb30acf94480e3e2724ac1f15fae4df134636c6
title: 伺服器升級 - 驗證帳戶
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f58051ad09e8d0a4cb42d6f8b411f6bb7fd3d05ba3f48904a9319ea77372a39d
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 驗證帳戶

在升級 Tableau Server 之前，請確認您要用於執行 Tableau Server 安裝程式的帳戶具有 `sudo` 存取權。

如果您的組織使用外部身分識別存放區（LDAP 或 Active Directory），最佳做法是針對用於繫結 LDAP 的帳戶取得認證或 keytab 檔案。

繼續參閱[伺服器升級 - 備份 Tableau Server](https://help.tableau.com/v0.0/server-linux/zh-tw/server-upgrade-prepare-backup.htm)。