---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d87ea964da39825a3385c3cc3167b638fbfb701944b616adeef15b1e519cb111
title: 為 JDBC 連接器啟用 Kerberos 委派
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a347062faf4fa8fdd08953b0e114b8b1a4cbdc8c36dd0b5bdf3d75f94b49df2f
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[跳至主要內容](#main-content)

# 為 JDBC 連接器啟用 Kerberos 委派

從 2020.2 版本開始，Tableau Server 支援 Kerberos 委派用於 JDBC 連接器。

利用 Kerberos 委派，Tableau Server 能夠使用工作簿或檢視 Viewer（檢視者）的 Kerberos 認證代表該 Viewer（檢視者）執行查詢。在以下情況下，這種方法很有用：

- 您需要知道誰正在存取資料（Viewer（檢視者）的名稱將出現在資料來源的存取記錄中）。
- 資料來源具有列層級安全性，即不同的使用者可以存取不同的列。

## 支援的資料來源

Tableau 支援對下列資料來源進行 JDBC Kerberos RunAs 驗證：

- Oracle
- PostgreSQL

原生和以 JDBC 為基礎的連接器在 Linux 的 Tableau Server 上皆使用相同的組態。請參閱[啟用 Kerberos 委派](https://help.tableau.com/v0.0/server-linux/zh-tw/kerberos_delegation.htm)。