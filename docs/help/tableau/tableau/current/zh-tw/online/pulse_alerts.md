---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a43d3881c25770487c747ee255ca608f59b075246450ff294137e6a6c6c733a
title: 取得 Tableau Pulse 通知
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b605597a51e371d43ac7c1dec059ec49ea370f5224662e80b4d5bdb271784e52
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 取得 Tableau Pulse 通知

Tableau Pulse 追蹤的指標越過不利閾值範圍或出現新的不利趨勢時提醒您。這些通知報會出現在您的電子郵件和 Slack 摘要中，並以行動通知的形式傳送，這樣您就不會錯過資料的重要變更。如果將摘要頻率設定為每週或每月，Tableau Pulse 會在未收到摘要的日子傳送電子郵件以及 Slack 訊息，其中包含任何發現的通知。

## Tableau Pulse 識別通知的方式

Tableau Pulse 會每 24 小時檢查通知。檢查的同時，Tableau Pulse 產生電子郵件和 Slack 摘要。如果發現閾值或趨勢通知，則該通知將包含在當天的摘要中。如果當天沒有排程收到摘要，Tableau Pulse 會傳送通知電子郵件和 Slack 訊息。這些非週期性訊息是在每天正常傳送摘要的同一時間傳送的。通知徽章也會在接下來的 24 小時內出現在受影響的指標卡和該指標的 Insights Exploration 頁面上，直到下次 Tableau Pulse 檢查通知。

### 閾值超過通知

對於定義不利閾值範圍的指標，Tableau Pulse 會在彙總指標值越過不利範圍時通知。彙總指標值是指標範圍內整個時間範圍的值，例如當月的度量總和。此彙總值會顯示在指標卡片和「見解探索」頁面的頂端。某些指標具有顯示非累積值的圖表。如果其中一個非累積值越過不利閾值範圍，則不會觸發通知，除非該變更導致彙總值進入不利範圍。

Tableau Pulse 僅在指標最初越過不利範圍時通知您。值保持在不利的範圍內時，不會繼續收到通知。但是，如果彙總值回到有利的範圍，然後再次越過不利的閾值範圍，會收到另一則通知。

### 趨勢變化通知

Tableau Pulse 見解平台可監視指標，以偵測資料的重要變更。趨勢變更通知是見解平台查找的見解類型之一。有關 Tableau Pulse 見解的詳情，請參閱 [Tableau Pulse 中的見解平台與見解類型](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm)。

若某個指標出現新的不利趨勢，則會觸發趨勢變更通知。

- 要稱得上新趨勢，則必須與當前趨勢明顯不同。這種變更可能是先前趨勢的陡峭化、平緩化或逆轉變更。
- 必須在指標定義上設定情緒，以確定數值的上升或下降是否為不利趨勢。
- 趨勢變更必須至少持續三個時間段。單日內從有利方向到不利方向的變更不構成趨勢。

Tableau Pulse 僅會在首次識別出趨勢的當天通知您。在同一趨勢持續期間，您將不會繼續收到通知。由於見解平台在識別趨勢時會考慮資料中的模式，因此不會收到預期季節性變化的通知。

在指標頁面上，選取趨勢變更徽章，然後選取前往見解，以查看有關趨勢的詳細資料。

![趨勢變更徽章](/tableau/current/zh-tw/online/zh-tw/Img/pulse_trend_change_badge.png)

瀏覽圖表，以取得見解，從而查看構成不利趨勢的資料點。

![趨勢變更圖表](/tableau/current/zh-tw/online/zh-tw/Img/pulse_trend_change_chart.png)

## 查看新通知

通知會出現在電子郵件和 Slack 中、追蹤的指標上以及作為行動通知。

<table class="table--plain"><thead><tr><th width="30%">位置</th><th>通知描述</th></tr></thead><tbody><tr><td>電子郵件與 Slack 摘要</td><td>通知列於摘要的頂部。摘要中顯示的通知是在產生摘要時發現的通知。通知不會以每週或每月的摘要形式匯總。</td></tr><tr><td>電子郵件與 Slack</td><td>如果 Tableau Pulse 在未安排接收摘要的日期發現通知，將收到包含這些通知的電子郵件以及 Slack 訊息。</td></tr><tr><td>Tableau 首頁</td><td>通知會顯示在首頁頂端的 Tableau Pulse 通知中心。通知會持續出現 24 小時，直到下次 Tableau Pulse 檢查新的不利趨勢。<p><img src="https://help.tableau.com/current/online/zh-tw/Img/pulse_homepage_alert_center.png" alt="Tableau Pulse 通知中心"></p><p>通知徽章也會出現在您關注的指標上。瀏覽或搜尋未關注的指標時，不會看到通知。</p></td></tr><tr><td>Tableau Mobile</td><td>如果您的裝置上執行 Tableau Mobile，則會收到一條行動通知以發出通知。如果完全退出 Tableau Mobile 應用程式，則不會收到通知。要關閉行動裝置上的通知，請調整裝置的 Tableau Mobile 通知設定。</td></tr></tbody></table>

## 為指標關閉通知

您會收到所有追蹤指標的通知。可以為個別指標關閉通知。

1. 開啟要關閉通知的指標。
2. 選取動作 (⋯) 功能表，然後選取關閉通知。

可以透過選取動作功能表，然後選取開啟通知來再次開啟通知。

## 控制 Tableau Pulse 是否檢查閾值和趨勢變化

Tableau Pulse 中沒有單獨設定通知。如果某個指標定義不利的閾值範圍，則當指標跨入不利範圍時，Tableau Pulse 會發出通知。

「趨勢變化通知」見解設定控制 Tableau Pulse 是否針對新趨勢產生見解，以及是否將新的不利趨勢顯示為向追蹤者發出的通知。要了解如何關閉見解類型，請參閱 [設定見解](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights)。

如在指標定義上關閉此見解類型，則變更將應用於基於該定義的所有指標。該設定還會關閉指標的「見解探索」頁面上的趨勢見解。如果不關閉見解，就無法關閉通知。

關閉見解類型不會立即從受影響的指標中刪除通知。下次 Tableau Pulse 檢查通知並產生摘要時會刪除通知，可能需要 24 小時。