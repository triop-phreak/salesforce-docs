---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9cffe3bf2ebfaed597ce615b67e806e53d7c1e4b0d509a1be39bc80122cfd28
title: 資源管理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0b93e59c47bd4fd9032958a16acd1979c04db3a822f8926bd54e05f798ee31b
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[跳至主要內容](#main-content)

# 資源管理

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

注意：此主題僅適用於 Tableau Server。

如 [Tableau 使用者參與和採用的衡量](https://help.tableau.com/current/blueprint/zh-tw/bp_measure_user_engagement.htm)所述，站台管理員應在其站台上維護最新的相關內容，而伺服器管理員則監督整個伺服器以及 [Tableau 監視](https://help.tableau.com/current/blueprint/zh-tw/bp_monitoring.htm)概述的伺服器資源使用方式。您定義的標準應記錄在 [Tableau 通訊](https://help.tableau.com/current/blueprint/zh-tw/bp_communications.htm)說明的 [Tableau 能力提升內部網路](https://help.tableau.com/current/blueprint/zh-tw/bp_enablement_intranet.htm)上。請記住，要有好的系統效能人人有責。

## 過時內容稽核

如果內容已經發佈且已經排定重新整理的時間，但尚未受到檢視，表示該內容正在消耗系統資源，而且可能使得使用者更難在 Tableau Server 中找到更有關的內容。未使用的內容也將在 Tableau Server 中增加備份和還原時間。您每年應移除過時內容兩到四次。如需詳細資訊，請參閱[過時內容](https://help.tableau.com/current/server/zh-tw/adminview-stale-content.htm)。

## 大小稽核

建立工作簿和資料來源大小的政策來監控內容。在「空間使用統計」檢視上設定[資料驅動通知](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)來確定哪些工作簿和資料來源超過了預期大小限制，並使用您下載且與擷取的資料來源一同發佈的預設管理員檢視工作簿版本。例如，如果您設定擷取大小應小於 1 GB 的標準，則會對任何超過這個大小限制的內容發出通知。

## 載入時間稽核

透過制定以工作簿載入時間為主的政策來監視內容。使用您下載並透過擷取的資料來源發佈的預設管理檢視工作簿版本，對長檢視載入時間設定[資料驅動通知](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)。對於長載入時間的工作簿，請使用 [Tableau Desktop](https://help.tableau.com/current/pro/desktop/zh-tw/perf_record_create_desktop.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-tw/perf_record_create_server.htm) 的效能記錄器深入瞭解事件和時間。