---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f795eff616cc4d94aada298765aed9e24a41aeeec0e01a9a551a1c6f8f16bcc6
title: 檢視緩慢
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 078900d1e06d3fd4a3c7e2472ca752d43227886423d87e843723c5f272bcd56d
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 檢視緩慢事件

當有任何檢視請求遲遲無法載入時，就會觸發_檢視緩慢_事件。

預設情況下，如有任何檢視請求至少需要 1 分鐘才能載入，檢視緩慢事件就會觸發警告。

## 設定檢視緩慢事件臨界值

若要設定檢視緩慢事件的閾值，請在**「管理」**功能表下選擇**「組態」**，再前往**「事件」**索引標籤。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>主要</th><th>是否為必要項目？</th><th>描述</th></tr></thead><tbody><tr><td><b>嚴重性</b></td><td>必要</td><td><p>請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-index-incidents.htm#incident-severity-levels">事件嚴重性層級</a>。</p></td></tr><tr><td><b>持續時間</b></td><td>必要</td><td>要將查詢視為緩慢的最小期間。值以秒為單位。</td></tr><tr><td><b>Tableau 使用者</b></td><td>必要</td><td><p>此閾值可以在提出檢視要求時套用至特定使用者或所有使用者。預設值為<b>「所有使用者</b>」。</p></td></tr><tr><td><b>內容</b></td><td>必要</td><td><p>內容包括工作簿和檢視。此臨界值可以套用於單個檢視或所有檢視。若已指定工作簿，則臨界值將套用於該工作簿中的所有檢視。要指定檢視，請使用共用 URL。有關更多資訊，請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/embed_structure.htm">檢視 URL 的結構</a>。<br>還可以透過指定例外來排除某些檢視或工作簿。</p><p>預設為<b>所有檢視╡</b></p></td></tr></tbody></table>

每個檢視請求僅建立一個事件。Resource Monitoring Tool 會評估所有事件觸發程序，若多個觸發程序符合特定的檢視請求，則觸發程序會按優先級和特定性的順序排列。最高等級的觸發程序用於建立事件。

例如，嚴重性為嚴重的觸發程序的排名高於警告的嚴重性。