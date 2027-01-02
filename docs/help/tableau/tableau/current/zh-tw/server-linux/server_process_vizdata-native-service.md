---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a984076cd1db045179d34e5fbc740045e640696889dc1f6a58b40c9d5e088c3
title: Tableau Server VizData 原生服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e7e218a62c5fff1d62a1827ef416cf127d2393993bdb77b0448622925cf1b50
description: Understand the Tableau Server VizData Native Service.
---
[跳至主要內容](#main-content)

# Tableau Server VizData 原生服務

VizData 原生服務是與 VizData 服務通訊並管理 Tableau Server 上已發佈資料來源連線和工作階段的核心服務。此服務由 Tableau Server 內部管理，管理員無法設定。VizData 原生服務的執行個體會在任何具有 VizData 服務執行個體的節點上自動設定，並具有一對一對應。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 VizData Native Service 處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> VizData Native Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

如果 VizData 原生服務失敗，Tableau Server 將在幾秒鐘內自動重新啟動該過程。任何錯誤或問題都記錄在 `nativeapi_vizdatanativeservice_*.txt` 中。

`control_vizdatanativeservice_node*.log` 包含服務啟動和啟用的相關資訊。

VizData 原生服務的執行個體會在每個節點上自動擴展或縮小，以符合 VizData 服務的執行個體數量，並由 Tableau 進行內部管理。管理員無法設定與該服務相關的任何內容。

為了確保健康的發佈資料來源連線，VizData 服務和 VizData 原生服務都應以健康狀態運作以服務請求。預設情況下，更新或全新安裝後，這兩個服務都會新增到安裝資料伺服器的節點。