---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0436d246139bf1eacd473efb8e9bb83cc955a029fdb9580d9fb3cbd6771d862c
title: Uninstalling Resource Monitoring Tool
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac76292d05fed5add836b5f2d0a9af8adba62586270ef4875f7d3714d89741c2
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Uninstalling Resource Monitoring Tool

The Resource Monitoring Tool installers include uninstallers. If you are running on Windows then you should be able to run uninstall from **Add/Remove Programs**.

**Note:** If you have issues while attempting to uninstall the Resource Monitoring Tool, see [Troubleshoot RMT Uninstall Errors](https://help.tableau.com/current/server/en-us/rmt-troubleshoot-uninstall.htm).

Use the following steps to uninstall the Resource Monitoring Tool.

1. To ensure you have a clean uninstall, remove all of the following programs:
    
    Programs installed on the RMT Server:
    
    - Tableau Resource Monitoring Tool
    - Tableau Resource Monitoring Tool Erlang Configuration
    - Tableau Resource Monitoring Tool PostgreSQL Configuration
    - Tableau Resource Monitoring Tool Prerequisites
    - Tableau Resource Monitoring Tool Prerequisites Setup
    - Tableau Resource Monitoring Tool RabbitMQ Configuration
    
    On the Agent machines, uninstall the Tableau Resource Monitoring Tool Agent.
2. After uninstalling all the programs listed above, delete the Tableau Resource Monitoring Tool directory on the RMT Server and Agent machines. The default location of the data directory is `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Note:** If you do not delete the Tableau Resource Monitoring Tool directory, certain information like the usernames, passwords, and configuration settings are retained and re-used if you do a subsequent reinstall of the Resource Monitoring Tool.

## Who can do this

To uninstall Resource Monitoring Tool, you must have all the following:

- Administrator permissions on the machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator site role.
- Resource Monitoring Tool Administrator account.