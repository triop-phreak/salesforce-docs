---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95bde1c628c813993d029fb42117450ed94e445b1f6b917a27c8b31950f97319
title: Tableau Server VizQL 資料服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2920f251315deea049e967ce28385e4f6d08eb6e968f3d4fe5591e1a784cbbed
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[跳至主要內容](#main-content)

# Tableau Server VizQL 資料服務

VizQL 資料服務 (VDS) 是一種 API，可讓您透過程式設計查詢而不是視覺化來存取 Tableau 中已發佈的資料來源。

要使 VizQL 資料服務具有高度可用性，請在叢集的多個節點上設定要執行的一個或多個快去伺服器程序。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在「狀態」頁面上查看 VizQL Data Service 程序的狀態，除非停用該服務。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">VizQL Data Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

VizQL 資料服務程序失敗時會發生什麼事？透過 VizQL 資料服務程序執行的查詢將會失敗，導致所有程式設計查詢都無法直接存取客戶應用程式中的已發佈資料來源、自動化工作流程等。

節點上預設執行一個 VizQL 資料服務程序。高可用性需要設定冗餘的 VizQL 資料服務和 VizData 服務執行個體。如果執行多個 VizQL 資料服務程序，單一程序的失敗會導致所有要求失敗，並在其失敗時造成查詢結果遺失。任何未來的要求將會路由傳送至 Tableau Server 叢集上的其他使用中的 VizQL Server 程序。