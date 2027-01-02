---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e158e947ea5049e79723426cfb78f168b82ad9829173405d85f2675474b0176f
title: Tableau Resource Monitoring Tool - 事件
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fbbdddadb62597f80573024b81989e49716574298bfd47d94e19e784ce49a3d
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Resource Monitoring Tool - 事件

針對不尋常且可能需要人工注意的事件報告事件。可以在全域層級為各種事件配置事件，也可以為每個環境自訂事件。

要查看針對某個環境報告的當前事件，請在選取環境後，從「事件」功能表中選取「所有事件」以查看記錄和報告的所有事件的清單。

您也可能會通過電子郵件或 Slack 收到通知，具體取決於通知設定。要了解有關通知如何運作的更多資訊，請參閱[通知](https://help.tableau.com/current/server-linux/zh-tw/rmt-config-configGui.htm#notifications)。

通常可以將事件分為兩種類型：

1. 預設設定且無法變更的事件。我們將這些稱為**系統定義事件**。
2. 您可以設定的事件：我們將這些稱為**可配置事件**。

所有事件都有一個事件嚴重性層級。嚴重性層級是專門定義的。對於系統定義的事件，Resource Monitoring Tool 設定嚴重性層級，對於可配置的事件，可以根據適合環境的內容設定嚴重性層級。

以下是嚴重層級列表：

| 嚴重性層級 | 主要 | 描述 |
| --- | --- | --- |
| 資訊 | `information` | 希望獲知不會導致服務中斷的事件時。 |
| 警告 | `warning` | 可能導致服務中斷的事件。 |
| 嚴重 | `critical` | 導致重大服務中斷或服務完全關閉的事件。 |

## 系統定義事件

以下是預設設定且無法變更的系統事件清單。

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">事件</th><th style="text-align: left;">事件層級</th><th style="text-align: left;">描述</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">代理程式停機</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">當一個或多個代理程式停機，且 RMT 伺服器無法與代理程式通訊時，系統就會記錄並報告事件。</td></tr><tr class="odd"><td style="text-align: left;">未經授權的代理程式</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>如果 Tableau Server 未獲得使用 Tableau Resource Monitoring Tool 的適當授權，或者由於連線出現問題，便可能發生此情況。有關可能原因的詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-agents-unlicensed.htm" class="xref">代理程式事件</a></p></td></tr><tr class="even"><td style="text-align: left;">環境關閉</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">Tableau Server 離線時，系統會記錄並報告事件。</td></tr></tbody></table>

## 可配置事件

這些事件可以根據環境特徵和組織優先級進行配置。可以為以下事件配置嚴重性層級或閾值：這些連結提供了有關可以為每個事件配置的更多詳細資訊。

- [擷取失敗事件](https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-extract-failure.htm)
- [硬體事件](https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-hardware.htm)：包含 CPU 和記憶體使用量、記憶體可用性、磁碟空間和磁碟佇列長度。
- [Hyper 多工緩衝處理事件](https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-hyper-spooling.htm)
- [查詢緩慢事件](https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-slow-query.htm)
- [檢視緩慢事件](https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-slow-view.htm)

要在全域層級配置事件：

1. 從管理員功能表中，選取全域設定。
2. 在「事件」索引標籤中，配置事件的閾值和嚴重性層級。

全域設定會套用至現有環境或建立的任何新環境，除非環境使用自訂閾值。

## 此區段的其他文章