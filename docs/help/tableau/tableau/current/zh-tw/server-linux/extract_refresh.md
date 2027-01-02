---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e937a378176225390ba0e30be11c79cd3386b89b9fbc7affc3ba285d2212d763
title: 自動重新整理工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4253e620bb514b784c1d6f56d2c17b5b79299b94fa603efe8b03dd6a556ef91e
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[跳至主要內容](#main-content)

# 自動重新整理工作

您可以將擷取重新整理工作與 Tableau Server 中的排程關聯，以自動重新整理擷取。您也可以使用 tabcmd（一種您可下載以與 Tableau Server 結合使用的命令列公用程式）自動執行擷取重新整理。具體來說，您可以將 `refreshextracts` 命令與您指令碼中的其他命令結合使用。例如：

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**附註：**對 Tableau 10.4 及更早版本中建立的擷取（即 .tde 擷取）執行擷取重新整理操作時，擷取會自動升級為 .hyper 擷取。儘管升級到 .hyper 擷取有許多優點，但您的使用者將無法使用更早版本的 Tableau Desktop 開啟擷取。有關詳情，請參閱[擷取升級為 .hyper 格式](https://help.tableau.com/current/server-linux/zh-tw/extracting_upgrade.htm)。 

## 說明

- 子範圍會自動轉換為 UTC。在使用 UTC 以外時區的環境中，請根據 UTC 設定子範圍。

有關下載 tabcmd 公用程式的資訊，請參閱 [tabcmd](https://help.tableau.com/current/server-linux/zh-tw/tabcmd.htm)。