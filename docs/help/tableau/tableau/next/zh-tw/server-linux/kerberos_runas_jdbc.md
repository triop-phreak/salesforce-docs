---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f3b4114c3da4f54c829407e4457c24ad156e6d1b631065ed521d2518a72a2e1
title: 為 JDBC 連接器啟用 Kerberos 執行身分驗證
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffd62ae92e9efdbf66f237c0e3cd77d11cdc9ff45db6145fccafb2a0e0b8de7e
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[跳至主要內容](#main-content)

# 為 JDBC 連接器啟用 Kerberos 執行身分驗證

從 2020.2 版本開始，Tableau Server 支援 Kerberos 驗證用於 JDBC 連接器。

您可以將 Tableau Server 設定為使用 Kerberos 服務帳戶來存取資料庫。在這種情況下，Tableau Server 將透過服務帳戶（亦稱為「執行身份服務帳戶」）連線至資料庫。此情況也稱為「執行身份驗證」

若要在 Tableau Server 上使用執行身份驗證，您必須先在使用整合驗證的 Tableau Desktop 中，建立工作簿或資料來源。當您發布到 Tableau Server 時，就會取得使用執行身分驗證的選項。使用 Web 製作建立資料來源時，如果您選取整合驗證，執行身分驗證則為預設操作。

## 支援的資料來源

Tableau 支援使用下列資料來源進行 JDBC Kerberos 委派：

- Oracle
- PostgreSQL

原生和以 JDBC 為基礎的連接器在 Linux 的 Tableau Server 上皆使用相同的組態。若要設定「執行身分」驗證，請參閱[啟用 Kerberos 服務帳戶存取](https://help.tableau.com/v0.0/server-linux/zh-tw/kerberos_runas_linux.htm)。