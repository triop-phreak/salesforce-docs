---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: beadf52855b28e79be0558adfc1ea6781e6583c2c1b59211308f70f09339a670
title: Tableau Server WAII 服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 425010cb0d6f5f2acd817f66b062d7e4310e128d8ada4821518caad69f7be671
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[跳至主要內容](#main-content)

# Tableau Server WAII 服務

WAII 服務從 Tableau Server 2026.3.0 開始安裝，並支援適用於業務使用者的對話式分析功能。

若您擁有 Server+ 授權，則可使用 WAII 服務。

**重要提示：**此服務需要 PostgreSQL（存放庫）的特定設定，若缺少此設定，則無法安裝或啟用。有關更多資訊，請參閱[關於 Tableau Server 和 PostgreSQL 中的 pgvector 擴充功能](https://help.tableau.com/current/server-linux/zh-tw/server_repository_pgvector.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Tableau Server WAII Service 處理序的狀態可在「狀態頁面」上查看，也可使用 <code>tsm status -v</code> 命令從 TSM 命令列查看。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code> 中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## WAII 服務失敗的影響

若 WAII 服務停止運作，儀表板中的 Tableau Agent 會顯示錯誤並且不可用。

## 拓撲和設定

依預設，WAII 服務會與 [Hyper HBI 服務](https://help.tableau.com/current/server-linux/zh-tw/server_process_hyper-hbi.htm) 服務一起安裝在初始節點上。我們建議您將這些服務移動至其他節點（未託管 Tableau 管理服務的節點），並將兩者共置在同一節點上。

您僅限於使用 WAII 服務的單一執行個體。有關設定 Tableau Server 節點拓撲的更多資訊，請參閱[設定節點](https://help.tableau.com/current/server-linux/zh-tw/config_nodes.htm)。

## 效能和擴充建議

WAII 服務可能會耗用大量 CPU 和 RAM。建議您將 WAII 和 HyperHBI 服務隔離到單獨的節點或新增伺服器資源，以監視 Tableau Server 並根據需要調整部署。對於大型叢集，建議使用具有 64GB RAM 的節點。