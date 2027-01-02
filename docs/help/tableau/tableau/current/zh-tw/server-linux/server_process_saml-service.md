---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 208879db78fb4a6d4ae4d99ac6a1c63bd91c4ce74d636a4ed3daf60f0164e0f8
title: Tableau Server SAML Service
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f576485b44b0143e8f3b705d4ad2aa741b580936a3d845947ebd9685db016545
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[跳至主要內容](#main-content)

# Tableau Server SAML Service

對於啟用網站專屬 SAML 的 Tableau Server 安裝，也是會有在使用 Application Server 所設定之每個節點上執行的 SAML Service 執行個體。伺服器上已啟用站台特定的 SAML 時，會自動設定此服務。

- 在版本 2023.1.x 及更高版本中，只有啟用站台 SAML 後，Tableau Server 上的 SAML 服務才會顯示。
- 在版本 2022.3.x 及更早版本中，除非啟用站台 SAML，否則 Tableau Server 上的 SAML 服務顯示為已停止。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在 [狀態] 頁面上無法查看 SAML Service 處理序的狀態。使用 TSM CLI 以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> SAML Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

如果此程序進入失敗狀態，則使用者要求在此節點上路由傳送至 Application Server 時，將無法登入 Tableau Server。如同其他程序，當包含 SAML Service 的節點失敗時，失敗的程序應會在數秒內自動重新啟動。