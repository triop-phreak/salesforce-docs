---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c353aedd23a3e01eb82e518147146f6a7dba7cc067714e5c34b49727e2f88be8
title: Tableau Server 存放庫
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8eb666107171476c26670bf1bfa718832303a131d346ef79b0ea02669a642f0e
description: Understand the Tableau Server Repository PostgreSQL database.
---
[跳至主要內容](#main-content)

# Tableau Server 存放庫

Tableau Server 存放庫是用於存儲伺服器資料的資料庫。此資料包括有關 Tableau Server 使用者、群組和群組指派、權限、專案、資料來源、工作簿和擷取中繼資料的資訊以及重新整理資訊。

存放庫也被稱為 _PostgreSQL_ 存放庫或資料庫。

**重要資訊：**請勿直接修改存放庫。這樣做會毀壞 Tableau Server。消費者對存放庫進行的任何修改都會導致 Tableau 不再支援您的安裝。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">存放庫</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看存放庫的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">存放庫產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code> 中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## 慣用的主動存放庫

設定 Tableau Server 時，您可以選取將節點指定為慣用的主動存放庫。為存放庫容錯移轉設定 Tableau Server 時，慣用的主動存放庫節點是用於主動存放庫的節點。這是可選步驟，如果您不指定慣用的主動存放庫節點，Tableau Server 將在啟動時選取主動存放庫節點。

若要設定慣用的主動存放庫，請使用 `tsm configuration set` 命令來設定 `pgsql.preferred_host` 選項：

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**附註：**`host_name` 區分大小寫，而且必須符合 `tsm status -v` 輸出中顯示的節點名稱。

如果希望 Tableau Server 在啟動時選取特定節點，請設定慣用的主動存放庫節點。如果您有要用於主動存放庫的特定伺服器（例如，具有更多磁碟空間或記憶體的電腦），或者您在使用自訂管理檢視，則可能需要這樣做。自訂管理檢視具有嵌入式連線資訊，該資訊引用您為其建立了檢視的存放庫。有關連線到 Tableau Server 存放庫的詳細資訊，請參閱[使用 Tableau Server 存放庫收集資料](https://help.tableau.com/current/server-linux/zh-tw/perf_collect_server_repo.htm)。

## failoverrepository 命令

如果發生容錯移轉，並且您的被動存放庫成為主動存放庫，它將一直是主動存放庫，直至 Tableau Server 重新開機或者您使用 `tsm topology failover-repository` 命令切換回來為止。指定要作為主動存放庫的存放庫，或者指定應再次成為主動存放庫的首選主動存放庫（如果已設定）。有關詳情，請參閱[tsm topology failover-repository](https://help.tableau.com/current/server-linux/zh-tw/cli_topology_tsm.htm#TSMFailoverRepository)。

## 此區段的其他文章