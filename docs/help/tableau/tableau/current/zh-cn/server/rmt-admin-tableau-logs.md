---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 389abeb421c2ac780ec6855ecda5cf98c98e9eed0379aa9cda8d8e56ebc2c175
title: Tableau Server 日志文件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c088a972b6bee70d455147b075a89158215f77d6ab8691b5c64c856b5444f5c
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Server 日志文件

Tableau Resource Monitoring Tool 代理会以近乎实时的方式监视 Tableau 日志文件，并将日志消息发送到 RMT Server 以供处理和报告。

下面列出了所监视的特定 Tableau 日志文件。

所有目录路径均相对于 Tableau Server 数据目录。默认情况下，此目录位于：`%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| 目录 | 文件名 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |