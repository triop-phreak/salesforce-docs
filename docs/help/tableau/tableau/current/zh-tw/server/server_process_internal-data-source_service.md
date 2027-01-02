---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8805917fa5da83882e3493f183ae2da394da8c5ca0e37e088b60516b5db87e4
title: Tableau Server 內部資料來源屬性服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da99d6c6d9336276c3596e4c2c027ca359f443e7d7985511ebe1458f16702cca
description: Understand the Tableau Server Internal Data Source Properties service.
---
[跳至主要內容](#main-content)

# Tableau Server 內部資料來源屬性服務

Tableau Server 內部資料來源屬性服務於 2020.1.0 版推出，可與資料來源屬性服務進行通訊。它的管理由 Tableau Server 在內部完成，管理員無法加以設定。

內部資料來源屬性服務的執行個體會在含有資料來源屬性服務執行個體的任何節點上自動完成設定。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">內部資料來源屬性服務</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">內部資料來源屬性服務的狀態可以在「狀態頁面」與使用 <code>tsm status -v</code> 命令的命令列中檢視。有關詳情，請參閱<a href="https://help.tableau.com/current/server/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">內部資料來源屬性服務產生的記錄位於 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tdsnativeservice</code>。有關詳情，請參閱<a href="https://help.tableau.com/current/server/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## 內部資料來源屬性服務的記錄檔

內部資料來源屬性服務會建立兩組記錄檔：

- `control-tdsnativeservice_*.log`。這些紀錄包含服務啟動和啟用的相關資訊。
- `nativeapi_tdsnativeservice_*.log`。任何錯誤或問題都記錄在此處。

有關詳情，請參閱[記錄檔快照（將記錄封存）](https://help.tableau.com/current/server/zh-tw/logs_archive.htm)。

## 多節點叢集的內部資料來源屬性服務

內部資料來源屬性服務的一個執行個體會新增到已設定資料來源屬性服務執行個體的任何節點。由於內部資料來源屬性服務由 Tableau 內部管理，管理員無法設定任何服務相關項目。