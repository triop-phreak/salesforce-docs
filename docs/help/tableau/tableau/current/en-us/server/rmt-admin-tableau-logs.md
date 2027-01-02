---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e47c3d15ec5d6cadfd5b4d30fd9936c0529d07bd2692271a0bba486ca4ae101d
title: Tableau Server Log Files
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6a55adf0205de3a5bc9ea194d6d9e4796a5d338b1a498425dbfd69dd2566557
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Server Log Files

Tableau Resource Monitoring Tool agents monitor the Tableau log files in near real time and send log messages to the RMT Server for processing and reporting.

Below is a list of the specific Tableau log files that are monitored.

All directory paths are relative to the Tableau Server data directory. By default, this is located at: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Directory | File Name |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |