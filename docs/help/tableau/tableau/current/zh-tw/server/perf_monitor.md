---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 877731d05233fbcf264b8b9305479013550bbe7aa4b404e8aa6d51cd7d1ca791
title: 效能監視概觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/zh-tw/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91bfa446e9e70fd9f74f4c46676a0405b32f8068903d38fde2c1996975078d69
description: Overview of monitoring Tableau Server performance and resource usage.
---
[跳至主要內容](#main-content)

# 效能監視概觀

監視伺服器時，您應該收集和分析用於表示伺服器是否效能差或者遇到問題的資料。例如，如果您注意到您的伺服器長時間使用 100% 的其處理能力，那麼您就知道這有問題。

您需要收集和分析的資料可以細分為以下幾大類：

- 資源使用量資料 — Tableau Server 使用硬體資源（如磁碟空間、記憶體和處理器）的情況。
- 會話和載入時間資料 - 使用者與 Tableau Server 的對話模式，包括載入檢視需要的時長，以及存在的併發使用者數。
- 幕後工作資料 - Tableau Server 執行與使用者動作不直接相關的工作的方式。例如，幕後工作包括擷取重新整理工作、訂閱工作等等。

此資料的一部分（包括載入時間資料和擷取重新整理資料）已經可以從 Tableau Server 內建的管理檢視中存取。然而，若要收集資源使用量資料，您需要使用外部效能監視工具。（對於本節而言，我們將使用 Windows 效能監視器作為範例，因為 Windows Server 附帶此監視器。）若要收集其他載入時間資料和背景工作資料，您可以連線到 Tableau Server 存放庫。

在收集了想要分析的效能資料之後，您可以使用本節中附帶的範例工作簿作為分析效能資料的起點。為了更方便地在同一個地方分析效能資料，您可以將建立的檢視作為自訂管理檢視發佈到 Tableau Server。

有關內建管理檢視的詳情，請參閱[管理檢視](https://help.tableau.com/current/server/zh-tw/adminview.htm) 。

有關自訂管理檢視的詳情，請參閱[建立自訂管理檢視](https://help.tableau.com/current/server/zh-tw/adminview_postgres.htm)。

有關進階監視工具的詳情，請參閱 [關於 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-intro.htm)。

**附註：** 若要使用範例工作簿並將檢視發表到 Tableau Server，您必須具有 Tableau Desktop。

## 此區段的其他文章