---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15f403443fb125896736860e498cf25251ed8d9840d62a2d4ff66f87e7a3a738
title: 索引和搜尋伺服器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18bc2f88156625f3cd078126262ca94e94a8eca74dbbb75b57bf6f49d1787f2a
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[跳至主要內容](#main-content)

# 索引和搜尋伺服器

Tableau Server 索引和搜尋伺服器處理序基於 OpenSearch，可處理對 Tableau Server 站台上內容中繼資料的快速搜尋、篩選、擷取和顯示作業。從 Tableau Server 版本 2023.3 開始，索引和搜尋伺服器會完全取代搜尋和瀏覽處理序。

## 伺服器設定

索引和搜尋伺服器會自動安裝在初始節點上。

### 多節點設定

要設定索引和搜尋伺服器以實現高可用性，請在多個節點上設定該處理序。我們建議您設定奇數個索引和搜尋伺服器執行個體。在具有 3 個或更多節點的 Tableau Server 叢集上，應該在至少三個不同的節點上設定索引和搜尋伺服器。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">  Index and Search Server 的狀態在狀態頁面上可見，並且可以使用 TSM CLI 進行存取，以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Index and Search Server 產生的記錄檔位於 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

**索引和搜尋伺服器出現故障時會發生什麼？**

如果索引和搜尋伺服器發生故障，使用者仍可登入 Tableau Server；但是，不同的內容類型（例如工作簿、專案、資料來源與視圖）不會出現在首頁、搜尋列或 Explore 頁面中。如果從新增書籤的 url 存取，現有工作簿和視圖仍應可存取且功能齊全。然而，內容不會真的遺失。而是系統不會在搜尋結果中傳回內容；索引和搜尋伺服器重新啟動後，內容將再次顯示。出現故障的索引和搜尋伺服器會自動重新啟動；只要電腦本身健康情況良好，該服務就會重新啟動。

若發生故障時已設定多個索引和搜尋伺服器並在多個節點上執行，則對出現故障的索引和搜尋伺服器發出的請求也將失敗，但後續請求將路由到正在工作的索引和搜尋伺服器執行個體。每個索引和搜尋伺服器執行個體都會對叢集中的所有節點進行索引，因此只要有一個索引和搜尋伺服器執行個體正在執行，系統仍然會在所有節點上傳回結果。

## 效能調整

可以使用具有 `indexandsearchserver.vmopts` 選項的 `tsm set configuration` 命令設定索引和搜尋伺服器堆積大小。有關詳細資訊，請參閱 [indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#indexandsearchserver)

## 重新索引

在還原過程中，還原流程將對 Tableau Server 管理的內容和外部資產啟動完全重新索引。重新索引流程會消耗 CPU 資源，在備份和還原過程中可能會很明顯。