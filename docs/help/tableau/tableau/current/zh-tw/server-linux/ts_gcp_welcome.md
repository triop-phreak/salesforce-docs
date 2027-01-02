---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0ab47ac97f828effce5aebd9617f8db44a834010e34b05cea5d6522786d1fc3
title: 在 Google 雲端平台上安裝 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ba3a9872e4e17e3e60d83b3f7dd3dc6314ee67e01b17ddc4e492a2c6fb7372d
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Google 雲端平台上安裝 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在 Google 計算引擎 (GCE) 虛擬機器 (VM) 上安裝 Tableau Server 時，您仍然擁有本機環境中 Tableau Server 的高級功能。如果您想要靈活地縱向和橫向擴展，而不必購買和維護昂貴的伺服器集群，則在 GCE VM 上執行 Tableau Server 是絕佳之選。例如，您可以將 Tableau Server 設為高可用性，並與許多組織所仰賴的所有常用企業應用程式（例如 Active Directory）整合。

是否想使用 Windows 版 Tableau Server？請參閱[在 Google 雲端平台上安裝 Tableau Server](https://help.tableau.com/current/server/zh-tw/ts_gcp_welcome.htm "在新瀏覽器索引標籤中開啟主題")。

Tableau Server 可以利用許多原生 Google 雲端服務：

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/)：用於虛擬機器 (VM) 的雲端塊存放。
- [Google Cloud Storage](https://cloud.google.com/storage/)：用於資料存檔案的雲端統一物件存放。
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/)：用於流式和批資料處理的雲端服務。
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/)：用於執行 Spark 和 Hadoop 叢集的雲端服務。

此外，您可以使用任何以下 Google 雲端服務存放用於 Tableau Server 的資料。Tableau 提供了原生[資料連接器](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#exampleconnections_overview.htm)，使您能將資料連線到以下 Google 資料來源中的資料：

- [Google Analytics](https://help.tableau.com/current/pro/desktop/zh-tw/examples_googleanalytics.htm)：用於跟蹤和報告網站流量的 Web 分析工具。
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/zh-tw/examples_googlebigquery.htm)：用於分析的託管企業資料倉儲。
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/zh-tw/examples_googlecloudsql.htm)：託管 SQL 資料庫服務。
- [Google Sheets](https://help.tableau.com/current/pro/desktop/zh-tw/examples_googlesheets.htm)： Google Docs中包括的試算表。

## 此區段的其他文章