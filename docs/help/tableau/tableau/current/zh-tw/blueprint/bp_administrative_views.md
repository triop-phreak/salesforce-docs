---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8c2736033a4c5dc523c93a07ca084be9a96108c6476fab90891a94a8d41afcf
title: 監控用的管理檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_administrative_views.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_administrative_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76ac40d90235bdd39960661ee7f6d3c4ca01712c44756b8007374c657b8f0efb
description: Blueprint guidance on monitoring Tableau with default and custom administrative views and Accelerators.
---
[跳至主要內容](#main-content)

# 監控用的管理檢視

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

可使用預設管理檢視 ([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview.htm))、自訂管理檢視和 [Tableau 加速器](https://help.tableau.com/current/pro/desktop/zh-tw/accelerators.htm)來分析來自 Tableau Server 或 Tableau Cloud 的資料。

管理檢視是 Tableau Server 或 Tableau Cloud 提供的儀表板，可協助您瞭解系統使用率，以及使用者如何與內容互動，讓您主動監控伺服器活動和其他排定的工作。

如要在 Tableau Server 或 Tableau Cloud 中存取管理檢視，您的[站台角色](https://help.tableau.com/current/server/zh-tw/users_site_roles.htm)必須設為伺服器管理員或站台管理員。Tableau Server 管理員可以查看所有伺服器活動的管理檢視；Tableau 站台管理員則有權存取 Tableau Server 的預設管理檢視，但僅限於其所屬站台的此類檢視。對於 Tableau Cloud，站台管理員可以存取各自站台的預設管理檢視，以及 Tableau Cloud，這包括入門工作簿和精選的資料來源。

在 Server 或站台狀態頁面上瀏覽至管理檢視，如下所示。

<table style="width: 100%;"><tbody><tr><td>伺服器狀態</td><td>站台狀態</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/zh-tw/Img/nav_status_multi_site_serveradmin.png" alt="包含首頁、探索、我的最愛、最近、使用者、群組、排程、工作、伺服器狀態和設定選項的功能表。"></td><td><img src="https://help.tableau.com/current/blueprint/zh-tw/Img/nav_status_multi_site_serveradmin01.png" alt="包含首頁、探索、我的最愛、最近、使用者、群組、排程、工作、伺服器狀態和設定選項的功能表。"></td></tr></tbody></table>

  

最佳做法建議：

定期花時間瞭解 Tableau 使用模式和系統使用情況。

- Tableau Server：瞭解應用程式在一天中的效能表現。密切注意背景工作，例如擷取重新整理和訂閱，確認這些工作盡可能適時而且在非尖峰時段/期間執行。對於大量擷取工作負載，建議將背景程式程序隔離到其本身的節點。
- Tableau Cloud：瞭解排程工作的成功/失敗情況和 Bridge 資源使用情況。

## 預設管理檢視

下方簡要說明最適合 Tableau Server 管理員和 Tableau Cloud 站台管理員使用的預設管理檢視：

- 擷取的背景工作 — 已完成、待處理和失敗的擷取工作詳細資訊，以及發生錯誤原因的完整詳細資訊。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_backgrnd.htm))
- 連至 Bridge 已連線資料來源的流量 — ([Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_bridge_datasources.htm))
- Bridge 擷取項目 - ([Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_bridge_extract.htm))
- 非擷取的背景工作 — 已完成、待處理和失敗的非擷取背景工作詳細資訊，以及發生錯誤原因的完整詳細資訊。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_backgrnd_nonextract.htm))
- 背景工作延遲 — 背景工作的排定開始時間與實際開始時間之間的差異。使用該檢視有助於您確定可以透過重新分配工作計畫和優化任務來提升伺服器效能的位置。背景工作延遲是確定是否應隔離背景程式程序並擴展以增加資料重新整理能力的重要指標。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_background_task_delay.htm))
- 加載時間統計資料 — 檢視載入時間和效能歷程。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_stats_load_time.htm))
- 檢視效能 — 在指定時段內檢視載入時間和最慢檢視的整體分佈。將工作階段數量的峰值與緩慢的載入時間的峰值比較，以識別一天中有大量使用者流量減慢伺服器速度的時間。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_performance_views.htm))
- 流程執行的效能 — 檢視站台上所有流程的效能歷程([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_performance_flows.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/prep_conductor_admin_views.htm#performance-of-flow-runs))
- 空間使用情況統計資料 — 已發佈工作簿和資料來源使用的空間，包括擷取和即時連線。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview_space.htm))。
- 伺服器磁碟空間 — 伺服器節點目前和歷史磁碟空間使用情況。使用「伺服器磁碟空間」檢視可檢視執行 Tableau Server 的伺服器上正在使用多少磁碟空間，其中磁碟空間僅指安裝 Tableau Server 的分割區。您也可以使用此檢視來識別磁碟空間使用情況的突然變化。([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview_space_all_nodes.htm))
- 過時內容 - ([Tableau Server](https://help.tableau.com/current/server/zh-tw/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/adminview-stale-content.htm))
- [Tableau Desktop 授權使用量](https://help.tableau.com/current/server/zh-tw/adminview_desktop_license_usage.htm) - Tableau Desktop 授權使用量的摘要。確實管理授權，並確定您是否需要更多或更少的授權。此檢視僅供伺服器管理員使用。
- [Tableau Desktop 授權到期](https://help.tableau.com/current/server/zh-tw/adminview_desktop_license_expiration.htm) - Tableau Desktop 授權的到期資訊。此檢視僅供伺服器管理員使用。

下列預設管理檢視將主要由站台管理員與專案負責人監視，這在 [Tableau 使用者參與和採用的衡量](https://help.tableau.com/current/blueprint/zh-tw/bp_measure_user_engagement.htm)中介紹：

- [到檢視的流量](https://help.tableau.com/current/server/zh-tw/adminview_serveract.htm) — 已發佈檢視的使用情況和使用者。將流量與預期的受眾規模比較。
- [到資料來源的流量](https://help.tableau.com/current/server/zh-tw/adminview_datasources.htm) — 已發佈資料來源的使用情況和使用者。將流量與預期的受眾規模比較。
- [所有使用者的動作](https://help.tableau.com/current/server/zh-tw/adminview_users_all.htm) — 所有使用者查看站台活動的動作。
- [特定使用者的動作](https://help.tableau.com/current/server/zh-tw/adminview_user.htm) — 特定使用者的動作，包括使用的項目。
- [最近使用者的動作](https://help.tableau.com/current/server/zh-tw/adminview_users_recent.htm) — 使用者最近的動作，包括最後動作時間和閒置時間。

最佳做法建議：

發佈 Tableau 管理工作簿，用於建立與您的閾值一致的資料驅動通知。

- Tableau Server：您應該發佈和擷取預設的管理檢視工作簿，並設定您的通知。在 Tableau Server 中開啟管理檢視之後，可以將暫存工作簿複製到電腦上，在 Tableau Desktop 中開啟，然後發佈到 Tableau Server 中以供其他人檢視。在 Tableau Server 10.x 至 2018.1 中，該位置為「Tableau Server\\data\\tabsvc\\temp」。在 2018.2 及更高版本中，這可以在任何 VizQL Server 程序下使用。例如：Tableau Server\\data\\tabsvc\\temp\\vizqlserver\_1.20182.18.0627.2230。  
      
    在已發行的管理檢視工作簿中，根據您的管理標準，在「空間使用統計」和「載入時間統計」檢視上設定[資料驅動通知](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)，以確定哪些工作簿和資料來源超過了預期的大小限制或載入時間。例如，如果的載入時間標準是少於 10 秒，則一旦載入時間超過 10 秒，資料驅動通知將會通知您。同樣，如果您對工作簿或資料來源的大小設有 1 GB 的標準，則資料驅動通知會在將工作簿或資料來源超過 1 GB 時通知您。
- Tableau Cloud：將管理員洞察入門工作簿複製到新專案中，並設定您的通知。有些範例會包含登入活動，以查看您的使用者群是否低於某個閾值和發行活動。

## 自訂管理檢視

對於深入分析使用者行為和已確定的組織特定 KPI 而言，自訂管理檢視相當實用。對於 Tableau Server，您可以從預設的管理檢視開始，連線到 Tableau Server 存放庫來建立自己的連線，以及使用 [Tableau Server 見解](https://github.com/tableau/community-tableau-server-insights)。Tableau Server 見解是經過彙整的資料來源，可以對您的部署項目進行更深入的分析。

最佳做法建議：

授予 Tableau Server 見解或 Tableau Cloud 管理員洞察資料來源的權限，作為其他人在自訂管理檢視中進一步分析的起點。如需管理 Tableau Cloud 管理員洞察的詳細資訊，請參閱管理[管理員洞察的秘訣](https://help.tableau.com/current/online/zh-tw/adminview_insights_manage.htm#tips-for-managing-admin-insights)。

您可從 GitHub 下載，[Tableau Server 見解](https://github.com/tableau/community-tableau-server-insights)資料來源如下所示：

- TS 背景工作 - 主要用於分析在背景程式程序上執行的擷取重新整理和訂閱服務工作。
- TS 內容 - Tableau Server 上的每個檢視、工作簿和已發佈資料來源有關的高階摘要資料。
- TS 資料連線 - 將工作簿和已發佈資料來源都對應到其完整資料連線。對於回答「哪些工作簿連線到什麼資料來源，並在之後連線到什麼資料庫？」的問題來說相當實用
- TS 事件 — 主要稽核資料來源，用於顯示 Tableau Server 上發生的事件 — 使用者登入、存取檢視、發佈內容等。
- TS 使用者 - 有關使用者活動的彙總資訊。
- TS Web 要求 — 透過 Tableau Server Web 伺服器元件發出的要求。對於瞭解使用者與視覺化項的互動以及效能監視相當實用。

Tableau Cloud 站台管理員將建立管理員洞察專案和資料來源。一開始，此專案和內容僅會向站台管理員顯示。Tableau Cloud 站台管理員應考量到能從這些資料中受益的人，並對其授予相應的權限。Tableau Cloud 管理員洞察資料來源如下所示：

- TS 事件 — 主要稽核資料來源，用於顯示 Tableau Server 上發生的事件 — 使用者登入、存取檢視、發佈內容等。
- TS 使用者 - 有關使用者活動的彙總資訊。

## Tableau 加速器

[Tableau 加速器](https://help.tableau.com/current/pro/desktop/zh-tw/accelerators.htm)是預先建立的儀表板，專為協助您快速展開資料分析而設計。我們的加速器陣容中有兩個儀表板可供管理員用於大規模加快儀表板的載入速度。詳情請參閱 [Tableau 部落格](https://www.tableau.com/zh-tw/blog/how-improve-dashboard-load-times-people-and-processes)。  
  
您可在 [Tableau Exchange](https://exchange.tableau.com/zh-TW) 和 Tableau Desktop 中存取所有加速器。此外，在 Tableau Cloud 中建立工作簿時，也可使用精選加速器。

## 保護內部部署伺服器

若要防止具有發佈/探索權限的使用者連線到他們不應存取的 Tableau Server 資源，請完成以下步驟來配置和保護您的內部部署伺服器。

1. 建立 PostgreSQL 使用者帳戶。
2. 將它命名為：tbladminviews
3. 為「管理檢視」選取最低權限。
4. 將「管理檢視」工作簿範本變更為使用 tbladminviews 而不是 tblwgadmin。
5. 新增連線 IP 原則以拒絕私人（不可路由）IP 位址：
    
    1. 將連線 IP 預設規則變更為「允許」
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. 拒絕私人（不可路由）IP 位址
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255