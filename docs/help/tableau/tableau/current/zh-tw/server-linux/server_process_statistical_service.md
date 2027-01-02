---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e6c15ea9e6082f319f243d761c57172458d68a638c079456c0454bb4d74a066
title: Tableau 統計服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb6ff881d2c9521fbaf96c95e049ee20b886e8bd714fad7a782a3d8c38d11222
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[跳至主要內容](#main-content)

# Tableau 統計服務

Tableau 統計服務管理 Tableau Server 上「資料詮釋」和預測建模功能背後的統計引擎。Tableau Server 2022.1 到 2023.1.x 版本中提供此服務。

**附註：**版本 2023.3.0 已淘汰統計服務，並且不再於狀態頁面或 tsm status 命令的輸出中顯示。

## 伺服器設定

Tableau 統計服務會自動安裝在已安裝 VizQL 的任何節點上。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Tableau Statistical Service 的狀態在狀態頁面上可見，並且可以使用 TSM CLI 進行存取，以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## Tableau 統計服務失敗時的影響

若 Tableau 統計服務停止工作，「資料詮釋」將不可用，並且包含具有預測函數 MODEL\_PERCENTILE 和 MODEL\_QUANTILE 的計算的檢視將不會呈現。

## 效能

若 Tableau Server 上「資料詮釋」或預測建模功能的使用量增加，則在執行 VizQL 的節點上安裝額外的 Tableau 統計服務執行個體可能會有所幫助。有關設定 Tableau Server 節點拓撲的更多資訊，請參閱[設定節點](https://help.tableau.com/current/server-linux/zh-tw/config_nodes.htm)。

## 記錄檔

統計服務會建立兩組記錄檔：

- `control_statsservice*.log`：這些記錄檔將包含有關服務啟動和啟用的資訊。
- `stdout_statsservice_*.log`：這些記錄檔將包含有關狀態和錯誤的資訊。

有關詳情，請參閱 [Tableau Server 記錄檔和記錄檔位置](https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm)。