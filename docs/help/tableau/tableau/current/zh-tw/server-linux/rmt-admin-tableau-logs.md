---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e22dec5d0cba5a3fc99416a3ce3265efa40e21695a1e30429bdb6a63dbe0264
title: Tableau Server 記錄檔
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bb1550447d9efff90ba02788251aea6608023a530a5a77ffae31dce4e7fda5f
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Server 記錄檔

Tableau Resource Monitoring Tool 代理程式會以近乎即時的方式監視 Tableau 記錄檔，並將記錄訊息傳送至 RMT 伺服器以進行處理和報告。

以下是監視之特定 Tableau 記錄檔的清單。

所有目錄路徑都是相對於 Tableau Server 資料目錄。預設情況下，其位置為 `/var/opt/tableau/tabrmt/data/tabsvc`

| 目錄: | 檔案名稱 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |