---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b28b464b8ea7765eedae91d17b197630c453e03e2bc9cc343fdab5579d656b46
title: Tableau Prep Conductor
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0314e3f8b4079f01c0868b6cfa77f13c9bb31ae3251f953b148aaed3cf1bca3
description: Understand the Tableau Prep Conductor process that runs flows.
---
[跳至主要內容](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor 為 Data Catalog 擷取並處理流程和程序。其利用 Tableau Server 的排程和追蹤功能，讓您可以自動化執行流程以更新流程輸出。從 2020.4 開始，排程在 Tableau Server 上執行的流程時，僅需要 資料管理。如需詳細資訊，請參閱 [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-tw/prep_publishserver_overview.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看Tableau Prep Conductor處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Prep Conductor 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code> 中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a></td></tr></tbody></table>

Tableau Prep Conductor 使用下列元件執行流程：

- **背景程式：**Tableau Prep Conductor 使用背景程式處理序執行流程。背景程式是單一執行緒，因此節點上的每個背景程式處理序執行個體都可以一次執行一個流程。新增更多背景程式到節點可以在節點上增加可平行執行的流程。背景程式處理序最多可以是該節點物理內核一半的數量。
- **連接器：**Prep Conductor 使用支援的 Tableau 資料連接器連線至資料。有關支援的連接器清單，請參閱[支援的連接器](https://www.tableau.com/zh-tw/products/techspecs)。
- **資料引擎：**任何對無法發佈至基礎資料來源的流程中的資料或轉換步驟的變更都使用資料引擎處理序進行處理。例如，SQL Server 原本不支援規則運算式。連線至 SQL Server 時，Tableau Prep 可讓您撰寫規則運算式計算。Tableau Prep Conductor 使用資料引擎暫時載入資料，然後執行規則運算式。

## 效能和擴展建議

- **將流程隔離到單獨的節點：**在單獨的節點上執行 Tableau Prep Conductor 會將流程工作流程與其他 Tableau 工作負載隔離。強烈建議您執行此操作，因為 Prep 流程會耗用大量 CPU 和 RAM。
- **管理流程排程：**您可以通過建立流程排程來控制流程執行。這些排程可讓您確定流程的執行時間、執行的頻率、排程的優先順序以及是否依序執行該項排程中的項目或平行執行。
- **新增資源：**擴展 Tableau Prep Conductor 環境時，建議每個節點最多擴展到 8 個物理內核，每個內核執行 4 個背景程式。如需更多資源，建議您在伺服器環境中新增更多節點。

您可以使用管理檢視監視使用者活動和流程效能。有關詳情，請參閱[監視流程健康情況和效能](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_monitor_flow.htm)。

## 拓撲和設定

預設情況下，Tableau Prep Conductor 會在背景程式啟用的節點上自動啟用。如果節點角色設為排除流程，則未在該節點上安裝 Tableau Prep Conductor。如需詳細資訊，請參閱[透過節點角色進行工作負載管理](https://help.tableau.com/current/server-linux/zh-tw/server_node_roles.htm)。

建議您在執行流程的專用節點上啟用 Tableau Prep Conductor。有關詳情，請參閱以下主題：

- 對於新的 Tableau Server 安裝，請參閱[步驟 1（新安裝）：安裝 Tableau Server 與 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_new_install.htm)。
- 要在 Tableau Server 的現有安裝上啟用 Tableau Prep Conductor，請參閱[步驟 1（現有安裝）：啟用 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_add_to_existing_install.htm)。