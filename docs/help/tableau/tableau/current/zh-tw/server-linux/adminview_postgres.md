---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82e1cfe22fc35ff5ab6fd114a9a37cfc4efcfe19128872972a9ac7587762aa7d
title: 建立自訂管理檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9e53f4cc8865f5d2551861168973ba4cb06e8758ad77554a9100f528ee1827a
description: Build custom administrative views by connecting Tableau Desktop to the Tableau Server repository.
---
[跳至主要內容](#main-content)

# 建立自訂管理檢視

除了伺服器 \[維護\] 頁面中可用的預製管理檢視外，您還可以使用 Tableau Desktop 查詢和生成自己的伺服器活動分析檢視。為此，您可以使用以下兩個內置使用者之一連線到 Tableau Server 存放庫中的檢視並進行查詢：tableau\] 或 readonly\] 使用者的存取權。

若要連線到 Tableau Server 存放庫，請參閱[使用 Tableau Server 存放庫收集資料](https://help.tableau.com/current/server-linux/zh-tw/perf_collect_server_repo.htm)。

- **tableau** 使用者 — tableau 使用者可存取特殊檢視以及存放庫資料庫中表格的子集。我們提供了這些檢視和表格，以便管理員能夠建立自訂管理檢視。Tableau 會盡力限制對這些表格和檢視的變更，以便使用這些表格和檢視組建的自訂檢視不會損壞。
- **readonly** 使用者 — readonly 使用者可存取大量存放庫表格，因此可提供有關伺服器使用情況的更多資料。管理員也可以使用這些表格建立自訂管理檢視，但其中許多表格都主要是為了支援 Tableau Server 的功能，可能會在未經警告的情況下變更或移除。這意味著，當資料庫結構發生變化時，依據這些表格建立的檢視可能會損壞。

有關自訂管理檢視的範例，請參閱 [Tableau 社區](https://help.tableau.com/current/server-linux/zh-tw/%3Chttps://community.tableau.com/s/global-search/%40uri#q=custom admin views&t=All&f:content-type-facet=[Community]>)。您也可以使用檢視內建管理檢視時產生的臨時工作簿。

您必須啟用對 Tableau Server 資料庫的存取，然後才能使用內置使用者之一進行連線。執行此操作後，您可以使用 Tableau Desktop 以 tableau 使用者或 readonly 使用者身份連線到資料庫並進行查詢。

`tsm configuration set` 選項 [auditing.enabled](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#auditing) 用於控制 Tableau Server 是否要將歷史使用者活動和其他資訊收集到存放庫中。該選項預設情況下處於啟用狀態。請注意，收集歷史事件會影響 Tableau Server 備份檔案 (.tsbak) 的大小。

- 所有 `hist_` 表均由 `tsm configuration set` 選項 [wgserver.audit\_history\_expiration\_days](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#wgserver) 控制，該選項控制在存放庫中保留事件歷史記錄多少天，預設值為 183 天。
- 當您使用 `--http-requests-table` 選項執行 [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#cleanup) 時，`_http_requests` 表會清除 7 天前的所有資料。有關詳情，請參閱[移除不需要的檔案](https://help.tableau.com/current/server-linux/zh-tw/maintenance_cleanup.htm)。
- `_background_tasks` 表會自動清除，並保留最近 30 天的資料。
- 名稱以 "\_" 首碼開頭的所有其他表包含當前資料。

有關 Tableau Server 存放庫中之表的詳情，請參閱[工作群組資料庫資料字典](https://tableau.github.io/tableau-data-dictionary/2023.1/data_dictionary.htm)。