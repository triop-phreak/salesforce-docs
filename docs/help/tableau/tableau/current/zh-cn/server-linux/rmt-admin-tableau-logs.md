---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d75132b78bbf702308b36d2d69f6cd4fd43747a13bba90d7642c93ba32ddc54
title: Tableau Server 日志文件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-tableau-logs.htm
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