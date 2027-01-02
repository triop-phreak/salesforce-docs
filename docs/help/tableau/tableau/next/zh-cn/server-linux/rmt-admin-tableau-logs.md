---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d6dbadee54a1574b0dcd8052e5e0c022a8bb22f9009c9a9129e27b8a863aaf2
title: Tableau Server 日志文件
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6dc0f962919ed7abc0c27c5fe46e8bed313bb4948ff3da60b0fc3ebc0a4b5177
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Server 日志文件

Tableau Resource Monitoring Tool 代理会以近乎实时的方式监视 Tableau 日志文件，并将日志消息发送到 RMT Server 以供处理和报告。

下面列出了所监视的特定 Tableau 日志文件。

所有目录路径均相对于 Tableau Server 数据目录。默认情况下，此目录位于：`/var/opt/tableau/tabrmt/data/tabsvc`

| 目录 | 文件名 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |