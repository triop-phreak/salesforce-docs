---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: beb030ef4c7a923abd3bb8e0722291523b95fd432ae9f789439d56fb2f3fbd9c
title: Tableau Server 記錄檔
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eeb935b35c21941bef473ca7b76bf675d0c368d433414835d867db6d37afba95
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Server 記錄檔

Tableau Resource Monitoring Tool 代理程式會以近乎即時的方式監視 Tableau 記錄檔，並將記錄訊息傳送至 RMT 伺服器以進行處理和報告。

以下是監視之特定 Tableau 記錄檔的清單。

所有目錄路徑都是相對於 Tableau Server 資料目錄。預設情況下，其位置為 `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| 目錄: | 檔案名稱 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |