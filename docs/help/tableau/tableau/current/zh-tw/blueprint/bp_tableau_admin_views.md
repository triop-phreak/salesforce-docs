---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce6206676597e862d35a2e5976acb1382f31a3a90cb4aaf2c3135cc2f12ae0ea
title: 測量的管理檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a3f71aea9677e202c86d11028710ef5281c4b0a82e5f2fd6450e1c620d04dd0
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[跳至主要內容](#main-content)

# 測量的管理檢視

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

系統會使用預設的管理檢視和自訂管理檢視來分析 Tableau Server 存放庫或 Tableau Cloud 管理員洞察中的資料。管理檢視是 Tableau Server 或 Tableau Cloud 提供的儀表板，可供您瞭解使用者如何與內容互動。站台管理員有權存取預設的[管理檢視](https://help.tableau.com/current/server/zh-tw/adminview.htm)。在伺服器或站台狀態頁面上瀏覽至管理檢視，如下所示。

<table style="width: 100%;"><tbody><tr><td>伺服器狀態</td><td>站台狀態</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/zh-tw/Img/nav_status_multi_site_serveradmin.png" alt="包含首頁、探索、我的最愛、最近、使用者、群組、排程、工作、伺服器狀態和設定選項的功能表。"></td><td><img src="https://help.tableau.com/current/blueprint/zh-tw/Img/nav_status_multi_site_serveradmin01.png" alt="包含首頁、探索、我的最愛、最近、使用者、群組、排程、工作、伺服器狀態和設定選項的功能表。"></td></tr></tbody></table>

站台預設管理檢視的簡要說明如下所示。站台管理員應每週查看這些檢視，以瞭解使用者的行為。

- 到檢視的流量 — 已發佈檢視的使用情況和使用者。將流量與預期的受眾規模比較。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_serveract.htm))
- 到資料來源的流量 — 已發佈資料來源的使用情況和使用者。將流量與預期的受眾規模比較。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_datasources.htm))
- 連至 Bridge 已連線資料來源的流量 — ([Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_bridge_datasources.htm))
- 所有使用者的動作 — 所有使用者查看站台活動的動作。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_users_all.htm))
- 特定使用者的動作 — 特定使用者的動作，包括使用的項目。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_user.htm))
- 最近使用者的動作 — 使用者最近的動作，包括最後動作時間和閒置時間。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_users_recent.htm))
- 擷取的背景工作 — 已完成、待處理和失敗的擷取工作詳細資訊，以及發生錯誤原因的完整詳細資訊。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_backgrnd.htm))
- Bridge 擷取項目 - ([Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_bridge_extract.htm))
- 非擷取的背景工作 — 已完成、待處理和失敗的非擷取背景工作詳細資訊，以及發生錯誤原因的完整詳細資訊。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_backgrnd_nonextract.htm))
- 加載時間統計資料 — 檢視載入時間和效能歷程。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_stats_load_time.htm))
- 空間使用情況統計資料 — 已發佈工作簿和資料來源使用的空間，包括擷取和即時連線。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_space.htm))
- 過時內容 - ([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview-stale-content.htm))

對於深入分析使用者行為和已確定的組織特定 KPI 而言，自訂管理檢視相當實用。Tableau Server 管理員將擷取並發佈預設的管理檢視工作簿及其資料來源，以便其他人能夠更進一步瞭解資料、內容和使用者行為。

管理內容的使用者和專案負責人（但不是正式管理員）應可檢視和測量使用情況。對於 Tableau Server 和站台管理員來說，在發佈了預設的管理檢視工作簿後，可以設定[資料驅動通知](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)，例如檢視載入時間過長，或者識別哪些工作簿和資料來源超過了預期的大小限制。這代表，如果您設置的標準是擷取大小應小於 1GB，則系統會在「空間使用統計檢視」上對任何 1GB 或更大的資料發出通知。此外，社群支援的資料來源（即 [Tableau Server 見解](https://github.com/tableau/community-tableau-server-insights)）可從 GitHub 下載。

Tableau Server 見解資料來源如下所示：

- TS 背景工作 - 主要用於分析在背景程式程序上執行的擷取重新整理和訂閱服務工作。
- TS 內容 - Tableau Server 上的每個檢視、工作簿和已發佈資料來源有關的高階摘要資料。
- TS 資料連線 - 將工作簿和已發佈資料來源都對應到其完整資料連線。對於回答「哪些工作簿連線到什麼資料來源，並在之後連線到什麼資料庫？」的問題來說相當實用
- TS 事件 — 主要稽核資料來源，用於顯示 Tableau Server 上發生的事件 — 使用者登入、存取檢視、發佈內容等。
- TS 使用者 - 有關使用者活動的彙總資訊。
- TS Web 要求 — 透過 Tableau Server Web 伺服器元件發出的要求。對於瞭解使用者與視覺化項的互動以及效能監視相當實用。

Tableau Cloud 站台管理員將建立管理員洞察專案和資料來源。一開始，此專案和內容僅會向站台管理員顯示。Tableau Cloud 站台管理員應考量到能從這些資料中受益的人，並對其授予相應的權限。Tableau Cloud 管理員洞察資料來源如下所示：

- TS 事件 — 主要稽核資料來源，用於顯示 Tableau Server 上發生的事件 — 使用者登入、存取檢視、發佈內容等。
- TS 使用者 - 有關使用者活動的彙總資訊。