---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d03c5b7a4f8c416f3c038f04deebd498397af1a501a6d064ae30c97fd293d5a
title: Tableau 維護
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce3e3299b9688d5435d3d5ae88bc3c6e49c7d1c5d0c3e6d597014ac133faa4a1
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[跳至主要內容](#main-content)

# Tableau 維護

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

隨著分析在整個組織中的使用不斷成長，Tableau 將成為資料驅動業務決定的關鍵任務。定期的維護活動將使您的 Tableau 部署以最佳狀態運行。監視資料將能促進許多維護決策。

您將操作變更管理程序，以支援對分析的更多使用情況，包括 Tableau Server 的效能調整、負載測試和容量規劃。對於 Tableau Server 和 Tableau Cloud 來說，升級將需要與通訊、教育和支援計畫一起規劃和執行，以轉移到新版本的 Tableau。

## Tableau Server

Tableau Server 管理員將檢查伺服器的狀態、分析和監視伺服器活動、管理排定的任務，並執行其他維護活動。下表列出 Tableau Server 的維護活動：

<table class="table--plain"><thead><tr><th><p>工作</p></th><th><p>描述</p></th><th><p>方式</p></th><th><p>頻率</p></th></tr></thead><tbody><tr><td><p>Active Directory 同步</p></td><td><p>同步 Active Directory 群組</p></td><td><p>Tableau Server 設定</p></td><td><p>每日</p></td></tr><tr><td><p>備份生產環境</p></td><td><p>在 Tableau Server 叢集之外的位置建立內容和設定的副本，在最近 7 天保留</p></td><td><p>TSM CLI</p></td><td><p>每日</p></td></tr><tr><td><p>將生產還原到測試環境</p></td><td><p>將測試環境置於生產環境的目前狀態</p></td><td><p>TSM CLI</p></td><td><p>在進行負載測試、測試升級或參與測試版計畫之前</p></td></tr><tr><td><p>資料庫維護/</p><p>記錄檔清理</p></td><td><p>從 Tableau Server PostgreSQL 資料庫中的表格 http_requests 中移除並封存 Tableau Server 記錄檔、暫存檔和列</p></td><td><p>TSM CLI</p></td><td><p>每月</p><p>&nbsp;</p></td></tr><tr><td><p>負載測試/<br>容量規劃</p></td><td><p>瞭解 Tableau Server 對於您的環境、資料、工作負載和使用情況設定檔進行處理的能力</p></td><td><p>TabJolt（僅限 Windows）</p></td><td><p>每季</p></td></tr><tr><td><p>資源管理</p></td><td><p>封存 180 天內未存取的過時內容</p></td><td><p>管理檢視</p></td><td><p>每年升級兩次至四次</p></td></tr><tr><td><p>升級</p></td><td><p>評估新版本並計劃/執行升級的程序</p></td><td><p>TSM CLI</p></td><td><p>發起人和專案團隊雙方均同意的進度</p></td></tr></tbody></table>

## Tableau Cloud

Tableau Cloud 的優點之一是系統會由 Tableau 維護，因為它是 SaaS 分析平台。因此，您需要最少的維護活動：

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>工作</p></th><th><p>描述</p></th><th><p>方式</p></th><th><p>頻率</p></th></tr></thead><tbody><tr><td><p>過時內容管理</p></td><td><p>封存 180 天內未存取的過時內容</p></td><td><p>管理檢視</p></td><td><p>每年二至四次</p></td></tr><tr><td><p>用戶端升級</p></td><td><p>評估新版本並計劃/執行用戶端升級的程序</p></td><td><p>用戶端測試</p></td><td><p>可配合時間表發佈</p></td></tr></tbody></table>

## 此區段的其他文章