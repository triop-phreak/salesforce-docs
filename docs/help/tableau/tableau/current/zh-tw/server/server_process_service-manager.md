---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a57f1d73736ef5e57ba2b496a05652f3eeed30f33397f05e5563d6748cad6d90
title: Tableau Server 服務管理員
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37712f5d89f5c02b36e7a0379af1a3233c40bbb0c711ba23d11ef7f7dcda5931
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

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在 [狀態] 頁面上無法查看 Service Manager 處理序的狀態。使用 TSM CLI 以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Service Manager 處理序產生的記錄位於 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

服務管理員程序失敗時會發生什麼事？該節點上的所有商務服務也會失敗。根據節點 Tableau Server 上執行的服務，可能會以降級狀態運作。

如果電腦本身很健康，服務管理員就會自動重新啟動。如果服務管理員未在節點上啟動，您可以執行下列命令以手動啟動服務：

`sc start tabsvc_0`