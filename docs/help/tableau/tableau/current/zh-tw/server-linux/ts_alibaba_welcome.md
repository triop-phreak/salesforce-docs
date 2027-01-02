---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ba5d348a0771ed9eaa2d5f1453efcd23d44c72f17b906d56974a837bdf9b32b
title: 在阿里雲上安裝 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80a8b62564c46374302137ac432b782a117830c6122674f046d87bf675c4f40a
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在阿里雲上安裝 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在阿里雲 Elastic Compute Service (ECS) 執行個體上安裝 Tableau Server 時，您仍然擁有本機環境中 Tableau Server 的進階功能。如果您想擁有縱向和橫向擴展的彈性，且不必購買和維護昂貴的伺服器群，在 ECS 執行個體上執行 Tableau Server 會是絕佳之選。例如，您可以將 Tableau Server 設為高可用性，並與許多組織所仰賴的所有常用企業應用程式（例如 Active Directory）整合。

是否想使用 Windows 版 Tableau Server？請參閱[在阿里雲上安裝 Tableau Server](https://help.tableau.com/current/server/zh-tw/ts_alibaba_welcome.htm "在新瀏覽器索引標籤中開啟主題")。

您可以將使用於 Tableau Server 的資料儲存到以下阿里巴巴資料庫：

- [Apsara DB RDS for Microsoft SQL Server](https://www.alibabacloud.com/tc/product/apsaradb-for-rds-sql-server)：這是 Microsoft SQL Server 託管服務的隨選資料庫。
- [Apsara DB RDS for MySQL](https://www.alibabacloud.com/tc/product/apsaradb-for-rds-mysql)：這是 MySQL 託管服務的隨選資料庫。
- [Apsara DB RDS for PostgreSQL](https://www.alibabacloud.com/tc/product/apsaradb-for-rds-postgresql)：這是 PostgreSQL 託管服務的隨選資料庫。

您可以使用以下原生資料[連接器](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#exampleconnections_overview.htm)連線至阿里雲中的資料：

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/zh-tw/examples_sqlserver.htm)：連線至 Microsoft SQL Server 資料庫。
- [MySQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_mysql.htm)：連線至 MySQL 資料庫。
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_postgresql.htm)：連線至 PostgreSQL 資料庫。
- [其他資料庫 (JDBC)](https://help.tableau.com/current/pro/desktop/zh-tw/examples_otherdatabases_jdbc.htm)：使用 Java Data Connectivity (JDBC) 標準連線至資料庫。
- [其他資料庫 (ODBC)](https://help.tableau.com/current/pro/desktop/zh-tw/examples_otherdatabases.htm)：使用 Open Database Connectivity (ODBC) 標準連線至資料庫。

## 此區段的其他文章