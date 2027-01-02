---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdfdb34d32d617d84b34c8b39f0cdb718b5f61d28b95722992a9aa1c02d2b99f
title: 開始使用 Tableau Content Migration Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/zh-tw/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c25641dfca7e7948f262302c4b12b9f18d8c59e41776092bd4e8e424e3d366dd
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 開始使用 Tableau Content Migration Tool

本文將協助您開始使用 Tableau Content Migration Tool。內容包含指向安裝 Content Migration Tool 之前準備工作的相關資訊之其他文章的連結，以及設計移轉計劃與升級現有安裝的步驟。

## 安裝前須知

### 安裝需求

Content Migration Tool 只能安裝在 Windows 作業系統。在安裝之前，必須能夠從安裝 Content Migration Tool 的電腦連線到 Tableau 來源站點（要從中移轉的站點）和目的地站點（您要移轉到的站點）。來源與目的地站台均必須擁有有效的[Advanced Management](https://help.tableau.com/current/online/zh-tw/itm_intro.htm) 授權。有關安裝與升級 Content Migration Tool 的更多資訊，請參閱 [安裝 Tableau Content Migration Tool](https://help.tableau.com/current/online/zh-tw/cmt-install.htm)。

### 與 Tableau Cloud 的相容性

Content Migration Tool 版本 2022.2.1 及更高版本支援所有 Tableau Cloud 部署的內容移轉。我們建議從 [Tableau Advanced Management](https://www.tableau.com/zh-tw/support/releases/advanced-management) 下載頁面安裝最新版本，以利用最新的功能和修正。

### 與 Tableau Server 的相容性

Content Migration Tool 支援 Tableau Server 版本 2019.3 和更高版本的內容移轉。

此表根據 Content Migration Tool 的安裝版本，列出相容的 Tableau Server 版本。

| CMT 版本。 | Tableau Server 版本 |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**附註：**若有 Tableau Server 部署，則可以在 Tableau Server 安裝和 Tableau Cloud 站點上的專案之間移轉內容。兩個站點都必須具有有效的 Advanced Management 授權。

### 與 Tableau 內容的相容性

Content Migration Tool 支援儲存在八個最新版本 Tableau 中的移轉工作簿和發行資料來源。雖然可以移轉現有資料來源，但只有使用下表中連線類型的資料來源才能在移轉過程中變更和修改。有關詳情，請參閱[移轉排程：工作簿](https://help.tableau.com/current/online/zh-tw/cmt-plan_workbooks.htm)和[移轉排程：發行資料來源](https://help.tableau.com/current/online/zh-tw/cmt-plan_datasources.htm)中的「資料來源轉換」。

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>符號分隔文字檔</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics (分析)</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google 雲端硬碟</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>統計檔案</p><p>Tableau 擷取</p><p>Tableau 已發佈資料來源</p><p>Teradata</p><p>文字檔</p><p>Web 資料連接器</p><p>其他資料庫 (ODBC)</p></td></tr></tbody></table>

## 安裝後須知

### 移轉內容時的限制

開始移轉之前，請務必先瞭解使用 Content Migration Tool 移轉內容時的限制。有關詳情，請參閱[移轉限制](https://help.tableau.com/current/online/zh-tw/cmt-migration_limitations.htm)。

### 建立移轉計劃

Content Migration Tool 將引導您將單一站點上不同專案間的內容移轉至相同 Tableau Server 執行個體的新站點，以及移轉至存在於不同的 Tableau Server 執行個體。您可以儲存自己建立的計劃，以便日後的移轉重複使用。有關詳細資訊，請參閱[移轉計劃概觀](https://help.tableau.com/current/online/zh-tw/cmt-depl_plan_overview.htm)。