---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42fe7f82682ad9d806a68a2657487dc1182dd8e03439c434ebff8fe7c2acfd4e
title: Tableau Server 管理代理程式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9667994d3c45824b137d07bdfee1d7e2ad55e0857ac4b776bbc646cf2b9ea7b
description: Understand the Tableau Server Administration Agent process.
---
[跳至主要內容](#main-content)

# Tableau Server 管理代理程式

管理代理程式會監視 Coordination Service 是否進行設定或拓撲變更，並為每個服務（設定）提供新設定，或部署新服務並刪除舊服務（拓撲）。「管理代理程式」也會檢查每一項服務的狀態並且回報至 Coordination Service。在安裝期間，系統會針對叢集的每個節點自動設定此程序，無須您明確設定。

管理代理程式也稱為 _TSM 管理代理程式_。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在 [狀態] 頁面上無法查看 Administration Agent 處理序的狀態。使用 TSM CLI 以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Administration Agent 處理序產生的記錄位於 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code> <code>tabadminagent</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

管理代理程式程序失敗時會發生什麼事？所有其他在相同節點上執行的 Tableau Server，都會在 TSM 狀態頁面上顯示為「無法使用」。Tableau Server將繼續正常運作，不過您將無法變更叢集的設定/拓撲。只要電腦本身正常運作，管理代理程式程序就會自動重新啟動。如果管理代理程式未在節點上啟動，您可以執行下列命令以手動啟動服務：

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`