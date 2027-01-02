---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84245b159eb901723a831db43a5cdd997de9749fe7efbaee7db330f216463e75
title: 為 JDBC 連接器啟用 Kerberos 委派
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57e7f241d18946011d3e7d58ed5d6028e53625a34cddd09d4c6c78e22bb27ae4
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

原生和以 JDBC 為基礎的連接器在 Linux 的 Tableau Server 上皆使用相同的組態。請參閱[啟用 Kerberos 委派](https://help.tableau.com/current/server-linux/zh-tw/kerberos_delegation.htm)。