---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41ebb72da844f342b250bc54742a82592a2a6fc2d2cdfd2642d3e9caae7117aa
title: Tableau Server 服務管理員
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aacf702439ff0d03909a964596df3af93c27ac96699d3d9ddbbb67f89c0fa87
description: Understand the Tableau Server Service Manager process.
---
[跳至主要內容](#main-content)

# Tableau Server 服務管理員

服務管理員可管理 Tableau Server 商務程序的生命週期：

- 閘道
- 存放庫與叢集控制器
- 檔案存放區
- 應用程式服務
- SAML 服務
- 背景程式
- 資料伺服器
- VizQL Server
- 資料引擎
- Cache Server
- 搜尋和瀏覽

在安裝期間，系統會針對叢集的每個節點自動設定此程序。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在 [狀態] 頁面上無法查看 Service Manager 處理序的狀態。使用 TSM CLI 以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/v0.0/server/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Service Manager 處理序產生的記錄位於 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/v0.0/server/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

服務管理員程序失敗時會發生什麼事？該節點上的所有商務服務也會失敗。根據節點 Tableau Server 上執行的服務，可能會以降級狀態運作。

如果電腦本身很健康，服務管理員就會自動重新啟動。如果服務管理員未在節點上啟動，您可以執行下列命令以手動啟動服務：

`sc start tabsvc_0`