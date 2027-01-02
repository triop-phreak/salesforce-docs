---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 337479ec9e86cdb8c75d1f4ce8e4e84f7d0360da07fe3c89bd50018db8b595b6
title: Hyper HBI 服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 401093fd646cc95662e1dbaf8c8c7a61aca9fc92931c2c7bc9072c8d07a3eb53
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[跳至主要內容](#main-content)

# Hyper HBI 服務

Hyper HBI 服務支援 WAII 自然語言查詢。它會執行專用的 Hyper 流程，該流程可執行 Waii 服務產生的 AI 生成 SQL，並透過 Arrow Flight UDF 呼叫 HBI（VizQL 資料服務）。它獨立於提供擷取查詢的標準 Hyper 流程。

若您擁有 Server+ 授權，且 WAII 功能已啟用，即可使用 Hyper HBI 服務。在啟用 FIPS 模式時無法使用，因為 Waii 服務與 FIPS 不相容。

**重要提示：**此服務需要 PostgreSQL（存放庫）的特定設定，若缺少此設定，則無法安裝或啟用。有關更多資訊，請參閱[關於 Tableau Server 和 PostgreSQL 中的 pgvector 擴充功能](https://help.tableau.com/current/server-linux/zh-tw/server_repository_pgvector.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Hyper HBI Service 處理序的狀態可在「狀態頁面」上查看，也可使用 <code>tsm status -v</code> 命令從 TSM 命令列查看。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code> 中。記錄檔的首碼為 hyperhbi_0。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## Hyper HBI 服務失敗的影響

若 Hyper HBI 服務失敗，TSM 服務管理員會在 300 秒後自動重新啟動該服務。Hyper HBI 關閉時，無法執行 WAII 查詢。標準 Hyper 和擷取查詢不受影響，因為它們使用獨立的處理序。

## 拓撲和設定

- Hyper HBI 預設會安裝在初始節點上。
- Hyper HBI 在 Tableau Server 安裝中僅限於單一執行個體，目前無法設定為高可用性。
- 我們建議您在與 Hyper HBI 相同的節點上執行 WAII 服務和 VizQL 資料服務，以符合預設的單一節點拓撲。
- 沒有拓撲限制會阻止任何服務與 Hyper HBI 共用節點。
- Hyper HBI 與 WAII 服務一對一配對，TSM 最多允許一個執行個體。WAII 功能已啟用（預設）且伺服器具有 Server+ 授權時，TSM 需要一個執行個體。授權會自動將其新增至拓撲。新增 Hyper HBI 的執行個體時，需要套用設定變更，這會重新啟動伺服器並啟動 Hyper HBI 服務。取得授權後，可以將 Hyper HBI 移動至其他節點，但無法將其從伺服器安裝中完全移除。

## 高可用性

預設的 Hyper HBI 為單一執行個體，在初始節點上執行。Hyper HBI 僅限於單一執行個體，因此目前無法設定為高可用性。

在多節點叢集中，我們建議您將 Hyper HBI、WAII 服和 HBI 從初始節點移動至專用節點，以隔離 AI 負載。

由於只會執行一個 Hyper HBI 處理序，因此其失敗會停止執行 WAII 查詢，直到重新啟動為止。請求不會重新路由到其他執行個體。其他伺服器功能不受影響。

## 效能和擴充建議

Hyper HBI 可能會耗用大量 CPU 和 RAM。我們建議您將 Hyper HBI 隔離到單獨的節點或新增伺服器資源，以監視 Tableau Server 並根據需要調整部署。

由於您受限於使用 Hyper HBI 的單一執行個體，因此無法新增其他執行個體來進行跨節點擴充。