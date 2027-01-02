---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49c81ed7a3306d3c9f104e3d2bd9ad99f492f72a36fd7327315325a9cbb69d5c
title: Tableau Server 資源限制管理器
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 633840d51c79222597a366f031c22a9a365ba32e608e2d09e49bee7da64c358c
description: Understand the Tableau Server Resource Limits Manager process.
---
[跳至主要內容](#main-content)

# Tableau Server 資源限制管理器

此流程已在 Tableau Server 2022.1 中引入。

Tableau Server 資源限制管理器會追蹤與設定的資源限制相關的背景程式資源使用情況，以確保正確套用資源限制。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Resource Limits Manager 的狀態僅在 TSM CLI 中可見。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p> Content Exploration Service 產生的記錄檔位於 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code> 中。</p><ul><li>設定記錄檔包含在背景程式記錄檔中</li><li>資源消耗記錄檔包含在 vizportal 記錄檔中。</li></ul><p>如需詳細資訊，請參閱<a href="https://help.tableau.com/v0.0/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</p></td></tr></tbody></table>

資源限制管理器預設自動安裝在 Tableau Server 的初始節點上。我們不建議在 Tableau Server 的其他節點上新增更多流程或對此進行設定。

最大記憶體使用量會設定為 512 MB。

**資源限制管理器失敗時會發生什麼？**

將不再套用資源限制，但作業將繼續使用可用的背景程式資源執行。該行為會類似於沒有設定資源限制的情況。

可以使用 tsm 命令 - tsm status -v 查看狀態