---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45c2103a21931647e9eef20ded0b9fdefc176d80c2097d8aa585728f9419a8f3
title: Tableau Server Data Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 604e212556d71ab61623902d6a8b17c9221772e063d3fb2249a405190a94765b
description: Understand the Tableau Server Data Server process for published data sources.
---
[跳至主要內容](#main-content)

# Tableau Server Data Server

資料伺服器可管理與 Tableau Server 上已發佈資料來源的連線。若要使 Data Server 具有高度可用性，請在叢集的多個節點上設定要執行的一個或多個 Cache Server 程序。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 Data Server 處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Data Server 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

Data Server 處理序失敗時會發生什麼事？透過 Data Server 處理序執行的查詢將會失敗，導致檢視呈現畫面、擷取重新整理或通知一併失敗。後續的要求（包括重試失敗作業），只要有可用的 Data Server 可接受路由要求，就應會成功。

Tableau Server 與 Data Server 運作無關；不過，沒有執行中的 Data Server，伺服器上的工作簿就會失去查詢或連接至已發佈資料來源的能力。任何檢視只要沒有針對其資料來源使用 Data Server，就仍然能夠正常運作。