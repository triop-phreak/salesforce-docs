---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78e75d1b310d240f1561ae3204f08eb10c870f05982e788a14cef0cbb4220688
title: Troubleshoot Messaging Tables Disk Usage Warnings
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f09046e465c616702c2ada90f9aa53945081126ae7fded53e6b546515d7d1d82
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot Messaging Tables Disk Usage Warnings

In rare situations, you may see a disk space usage warning at the command line after running the `rmtadmin status` command:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

A message displays when disk space reaches or exceeds the warning threshold of 4 GB.

The database usually cleans up unnecessary tables automatically, but if this warning displays, take the following steps to clean up the tables manually:

1. Stop RMT Server:
    
    rmtadmin stop
2. Start the database service:
    
    rmtadmin start --db
3. Clean up the unnecessary tables:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Start RMT Server:
    
    rmtadmin start

## Who can do this

You need to be an Resource Monitoring Tool Administrator in order to run the necessary commands.