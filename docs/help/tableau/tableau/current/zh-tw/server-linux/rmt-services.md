---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7868a8c578108ecd25f1a978a17ff1ea7fd70ab624c552a1b70fbd36723b9049
title: Resource Monitoring Tool (RMT) 服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-services.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9343009df738d273723281164822c9c43ba54f403442b622ae2e72e2a6ae2d4
description: Understand the RMT Server and Agent services of the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Resource Monitoring Tool (RMT) 服務

Resource Monitoring Tool 有兩個主要元件：Resource Monitoring Tool 控制項目（RMT 伺服器）和 RMT 代理程式。

- RMT 控制項目可在此處整理來自 Tableau Server 的資料，並透過 Web 介面提供這些資料。也可以在此處設定 RMT，並監視和分析 Tableau Server 的健全狀況和效能。
- 代理程式會在 Tableau Server 叢集中的每個節點上執行，藉此監視效能和活動。

本主題描述使用 RMT 安裝的服務。下表列出了 RMT 伺服器電腦上安裝的服務以及 RMT 代理程式電腦上安裝的服務。

<table class="simple-table"><colgroup><col style="width: 14.5%;"><col style="width: 15%;"><col style="width: 25%;"><col style="width: 35.5%;"></colgroup><tbody><tr><td colspan="4"><strong>RMT 伺服器服務 </strong></td></tr><tr><td><strong>名稱</strong></td><td><strong>用途</strong></td><td><strong>記錄檔位置</strong><p>Windows：<code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p><p>Linux：<code>/var/opt/tableau/tabrmt/master/logs</code></p><p><strong>附註：</strong> 有關記錄檔的其他資訊，請參閱：<a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool 記錄檔</a>。</p></td><td><strong>說明</strong></td></tr><tr><td>主機</td><td>在安裝過程中使用，也可確保其他處理序正在執行。</td><td>Windows：<code>
host\YYYYMMDD.log	</code><p>Linux：<code>host/YYYMMDD.log</code></p></td><td>職責：<ul><li><p>處理序監控程式：確保其他處理序正在執行。</p></li><li><p>設定檔監控程式：偵測並回應設定檔中的變更。</p></li></ul></td></tr><tr><td>背景程式</td><td>處理從代理程式傳送的資訊並維護 RMT 收集的 postgres 資料。也提供管理員命令列公用程式。根據處理的資訊產生事件和通知。</td><td>Windows：<code>background\YYYYMMDD-pts.log
</code><p>Linux：<code>background/YYYYMMDD-pts.log</code></p></td><td>職責：<ul><li><p>rmtadmin：向管理員公開命令列功能的命令列公用程式。</p></li><li><p>代理程式資料處理：處理來自各種代理程式的資料收集和處理</p></li><li><p>TS 狀態輪詢：定期輪詢 Tableau Server (TS) 狀態，確保系統上線且健全。</p></li><li><p>事件分析：分析事件，例如錯誤、故障、達到不同度量的閾值。</p></li><li><p>資料清理：負責清理舊資料。</p></li><li><p>特定圖表資訊集合：隨需收集資料以進行監視。</p></li><li><p>通知：管理傳送通知和事件通知。</p></li><li><p>資料封存（停用）：包含封存舊資料以釋放資源或實現合規性。目前該功能已停用。</p></li></ul></td></tr><tr><td>導向程式</td><td>一種協調處理序，其主要職責之一是查詢 Tableau Server 的授權狀態，並設定系統範圍的狀態。</td><td>Windows：<code>director\YYYYMMDD-pts.log</code><p>Linux：<code>director/YYYYMMDD-pts.log</code></p></td><td>職責：<ul><li><p>叢集狀態：監視伺服器叢集的健全狀況和狀態並設定系統範圍的狀態。</p></li><li><p>授權：查詢 Tableau Server 以了解授權狀態。</p></li><li><p>圖表抓取：擷取資料以進行監視和回報。可能有權存取伺服器資料庫。</p></li><li><p>資料庫升級：處理資料庫結構描述或版本的更新</p></li><li><p>每日彙總處理：執行日常處理任務，例彙總資料以進行回報或分析。</p></li></ul></td></tr><tr><td>Web</td><td>執行 Web 伺服器。提供使用者介面。註冊代理程式以收集資訊</td><td>Windows：<code>web\YYYYMMDD-pts.log</code><p>Linux：<code>web/YYYYMMDD-pts.log</code></p></td><td>職責：<ul><li><p>代理程式註冊：管理監視或收集 Tableau 伺服器上資料的代理程式的註冊。</p></li><li><p>設定使用者介面：提供用於設定各種系統設定和參數的使用者介面。</p></li><li><p>效能/活動/內容 UI：為使用者提供查看系統中的效能指標、活動記錄和內容相關資料的 UI。</p></li></ul></td></tr><tr><td>PostgreSQL</td><td>本機資料存放庫</td><td>Windows：<code>pgsql\*.log and *.csv</code><p>Linux：<code>pgsql/*.log and *.csv</code></p></td><td>&nbsp;</td></tr><tr><td>RabbitMQ</td><td>訊息代理</td><td>Windows：<code>\master\logs\rabbitmq\*.log</code><p>Linux：<code>master/logs/*.log</code></p></td><td>&nbsp;</td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 14.5%;"><col style="width: 15%;"><col style="width: 25%;"><col style="width: 35.5%;"></colgroup><tbody><tr><td colspan="4"><strong>RMT 代理程式服務 </strong></td></tr><tr><td><strong>名稱</strong></td><td><strong>用途</strong></td><td><strong>記錄檔位置</strong><p>Windows：<code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p><p>Linux：<code>/var/opt/tableau/tabrmt/master/logs</code></p><p><strong>附註：</strong> 有關記錄檔的其他資訊，請參閱：<a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool 記錄檔</a>。</p></td><td><strong>說明</strong></td></tr><tr><td>主機</td><td>在安裝過程中使用，也可確保其他處理序正在執行。</td><td>Windows：<code>
host\YYYYMMDD.log	</code><p>Linux：<code>host/YYYYMMDD.log</code></p></td><td>職責：<ul><li><p>處理序監控程式：確保其他處理序正在執行。</p></li></ul><ul><li><p>設定檔監控程式：偵測並回應設定檔中的變更。</p></li></ul></td></tr><tr><td>背景程式</td><td>處理從代理程式傳送的資訊並維護 RMT 收集的 postgres 資料。也提供管理員命令列公用程式。根據處理的資訊產生事件和通知。</td><td>Windows：<code>background\YYYYMMDD-pts.log
</code><p>Linux：<code>background/YYYMMDD-pts.log</code></p></td><td>職責：<ul><li><p>rmtadmin：向管理員公開命令列功能的命令列公用程式。</p></li><li><p>記錄監控程式：處理 Tableau Server 從記錄傳送的資訊。</p></li></ul></td></tr><tr><td>Web</td><td>執行 Web 伺服器。<p>執行代理程式註冊到控制項目以進行資料發佈。</p></td><td>Windows：<code>web\YYYYMMDD-pts.log</code><p>Linux：<code>web/YYYMMDD-pts.log</code></p></td><td><p>&nbsp;</p></td></tr></tbody></table>