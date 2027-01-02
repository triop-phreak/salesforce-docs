---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0c928dfba5d4efe6515e3925da8b68dee372d8484576a82531b909c5bb046a2
title: Tableau Server VizData 服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c38ef264f0560441c68356d519b91405ee2f15f6880a923a669233099cd6ba9
description: Understand the Tableau Server VizData Service for published data sources.
---
[跳至主要內容](#main-content)

# Tableau Server VizData 服務

VizData 服務 (vizdataservice) 是處理與 Tableau Server 上已發佈資料來源的連線的新服務。工作簿對 Tableau Server 上已發佈資料來源的查詢由 VizData 服務處理。Prep 流程和資料目錄查詢由資料伺服器處理。

為了確保 VizData 服務的高可用性，請在 Tableau Server 叢集的多個節點上設定一個或多個 VizData 服務程序。

**附註：** 自 2024.2.3 起，安裝 Tableau Server 至少需要一個 VizData 服務執行個體。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 VizData Service 處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> VizData Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

VizData 服務失敗時會發生什麼事？對此執行個體處理的已發佈資料來源的請求將會失敗（無法呈現工作簿檢視），但後續請求將路由至其他正在執行的 VizData 服務執行個體。假設包含失敗 VizData 服務的節點仍在執行，則 Tableau Server 應自動重新啟動故障的程序。

`control_vizdataservice_node*.log` 包含服務啟動和啟用的相關資訊。

`vizdataservice_node*.log` 包含遇到的錯誤或問題。

當用戶端查詢並連線到 Tableau Server 上已發佈的資料來源時，VizData 服務將取代從資料伺服器到 VizData 服務的部分用戶端流量。如果 VizData 服務程序失敗，則透過 VizData 服務執行的查詢將會失敗。工作簿將失去查詢或連線到已發佈資料來源的能力。

### 推薦設定

我們建議在與資料伺服器具有相同執行個體的節點上設定 VizData 服務的執行個體，並在節點上啟用這兩種服務，以便為各種用戶端提供和管理在 Tableau Server 上發佈資料來源的連線。

我們建議在部署資料伺服器的每個節點上設定一個 VizData 服務執行個體。這些服務將共同提供並管理與 Tableau Server 上已發佈資料來源的連線。將 VizData 服務的其他執行個體新增至其他節點可提供過程的重複，並降低 VizData 服務節點工作簿停機的可能性。

最終，VizData 服務將在與 Tableau Server 上已發佈資料來源的連線方面取代資料伺服器。同時，它仍將與資料伺服器服務共存，以實現回溯相容性。