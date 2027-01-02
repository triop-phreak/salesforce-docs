---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 302712ee7c5e85ac53dda70bc53df2e2be57f7f4e6d7846d42992c1246dcfc98
title: 升級 Tableau Server 概觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85948af8e2b68adfe8f5cdcb38fc490fd3b80bbd3fa48074b00ae5318c0435b2
description: Overview of upgrading Tableau Server on Windows.
---
[跳至主要內容](#main-content)

# 升級 Tableau Server 概觀

本小節中的主題可幫助您升級 Linux 版 Tableau Server 的現有安裝。這些文章會說明實際執行升級_之前_建議的規劃和測試步驟，包含最佳作法、何時準備好實際執行升級、升級單節點伺服器和多節點安裝步驟的相關資訊。我們會盡可能列出可能的缺陷，並幫助您避免這些缺陷。

**附註：**請使用 [Tableau 版本導覽](https://public.tableau.com/shared/6TPPGTWMH?:display_count=n&:origin=viz_share_link)搜尋 Tableau Desktop、Server 和 Prep 中的功能，或者在將目前版本的 Tableau 與更高版本進行比較時查看功能的完整清單。

想使用 Windows 版 Tableau Server？請參閱[升級 Tableau Server 概觀](https://help.tableau.com/current/server/zh-tw/upgrade.htm "在新瀏覽器索引標籤中開啟主題")。

### 升級電腦作業系統

**重要資訊：**任何主要版本的作業系統或Linux系統核心更新升級（例如： RHEL 7.x 至 RHEL 8.x）必須遵循藍/綠指南。**請勿直接在已執行 Tableau Server 的電腦上進行主要版本升級。**即使依照下列步驟操作，Tableau Server 在啟動時也會處於不穩定狀態。  
  
**直接在執行 Tableau Server 的電腦上進行主要作業系統版本升級將導致 Tableau Server 安裝不受支援。**  
  
有關藍/綠方法升級詳情，請參閱[使用藍/綠方法升級 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-blue-green.htm)。

如果要升級 Tableau Server 電腦或叢集中的節點的作業系統，請務必查看並遵循升級的最佳做法。**重大升級（例如：** **RHEL 7.x 至 RHEL 8.x****）必須遵循藍/綠指南。**有關資訊請參閱 [備份 Tableau Server 的最佳作法電腦](https://help.tableau.com/current/server-linux/zh-tw/upgrade_best_practices_server.htm)與[使用藍/綠方法升級 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-blue-green.htm)。

**重要提示：**從版本 2026.3 開始，Tableau Server 會安裝需要 PostgreSQL（存放庫）資料庫中具有 pgvector 擴充功能的服務。從 Tableau Server 版本 2026.2 開始已安裝此功能，但若您使用的是外部存放庫，可能需要單獨安裝和設定 pgvector 擴充功能。有關詳細資訊，請參閱[關於 Tableau Server 和 PostgreSQL 中的 pgvector 擴充功能](https://help.tableau.com/current/server-linux/zh-tw/server_repository_pgvector.htm)。

## 選擇您的升級路徑

### 藍/綠升級

藍/綠升級是一種特殊類型的升級方法，可將停機時間降至最低，但需要知識淵博的 IT 團隊和資源來實作。這些並不適合每個組織，但對於那些擁有適當技術知識和員工的組織來說，它們可能是正確的升級解決方案。有關詳細資訊，請參閱[使用藍/綠方法升級 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-blue-green.htm)。

### 就地升級

有關在 Linux 上升級 Tableau Server 的步驟，請參閱 [升級 Tableau Server (Linux)](https://help.tableau.com/current/server-linux/zh-tw/sug_plan.htm)。

## 此區段的其他文章