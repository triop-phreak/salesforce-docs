---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9364556c80993c05960a62e040430dbd4df568deedba9b147761eb53046e1f70
title: 在 Microsoft Azure 上安裝 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4640c5067117f9bc0c3067a21bcdd96957c6991b7244d1127e5a8dfc02407fca
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Microsoft Azure 上安裝 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在 Microsoft Azure 虛擬機器 (VM) 上安裝 Tableau Server 時，您仍然擁有本機環境中 Tableau Server 的高級功能。如果您想要靈活地縱向和橫向擴展，而不必購買和維護昂貴的伺服器集群，則在 Microsoft Azure VM 上執行 Tableau Server 是絕佳之選。例如，您可以將 Tableau Server 設定為具備高可用性，並與許多組織所依賴的全部常用企業應用程式（例如，Active Directory）整合。

期望使用 Linux 版 Tableau Server？請參閱[在 Microsoft Azure 上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_welcome.htm "在新瀏覽器索引標籤中開啟主題")。

Tableau Server 可以利用許多原生 Azure 功能：

- [Azure SQL 資料庫](Https://docs.microsoft.com/zh-tw/azure/sql-database/): 使用 Microsoft SQL Server 引擎的關聯式資料庫即服務。
- [Azure Synapse Analytics](https://docs.microsoft.com/zh-tw/azure/sql-data-warehouse/)：（以前的 SQL 資料倉儲）大規模並行處理 (MPP) 雲端分散式資料庫系統。
- [Azure HDInsight 上的 Apache Spark](https://docs.microsoft.com/zh-tw/azure/hdinsight/hdinsight-apache-spark-overview)：巨量資料分析應用程式的開源並行處理框架。
- [Azure Active Directory](https://docs.microsoft.com/zh-tw/azure/active-directory/)：基於雲端的目錄和身分管理服務。

此外，您可以使用任何以下 Microsoft 功能存放用於 Tableau Server 的資料。Tableau 提供了原生資料[連接器](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#exampleconnections_overview.htm)，使您能將資料連接到以下 Microsoft 資料來源中的資料：

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/zh-tw/examples_azure_sql_dw.htm)：企業版雲端資料倉儲。
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/zh-tw/examples_access.htm)：Microsoft Office 中包括的關聯式資料庫管理系統。
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/zh-tw/examples_msas.htm)：Microsoft SQL Server 中的連線分析和交易處理 (OLAP) 及資料採擷工具。
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/zh-tw/examples_excel.htm)：Microsoft Office 中包括的試算表。
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/zh-tw/examples_powerpivot.htm)：使您能將資料從多個資料來源匯入單一工作簿、建立樞紐分析表和資料透檢視以及分析資料的 Microsoft Excel 載入項。
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/zh-tw/examples_sqlserver.htm)：使用結構化查詢語言 (SQL) 的關聯式資料庫管理系統。

## 此區段的其他文章