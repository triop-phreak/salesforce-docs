---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a3988be3bccb4fe9d53831838fd3363485dc1ee33905ea5f1678e9b104ac02f
title: 自動重新整理工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/zh-tw/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df10e3e3f9e423186588faa8b98288c34da9f470a5892b5f0cf50c707a443212
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[跳至主要內容](#main-content)

# 自動重新整理工作

您可以將擷取重新整理工作與 Tableau Server 中的排程關聯，以自動重新整理擷取。您也可以使用 tabcmd（一種您可下載以與 Tableau Server 結合使用的命令列公用程式）自動執行擷取重新整理。具體來說，您可以將 `refreshextracts` 命令與您指令碼中的其他命令結合使用。例如：

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**附註：**對 Tableau 10.4 及更早版本中建立的擷取（即 .tde 擷取）執行擷取重新整理操作時，擷取會自動升級為 .hyper 擷取。儘管升級到 .hyper 擷取有許多優點，但您的使用者將無法使用更早版本的 Tableau Desktop 開啟擷取。有關詳情，請參閱[擷取升級為 .hyper 格式](https://help.tableau.com/current/server/zh-tw/extracting_upgrade.htm)。 

## 說明

- 子範圍會自動轉換為 UTC。在使用 UTC 以外時區的環境中，請根據 UTC 設定子範圍。

有關下載 tabcmd 公用程式的資訊，請參閱 [tabcmd](https://help.tableau.com/current/server/zh-tw/tabcmd.htm)。