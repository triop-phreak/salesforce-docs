---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c060474599b81f710108e86dd9798e22bd8421959e118e6bab1f657e5631fb0
title: Tableau Server 指標服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e889e653c6bafd7e4fd780f6a4c6c0cb9643c22f7b5d4739842bf4fdeeea691c
description: Understand the retired Tableau Server Metrics Service.
---
[跳至主要內容](#main-content)

# Tableau Server 指標服務

**淘汰舊版指標功能**

Tableau 的舊版指標功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。2023 年 10 月，Tableau 已淘汰在 Tableau Cloud 和 Tableau Server 版本 2023.3 中內嵌舊版指標的功能。借助 Tableau Pulse，我們開發了一種改進的體驗來追蹤指標和對資料提出問題。有關詳細資訊，請參閱[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)以瞭解新的體驗，以及[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm)以瞭解此淘汰的功能。

指標服務負責在 Tableau Server 中讀取和寫入指標資料。您需要該服務才能使指標正常運作。若要使指標服務具有高度可用性，請在叢集的多個節點上設定一個或多個服務的執行個體。我們建議您在執行應用程式伺服器 (VizPortal) 的每個節點上設定至少一個執行個體。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Metrics Service 的狀態可以在 TSM「狀態頁面」與使用 <code>tsm status -v</code> 命令的命令列中檢視。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Metrics Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code> 中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## 指標服務失敗時的影響

指標要在 Tableau Server 上正常運作，就需要指標服務。為了減少問題，安裝伺服器時請安裝多個服務執行個體。如果您有 Tableau Server 的單一節點執行個體，請在節點上至少設定兩個服務執行個體。如果指標服務停止運作，則正在處理中的任何指標請求都將失敗。後續的請求會導向到運作正常的服務執行個體。

## 多節點叢集中的指標服務

指標要在 Tableau Server 上正常運作，就需要指標服務。為了減少問題，安裝伺服器時請安裝多個服務執行個體。進行多節點安裝時，我們建議您在執行應用程式伺服器 (VizPortal) 的每個節點上設定至少一個指標服務執行個體。這樣的設定可提供備援並帶來最大效能。

## 指標服務的記錄檔

指標服務會建立兩組記錄檔：

- `control-metrics*.log`。這些紀錄包含服務啟動和啟用的相關資訊。
- `metrics_*.log`。任何錯誤或問題都記錄在此處。

有關詳情，請參閱[記錄檔快照（將記錄封存）](https://help.tableau.com/current/server-linux/zh-tw/logs_archive.htm)。