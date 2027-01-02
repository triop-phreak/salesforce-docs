---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15d73adde39aa04ca9a5493e29823d544c197b2c8b5554d9fc2d07da5148d2d1
title: Tableau Server 資料來源屬性服務
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4742ea9fdae9c312f215db8a3803d59fe40ca80a83903ab35f6730d193c5ea65
description: Understand the Tableau Server Data Source Properties service.
---
[跳至主要內容](#main-content)

# Tableau Server 資料來源屬性服務

2020.1.0 版推出的 Tableau Server 資料來源屬性服務為從應用程式伺服器 (VizPortal) 發佈到「資料問答」(Ask Data) 的已發佈資料來源提供中繼資料。

> [!WARNING]
> 
> **附註**：Tableau 的「資料問答」功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。

Tableau Server 的初始節點上已設定資料一個來源屬性服務的執行個體。您可以在多節點安裝的初始節點或其他節點上新增其他執行個體。要求您至在包含應用程式伺服器執行個體的任意節點中至少設定資料來源屬性服務的一個執行個體。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">資料來源屬性服務</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">資料來源屬性服務的狀態可以在「狀態頁面」與使用 <code>tsm status -v</code> 命令的命令列中檢視。有關詳情，請參閱<a href="https://help.tableau.com/v0.0/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">資料來源屬性服務產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>。有關詳情，請參閱<a href="https://help.tableau.com/v0.0/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## 資料來源屬性服務的記錄檔

資料來源屬性服務會建立兩組記錄檔：

- `control-tdsservice*.log`。這些紀錄包含服務啟動和啟用的相關資訊。
- `tdsservice_*.log`。任何錯誤或問題都記錄在此處。

有關詳情，請參閱[記錄檔快照（將記錄封存）](https://help.tableau.com/v0.0/server-linux/zh-tw/logs_archive.htm)。

## 多節點叢集的資料來源屬性服務

在多節點叢集中設定資料來屬性服務的方式取決於節點的設定方式。在任何 Tableau Server 安裝作業中，您都必須至少要有一個服務的執行個體。此外，要求您在使用應用程式伺服器 (VizPortal) 設定的任何節點中設定至少一個資料來源屬性服務的執行個體。