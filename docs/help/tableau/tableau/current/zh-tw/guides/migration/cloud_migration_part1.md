---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c98caf03920e46decc0ebe5a7f9314656966f920d25471462149a2dd1099575d
title: 規劃移轉
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5741aca7850228540fa715ee907db992d8c2615c7e91d3d5399a1986de3e93cb
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 規劃移轉

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

本主題將帶您完成移轉前應完成的兩項重要規劃工作：資料連線策略與建立驗證機制。您可以在 Tableau Server 說明主題_從 Tableau Server 移轉至 Tableau Cloud 的技術注意事項_（[Windows](https://help.tableau.com/current/server/zh-tw/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/migrate_server_to_cloud_overview.htm)）中找到功能差異摘要清單。執行 [Tableau Cloud 移轉技術準備評估](https://exchange.tableau.com/products/921)，了解在移轉至 Tableau Cloud 前是否有任何可能需要調整的用例。

## 了解 Tableau Cloud

若您是 Tableau Cloud 新手，我們建議您透過註冊線上[自學課程](https://www.tableau.com/zh-tw/learn/training/elearning)來瞭解有關該平台的更多資訊。這些課程可以作為對 Tableau Cloud 的簡介，並在您規劃移轉時為您提供一些背景資訊。

如果您現在熟悉 Tableau Server 的管理，就會發現許多工作與在 Tableau Cloud 中大體相同。但如果移至 Tableau Cloud，與部署和管理軟體相關的工作將由 Tableau 作為受管理的服務處理。您不用擔心升級的問題。前往部落格文章，[我應該將我的 Analytics 移至 Tableau Cloud 嗎？](https://www.tableau.com/zh-tw/blog/should-i-move-my-analytics-cloud)了解更多內容。憑藉 Tableau Cloud，您可以在確保順暢的資料連線、為使用者提供最佳實踐與發展分析社群上投入更多精力。有關管理 Tableau Cloud 站台所涉及內容的更資訊，以及幫助您以管理員身分入門的大量資源，請瀏覽[Tableau Cloud 站台管理員](https://www.tableau.com/zh-tw/learn/get-started/online-admin)頁面。

## 規劃您的資料策略Tableau Cloud

Tableau Cloud 可以連線數十個資料來源，但您必須在開始移轉前製定資料連線計劃。在此部分，我們會為您介紹完成此工作的最佳方式，同時還會介紹 Tableau Cloud 連線資料的兩種方式。

此時的目標是驗證您在移轉到 Tableau Cloud 後是否可以支援當前的資料要求。

### 打掃房子：您的內容讓您滿意嗎？

開始評估各種資料類型以及如何將所有資料來源、工作簿和專案移轉到 Tableau Cloud 前，建議您將此次移轉作為大掃除的機會。大多數執行 Tableau Server 超過一、兩年的組織都會有一些過時的內容：工作簿、資料來源、專案與流程。建議您在移轉前採取以下步驟：

- 可以使用 Tableau Server 中的_過時內容_( [Windows](https://help.tableau.com/current/server/zh-tw/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/adminview-stale-content.htm) ) 管理檢視確定不再使用的內容。將過時、已封存內容移至 Tableau Cloud 通常沒有意義。放手吧！
- 與大多數已經執行 Tableau Server 一段時間的組織一樣，您的內容階層與權限結構可能已經自行「進化」，而且可能有點混亂。在規劃移轉時，請制定一項策略來優化新 Tableau Cloud 站台中的專案、群組與權限結構。
- 如果您是 Tableau Data Management 客戶，請使用這些工具來管理待移動的資料清理、合併與處理。

### 最佳化儀表板效能

就效能而言，一個很好的經驗法則是，若您的儀表板在 Tableau Server 上執行緩慢，那麼它們在 Tableau Cloud 上執行也可能會很慢。在移轉之前，請使用[「最佳化工作簿效能」](https://help.tableau.com/current/pro/desktop/zh-tw/performance_tips.htm)中的步驟解決任何儀表板效能問題。在移轉前進行調整可確保您在 Tableau Cloud 上享受相同的改進效能。

### 製作清單並建立資料來源策略

清理現有內容後，就該清點資料來源了。本練習的目的是確定您要如何使用使用者當前使用的資料來源來支援貴組織中的使用者。

對於每個資料來源：

- 使用下一部分中的 Tableau Cloud 連接器表對其進行交叉檢查。如果支援它，則可以直接進行。如果表中不包含它...
- 請使用[Connectivity with Bridge](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)對其進行交叉檢查，以確定 Tableau Bridge 是否支援您的資料類型。
- 如果資料來源是靜態檔案，Tableau Cloud 支援直接從瀏覽器或 Tableau Desktop 上傳 Excel 或基於文本的資料來源（.xlsx、.csv、.tsv）。可以上傳的最大檔案大小為 1 GB。很可能您的使用者正在連線到共享的公共目錄中的這些類型的檔案。如果如此，則可以將這些檔案上傳到公用雲端空間，例如 Google Drive、Dropbox 或 OneDrive。也可以使用 Bridge。然後，您（或您的使用者）可以將 Tableau Cloud 設定為連線到這些空間以進行即時資料連線。
- 執行 [Tableau Cloud 移轉技術準備評估](https://exchange.tableau.com/products/921)，了解在移轉至 Tableau Cloud 前是否有任何可能需要調整的用例。

#### 支援的 Tableau Cloud 連接器

支援以下連接器Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics（與 SQL&nbsp;Server 相容）</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri 連接器‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL（與 MySQL 相容）‡</p><p>Google 雲端硬碟‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA（僅適用於虛擬連線）‡</p><p>SharePoint Lists‡</p><p>SingleStore（先前為 MemSQL）‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*有關在 Tableau Cloud 將 OAuth 2.0 標準用於 Google BigQuery、OneDrive 和 Dropbox 連線的更多資訊，請參閱 [OAuth 連線](https://help.tableau.com/current/online/zh-tw/protected_auth.htm)。

\*\* Teradata Web 製作目前不支援查詢追蹤功能。有關詳細資訊，請參閱 [Teradata](https://help.tableau.com/current/pro/desktop/zh-tw/examples_teradata.htm)。

‡如果您有 資料管理，則支援虛擬連線。更多資訊，請參閱 Tableau Cloud 說明中的[關於虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

附註：Tableau Cloud 不支援使用 Google Cloud SQL 的 SSL。

## 使用者帳戶與驗證

第二個基本規劃步驟是確定要使用的 Tableau Cloud 使用者驗證機制。

Tableau Cloud 上的預設使用者帳戶名為 TableauID。TableauID 需要多重要素驗證 (MFA) 以確保安全存取 Tableau Cloud。請參見 Tableau Cloud 文件中的[關於多重要素驗證與 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/security_auth.htm#mfa_requirement) 。

如果您的組織使用識別提供者 (IdP) 來啟用身分驗證，則可能會在 Tableau Cloud 中使用。我們原生支援 Salesforce 驗證與 Google OpenID。您還可以為 Azure、Okta、OneLogin、AD FS、PingOne 或任何支援標準 SAML 2.0 驗證的 IdP 設定 SAML。

繼續前，請查看 Tableau Cloud[驗證](https://help.tableau.com/current/online/zh-tw/security_auth.htm)選項以製定計劃。

如果您的組織使用 Azure AD、Okta 或 OneLogin 管理身分，則還可以在 Tableau Cloud 中自動設定使用者與群組。請參閱[透過外部身分提供者自動執行使用者佈建與群組同步](https://help.tableau.com/current/online/zh-tw/scim_config_online.htm)。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. **您在這裡**：規劃您的移轉
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm)
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)