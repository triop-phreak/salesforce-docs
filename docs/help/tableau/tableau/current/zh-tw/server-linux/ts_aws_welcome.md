---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19f11ac50b1d4c6f7264073e6c65ddf608073f99d6eb704643c1ca177673e1e9
title: 在 Amazon Web Services 上安裝 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 537fd8d9c74a458af1aca12741dbb2f12070b8b0ad7378842fbe8402300b54de
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Amazon Web Services 上安裝 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在 Amazon Web Services (AWS) 虛擬機器 (VM) 上安裝 Tableau Server 時，您仍然擁有本機環境中 Tableau Server 的高級功能。如果您想要靈活地縱向和橫向擴展，而不必購買和維護昂貴的伺服器集群，則在 AWS VM 上執行 Tableau Server 是絕佳之選。例如，您可以將 Tableau Server 設定為具備高可用性，並與許多組織所依賴的全部常用企業應用程式（例如，Active Directory）整合。

是否想使用 Windows 版 Tableau Server？請參閱[在 Amazon Web Services 上安裝 Tableau Server](https://help.tableau.com/current/server/zh-tw/ts_aws_welcome.htm "在新瀏覽器索引標籤中開啟主題")。

Tableau Server 可以利用許多原生 AWS 服務：

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch)：監視基於 AWS 的解決方案的組件。
- [Amazon Route53](https://aws.amazon.com/route53)：用於將使用者請求連線到 AWS 基礎架構的 DNS Web 服務。
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager)：幫助您部署 SSL 和 TLS 憑證以用於 AWS。
- [AWS CloudFormation](https://aws.amazon.com/cloudformation)：說明您使用預定義的範本以受控方式建立和管理相關 AWS 資源。
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing)：您可以使用 Elastic Load Balancing 跨多個 Tableau 閘道指派 Tableau 請求。

此外，您可以使用任何以下 AWS 功能存放用於 Tableau Server 的資料。Tableau 提供了原生資料[連接器](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#exampleconnections_overview.htm)，使您能將資料連線到以下 AWS 資料來源中的資料：

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazonathena.htm)：互動式查詢服務，您可以透過該服務使用 SQL 對 Amazon S3 中的資料進行分析。
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazonaurora.htm)：高效能 MySQL 相容資料庫。
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazonemr.htm)：用於處理大量資料的託管 Hadoop 框架。
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazonredshift.htm)：用於存放和挖掘大量資料的資料倉儲解決方案。
- Amazon Relational Database Service (Amazon RDS)：關聯式資料庫解決方案支援 [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazonaurora.htm)、[PostgreSQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_postgresql.htm)、[MySQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_mysql.htm)、[MariaDB](https://help.tableau.com/current/pro/desktop/zh-tw/examples_mariadb.htm)、[Oracle](https://help.tableau.com/current/pro/desktop/zh-tw/examples_oracle.htm) 和 [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/zh-tw/examples_sqlserver.htm)。
- Amazon Simple Storage Service (Amazon S3)：雲端存放解決方案。

## 此區段的其他文章