---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cb7b439aa7e531a1942075eec9a8d0c55265af5e4bc48a3f9c1db94a6f05e33
title: 資料品質警告歷程記錄
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35dbe421834f5bbb31fce6cc20dc1d090fd5e1770b9de8993b6b8b0650b20086
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 資料品質警告歷程記錄

在環境中啟用 Tableau Catalog 後，網站管理員可以使用預先建立的管理檢視「資料品質警告歷程記錄」查看網站上資料品質警告的使用情況。

有關 Tableau Catalog（資料管理 的一部分）的詳情，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 說明中的「關於 Tableau Catalog」。

在「網站狀態」頁面上，選取「資料品質警告歷程記錄」儀表板：

![資料品質警告歷程記錄管理檢視](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_dqw_admin_view0.png)

儀表板會顯示一段時間內有多少個資料品質警告處於使用中狀態。它還會顯示在同一時間段內已變更（建立、更新和刪除）多少個警告。

## 查看警告的詳細資訊

資料品質警告的詳細資訊位於折線圖下方，包括：

- **日期和時間** - 建立或最後變更警告的時間。
- **內容類型** - 設定警告的資產類型，例如資料庫、表或資料來源。
- **內容名稱** - 設定警告的資產名稱。
- **變更者** - 建立或最後變更警告人員的名稱。
- **狀態**\- 警告處於使用中狀態還是非使用中狀態。
- **類型**\- 警告類型可以是陳舊資料、警告、已棄用、敏感資料或維護中。
- **可見性**\- 可以將警告設定為具有正常可見性（預設）或高可見性。
- **訊息**\- 警告建立者撰寫的訊息，以在使用者查看警告的詳細資訊時顯示給使用者。

## 篩選警告歷程記錄

查看資料品質警告歷程記錄時，可以按一下檢視上的標記以篩選檢視下方顯示的詳細資訊。

![資料品質警告歷程記錄儀表板，顯示一段時間內使用中和已修改資料品質通知的數量](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_dqw_admin_view.png)

日軸上的數字表示時間範圍內的日期。例如，若今天是 11 月 18 日，並且您已篩選過去 7 天的警告，則日軸會顯示 12-18。

按一下右上角的篩選器圖示時，可以使用更多篩選器：按時間範圍和內容類型篩選。

### 按時間範圍篩選

可以設定從年到分鐘的時間範圍。

![可讓您選取時間範圍的篩選器功能表](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_dqw_admin_view_filter_time.png)

### 按內容類型篩選

可以在網站上查看所有資料品質警告，也可以篩選以查看特定資產類型的警告，如資料來源或資料表：

![包含時間範圍和內容類型選項的篩選器功能表](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_dqw_admin_view_filter_type.png)

## 存取資料品質警告歷程記錄資料

除了使用「資料品質警告歷程記錄」管理檢視之外，還可以存取 Tableau Server 存放庫「工作群組」PostgreSQL 資料庫中的資料品質警告歷程記錄資料。存取此資料之前，您必須先[啟用對 Tableau Server 存放庫的存取權限](https://help.tableau.com/current/server/zh-tw/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)。

請參閱[關於 Tableau 資料字典](https://help.tableau.com/current/server/zh-tw/data_dictionary.htm)，以取得開啟最新資料字典的連結，您可以在其中搜尋具有品質警告歷程記錄資料的資料表：

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## 誰可以執行此動作

若要設定資料品質警告，您必須為伺服器或網站管理員。