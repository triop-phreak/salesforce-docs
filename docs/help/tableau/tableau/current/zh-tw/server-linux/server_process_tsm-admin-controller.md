---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4e9b510933dcfea11811d327401b54a213465e1f146920cca33bb978e428ec9
title: Tableau Server 管理控制器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3228456bd8dcf5fb556fd5f8af685dec162ec07746f523cc5d264cdbd79b23b2
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[跳至主要內容](#main-content)

# Tableau Server 管理控制器

管理控制器程序主控 TSM REST API，可設定及管理您的 Tableau Server 部署。在整個叢集中，只能有單一管理控制器執行個體。

在安裝期間，系統會針對叢集的每個初始節點自動設定此程序，無須您明確設定。

管理控制器也稱為 _TSM 控制器_ 以及_TSM 管理控制器_。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 Administration Controller 處理序的狀態（顯示為 <span class="uicontrol">TSM 控制器</span>）。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Administration Controller 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tabadmincontroller</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## 管理控制器程序失敗時會發生什麼事？

若管理控制器出現故障，Tableau Server 叢集會繼續執行；但是，tsm 命令和 TSM Web UI 將不可用。在管理控制器備份並執行之前，將無法對設定或拓撲進行任何變更或更新。如同其他 TSM 服務一樣，若系統停止或失敗，就會自動重新啟動管理控制站。

如果管理控制器未在節點上啟動，您可以執行下列命令以手動啟動服務：

`sudo su -l tableau`

`systemctl --user start tabadmincontroller_0`

## 移動管理控制器

如果初始節點發生故障，則需要移動管理控制器和授權服務移動到其他節點，以便 Tableau Server 可以繼續運行。有關如何執行此操作的詳情，請參閱[從初始節點故障中復原](https://help.tableau.com/current/server-linux/zh-tw/distrib_ha_init_node_fail.htm)。

## 重新啟動管理控制器

（以 _tableau_ 系統帳戶身分）重新開機 TSM 管理控制器：

`sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`

**附註：**tabadmincontroller 可能需要幾分鐘才會重新開機。如果嘗試在下一步中控制器重新啟動之前應用待定變更，則 TSM 將無法連線到控制器。您可以使用 `tsm status -v` 命令驗證控制器是否正在執行。Tableau Server 管理控制器應列為「正在執行」。