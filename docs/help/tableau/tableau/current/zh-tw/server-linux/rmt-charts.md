---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ae424b11d484567d0257eb412366c4f51bf956b94e19169fa9216c3d5ff3e9b
title: 使用 Tableau Resource Monitoring Tool 監視 Tableau Server 效能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d05bddcc2500654682f7b9345d6dec9ffdca0f1b2ed78de497dd15602e3443b3
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用 Tableau Resource Monitoring Tool 監視 Tableau Server 效能

Tableau Resource Monitoring Tool 可以輕鬆地偵測和解決 Tableau Server 環境中的健康情況和效能問題。Resource Monitoring Tool 的一個執行個體可以為管理員提供一個統一的介面來監視多個 Tableau Server。

Resource Monitoring Tool 由兩部分組成：

- 代理程式，用於收集 Tableau Server 上互動的資源使用情況和效能記錄。
- RMT 伺服器，在 Web 介面上以圖表的形式彙總並顯示此效能資料。

Resource Monitoring Tool 可能無法提供外部 Tableau Server 流程的資訊：

- 外部存放庫：流程狀態不受監視且未包含在圖表中
- 外部檔案存放區：流程狀態不受監視，不追蹤擷取檔案大小資訊。擷取失敗和完成所需的時間仍然可用。
- 外部閘道：流程狀態不受監視且未包含在圖表中。

## 預建圖表

RMT 伺服器的 Web 介面具有可用於識別效能瓶頸和問題的內置儀表板和圖表。這些內置圖表和指標可以在**效能**、**活動**和**內容**頁面上找到。還可以設定警示（稱為**事件**），以根據您設定的臨界值報告極端值或異常行為。

以下為 Resource Monitoring Tool 功能的完整清單，這些功能有助於您監視 Tableau Server：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>功能</th><th>元件</th><th>在 RMT 伺服器中的位置</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-incidents-index-incidents.htm">設定事件/警示</a></td><td><ul><li>Tableau Server 節點和流程層級的硬體資源。</li><li>檢視載入時間。</li><li>查詢次數。</li><li>Tableau Server 節點停機事件。</li></ul></td><td><p><b>管理</b> -&gt; <b>環境</b> -&gt; <b>編輯環境</b> -&gt; <b>事件</b>或<b>通知</b>索引標籤。</p><ul><li><p>使用<b>事件</b>索引標籤設定事件臨界值。</p></li><li>使用<b>通知</b>索引標籤設定希望接收通知的時間和方式。</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-performance-charts.htm">硬體資源</a></td><td><ul><li>CPU</li><li>記憶體</li><li>磁碟</li><li>網路</li></ul></td><td><p>如需高層級檢視，請前往<b>效能</b> -&gt; <b>選取環境</b> -&gt; <b>環境</b></p><p>如需更詳細的檢視，請前往<b>效能</b> -&gt; <b>選取環境</b> -&gt; <b>伺服器</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-performance-charts.htm">Tableau Server 使用情況</a></td><td><ul><li>並行使用者</li><li>跨伺服器的彙總檢視載入時間</li><li>背景工作<ul><li>失敗工作的持續時間、狀態和詳細錯誤。</li><li>失敗工作的記錄檔片段。</li></ul></li><li>查詢詳情<ul><li>長時間執行或成本高昂的查詢的持續時間、狀態和查詢文字。</li></ul></li><li>記錄檔資訊：<ul><li>單個檢視載入時間。</li><li>VizQL 工作階段資訊。</li><li>檢視載入期間事件的持續時間。</li><li>查詢文字、載入時間和傳回的列數</li><li>背景工作和執行時間。</li></ul></li></ul></td><td><p>大多數資訊位於效能儀表板的<b>環境</b>索引標籤上。</p><p><b>效能</b> -&gt; <b>選取環境</b> -&gt; <b>環境</b></p><p>要查看查詢詳細資訊，請前往<b>活動</b> -&gt; <b>資料查詢</b>，並選取查詢以取得更多詳細資訊。</p><p>要查看記錄檔資訊，請前往<b>活動</b> -&gt; 並從清單中進行選取以查看更多詳細資訊。</p></td></tr></tbody></table>

## 自訂圖表

還可以下載用於建立預建圖表的資料，並在 Tableau 中進一步探索。有關詳情，請參閱[使用 Tableau 資料來源檔案探索監視資料](https://help.tableau.com/current/server-linux/zh-tw/rmt-tds-files.htm)。

## 誰可以執行此動作

任何 Resource Monitoring Tool 使用者都可以檢視圖表。

## 此區段的其他文章