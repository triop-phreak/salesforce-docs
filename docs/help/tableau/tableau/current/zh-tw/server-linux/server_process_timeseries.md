---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 384086f84afdcdb8deb97c66fa7e3350bbeb1157b73605b31eba88b3c20f3919
title: 時間序列服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49858769870264244e7e12ff14937017f07904e9bdf909dc400bd0565e7ec1c1
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[跳至主要內容](#main-content)

# 時間序列服務

**版本：**在版本 2026.3.0 中新增。

時間序列服務支援 Tableau Server 上的 Tableau 見解。它透過 VizQL 資料服務 (Headless BI) 查詢資料來產生見解。在 Tableau Server 上，儀表板中的 Tableau Agent 見解功能會使用此服務。它與見解服務協同運作，後者必須在同一節點上執行。

若您擁有 Server+ 授權，則可以使用時間序列服務。還必須部署 VizQL 資料服務。

## 伺服器設定

時間序列服務會自動安裝在初始節點上。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Time Series Service 的狀態在狀態頁面上可見，並且可以使用 TSM CLI 進行存取，以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Time Series Service 產生的記錄檔位於 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code> 中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。記錄檔名為 timeseriesservice_&lt;nodeid&gt;.log，並在 100 MB 時輪替，保留 5 份備份</td></tr></tbody></table>

## 若時間序列服務失敗，會發生什麼？

若服務意外停止，Tableau Server 會自動重新啟動服務。若在 60 秒內失敗超過 3 次，則會停用，且不會再次自動重新啟動。仍在執行但已停止回應的流程不會自動重新啟動。服務關閉時，只有見解無法使用；Tableau Server 的其餘部分會繼續運作，不過 `tsm status` 會將時間序列服務顯示為未在執行。服務失敗時正在進行的請求會傳回錯誤，且不會重試。

## 拓撲和設定

時間序列服務具有以下拓撲要求：

- 必須位於同一節點：執行見解服務的每個節點也必須執行見解服務 (insightsservice) 和 VizQL 資料服務 (vizqldataservice)。VizQL 資料服務進而需要該節點上執行 VizData 服務 (vizdataservice)。TSM 會在您變更拓撲時強制執行此要求，並自動新增缺少的所需服務。

- 建議的共置：除上述所需服務外，無其他服務。
- 不應與下列服務共用節點：無限制。
- 執行個體數量：1 個執行個體預設會在初始節點上執行（升級時，會新增至執行 VizQL 資料服務的第一個節點）。此服務為可選，且支援多個執行個體；每個節點 8 個流程執行個體的標準限制適用。

## 高可用性

預設的時間序列服務為單一執行個體，在初始節點上執行。若要讓時間序列服務具有高可用性，請在至少兩個節點上各設定 1 個執行個體。這些節點中的每個節點還必須執行見解服務、VizQL 資料服務和 VizData 服務。

我們建議在額外節點上新增執行個體，而不是在一個節點上執行多個執行個體。

若多個時間序列服務流程正在執行，單一流程發生故障不會影響其他執行個體，且新請求可路由到其餘健康情況良好的執行個體。失敗的執行個體上正在進行的請求會傳回錯誤，且不會重試。

## 效能和擴充建議

時間序列服務相當輕量，且沒有管理員調整設定。 限制因素為 VizQL Server CPU，而不是時間序列服務。若見解速度緩慢，請在新增時間序列服務執行個體之前，監視並擴充 VizQL Server 和 VizQL 資料服務容量。