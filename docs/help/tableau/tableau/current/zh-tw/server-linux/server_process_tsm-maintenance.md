---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce337e164abb102c1a0e13ddc5f06166f6cfe182335cf899122827c1cef947f4
title: Tableau Server TSM Maintenance Services
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd1fbd1ba4044fa6ef5dee42faff0c4a91583a590d66cac6ead89e957c686f6f
description: Understand the Tableau Server TSM Maintenance Services.
---
[跳至主要內容](#main-content)

# Tableau Server TSM Maintenance Services

在叢集中的每個節點上都已安裝三項 TSM Maintenance Services，分別是：Database Maintenance、Backup/Restore 及 Site Import/Export。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance、Backup/Restore 與 Site Import/Export。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在 [狀態] 頁面上無法查看 TSM&nbsp;Maintenance Services 的狀態。使用 TSM CLI 以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">由  Service Manager 程序產生的記錄位於 <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>、<code>databasemaintenance</code>、<code>backuprestore</code> 和 <code>siteimportexport </code> 目錄中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

除非管理員需要初始化特定的維護工作，否則這些服務仍會停止。這些服務不需要額外的高可用性設定。這些服務僅供備份與還原之類的維護工作使用，應不會影響一般使用者的 Tableau Server 運作。