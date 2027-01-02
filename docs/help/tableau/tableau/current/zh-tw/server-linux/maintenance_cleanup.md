---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdb3b5728713e08b5a649cf92c4bdd0577310db6f09894f71f87add32c97f893
title: 移除不需要的檔案
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/maintenance_cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/maintenance_cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d40045e342aa8d4005f31107e0260bbbebbf25ce651841e4b8082489429514d
description: Monitor disk space and remove unneeded files on Tableau Server.
---
[跳至主要內容](#main-content)

# 移除不需要的檔案

定期監視伺服器上的磁碟空間使用率是建議的最佳做法。如果 Tableau Server 電腦磁碟空間不足，造成的影響可能很劇烈，包括最終導致故障。如果您發現空間不足，您可以封存任何要儲存的檔案，並清除不需要的檔案，藉此釋放 Tableau 的空間。

## 監視磁碟空間使用量

如要監視磁碟空間使用量，您可以執行以下幾項操作：

- 通知：您可以將 Tableau Server 設定為在磁碟空間達到預先決定的用量等級時傳送通知。有關詳情，請參閱[設定伺服器事件通知](https://help.tableau.com/current/server-linux/zh-tw/email.htm)。
- 管理檢視：您可以使用預先組建的管理檢視來協助監視磁碟空間使用量。有關詳情，請參閱[伺服器磁碟空間](https://help.tableau.com/current/server-linux/zh-tw/adminview_space_all_nodes.htm)。

## 減少磁碟空間使用量

如要增加可用磁碟空間，您可以採取以下步驟：

- 封存記錄檔：Tableau Server 在執行時會產生記錄檔。這項功能在疑難排解問題以及搭配 Tableau 支援運作時非常實用，但您不需要無限期地保留這些檔案。如果要在不遺失記錄檔案的情況下節省磁碟空間，您可以使用 `tsm maintenance ziplogs` 命令封存檔案，然後將 ziplogs 封存檔案複製到非 Tableau 安裝範圍的電腦，以便安全保存檔案。有關詳情，請參閱[記錄檔快照（將記錄封存）](https://help.tableau.com/current/server-linux/zh-tw/logs_archive.htm)。
- 清理不需要的檔案：封存要儲存的任何記錄檔後，使用 `tsm maintenance cleanup` 命令移除 Tableau Server 存放庫 `http_requests` 表中早於 7 天的記錄檔和暫存檔，如有需要，也可移除所選的列。您應定期執行清理命令。有關檔案移除的詳情，請參閱 [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#cleanup)。
- 移除其他檔案：使用一段時間後，Tableau Server 可以產生不需要保留的檔案。除了上述檔案以外，也請注意舊版本中的舊備份等檔案。Tableau Server 備份檔案具有 `.tsbak` 副檔名。我們強烈建議定期備份 Tableau，並將備份檔案儲存到並未安裝 Tableau Server 的電腦，以便安全保存，不過只要將檔案儲存在其他位置，您就可以從 Tableau 電腦中將之刪除。有關備份檔案的詳細資訊，包括如何建立這些檔案以及儲存位置，請參閱[備份 Tableau Server 資料](https://help.tableau.com/current/server-linux/zh-tw/db_backup.htm)。