---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d982d9f18be4c22180e101430a9e2db4049f5e4dca73c3882812ce7f89ad1ee
title: Tableau Server Application Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 581be8023f376d4b44b6329797669f4eedbee919707089a3bd6eebf91ec81b96
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[跳至主要內容](#main-content)

# Tableau Server Application Server

Application Server (VizPortal) 會處理 Web 應用程式和 REST API 呼叫。Application Server 也支援瀏覽和搜尋。若要確保 Application Server 的高可用性，請在 Tableau Server 叢集的每個節點上設定執行個體。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 Application Server 處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Application Server 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

Application Server 處理序失敗時會發生什麼事？由該執行個體處理的要求會失敗，但是後續要求將路由傳送至其他執行 Application Server 的程序。假設包含失敗 Application Server 的節點仍在執行，則失敗的程序應該在數秒內自動重新啟動。

## 疑難排解應用程式伺服器問題

從版本 2024.2.0 開始，管理員可以啟用活動和資源追蹤 (ART) 資料來解決應用程式伺服器問題。捕獲的 ART 資料提供記憶體和 CPU 使用情況的詳細見解。如果伺服器遇到[伺服器資源管理器 (SRM)](https://help.tableau.com/current/server-linux/zh-tw/perf_guidelines.htm#SRM) 由於應用程式伺服器 (VizPortal) 的本機記憶體飽和而重新啟動問題，這可能很有用。

**重要資訊：** 啟用 ART 時，其他項目將寫入 vizportal java 和 cpp 記錄檔中。完成調查後，不應啟用 ART。請務必停用 ART 以避免額外的磁碟空間使用。

### 在 Tableau Server 上啟用 ART 資料

若要啟用 ART 資料：

1. 在初始節點（安裝了 TSM 的節點）上以管理員身分開啟命令提示字元。
2. 執行以下 tsm 命令：
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

預設情況下，應用程式伺服器記錄檔可在此處找到：

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### 停用 ART

完成調查後停用 ART 資料。要停用 ART，請在命令提示字元後執行以下命令：

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart