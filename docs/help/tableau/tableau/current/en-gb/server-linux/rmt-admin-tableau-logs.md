---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df7dbb3a9e0354ff4a7f8b62901f5c471ab5d0f6e0db09bca3465aad7e6974f4
title: Tableau Server Log Files
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e153e1c5acbe5fc5b610de5b5916f309d985248bebcda27fb146ec00455f1fb1
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Server Log Files

Tableau Resource Monitoring Tool agents monitor the Tableau log files in near real time and send log messages to the RMT Server for processing and reporting.

Below is a list of the specific Tableau log files that are monitored.

All directory paths are relative to the Tableau Server data directory. By default, this is located at: `/var/opt/tableau/tabrmt/data/tabsvc`

| Directory | File Name |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |