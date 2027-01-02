---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72dbbb869dd4d45d07b01d5fe128bbd4b2890ed213f0018a40eff853558dedc5
title: Tableau Resource Monitoring Tool 活動頁面
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 787f921ddedab8d546e01ce8fda6b11954a2bc311e9c1fba15d4df3b1be3a196
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Resource Monitoring Tool 活動頁面

Tableau Resource Monitoring Tool 包括可幫助監視和分析各種效能指標的儀表板，例如硬體資源使用情況、使用者活動和 Tableau Server 處理序的狀態。這些儀表板可用於識別效能瓶頸和 Tableau Server 的整體健康情況。

本主題介紹**活動**頁面上的資訊。活動頁面為**效能**頁面上的圖表提供了更高層級的詳細資訊。這些儀表板上的篩選器選取會轉移到另一個儀表板上，因此可以在嘗試識別任何效能問題時看到相應的資訊。

活動頁面包含有關以下內容的詳細資訊：

- VizQL 工作階段
- 背景工作
- 資料查詢
- 查看負載
- 最慢檢視

![Tableau Resource Monitoring Tool 活動索引標籤。](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-activity-tabs.png)

## VizQL 工作階段

顯示所選時間範圍內所有 VizQL 工作階段的清單。VizQL 工作階段是使用者與 Tableau Server 上的工作簿進行的一組互動。

按一下工作階段 ID 可查看摘要圖表和更多詳細資訊，例如工作階段期間發出的請求、請求持續時間和相關工作簿工作階段。還可以查看任何相關資料查詢、已回報的事件以及篩選到與 VizQL 工作階段時間範圍相同的環境活動。

## 背景工作

顯示所選時間範圍內所有背景任務的清單。

按一下任務的開始時間以查看有關背景任務的更多詳細資訊，包括顯示完成任務所用時間與完成類似任務所用的平均持續時間比較的摘要。還可以查看已回報的任何相關事件以及執行此任務期間的整體環境活動。

按一下站台名稱可查看有關站台的更多資訊，包括該站台上每個專案的工作簿、檢視和 VizQL 工作階段的數量。

## 資料查詢

顯示所選時間範圍內所有資料查詢的清單。

按一下查詢可查看查詢效能詳細資訊、完整查詢文字和連線詳細資訊。

## 查看負載

顯示選定時間範圍內的渲染檢視清單。

**負載時間嚴重性類別**篩選器允許篩選負載時間比正常預期多很多的檢視。這使用在**慢速檢視負載請求**圖表上使用的相同基線概念和比較。基線是通過計算特定工作簿呈現的前十次的中位數值來建立的。建立基線後每次呈現相同的工作簿時，都會將負載工作簿所需的時間與其自身基線進行比較。

負載時間嚴重性的類別如下：

- **正常：**<=2x 基線
- **長：**\>=2x 基線
- **很長：**\>=4x 基線
- **失敗：**負載失敗或導致錯誤
- **處理中：**基線計算正在進行中，尚未建立。

## 檢視緩慢

按降冪順序顯示花費時間最長的所有檢視清單。此清單基於平均負載持續時間，而不是與基線比較。可以透過按持續時間、發佈者、站台或特定檢視篩選來縮小此清單範圍。

- 按一下檢視以查看有關負載時間的更多詳細資訊，還可以查看在此任務執行期間已回報的任何相關事件和整體環境活動。
- 按一下工作簿以查看有關特定工作簿的更多詳細資訊。

## 誰可以執行此動作

任何 Resource Monitoring Tool 使用者都可以檢視圖表。

## 相關主題

- [使用 Tableau Resource Monitoring Tool 監視 Tableau Server 效能](https://help.tableau.com/current/server-linux/zh-tw/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 效能圖表](https://help.tableau.com/current/server-linux/zh-tw/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool 內容頁面](https://help.tableau.com/current/server-linux/zh-tw/rmt-content-pages.htm)