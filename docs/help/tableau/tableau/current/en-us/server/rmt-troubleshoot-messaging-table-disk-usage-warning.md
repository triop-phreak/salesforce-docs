---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a69967fdfb913ea85ed1a1ca08083ebc85548c5a6337cfaf4f18cca1a4fa976
title: Troubleshoot Messaging Tables Disk Usage Warnings
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06d4b8214f443a8a00e358679ce7fe04850498a96024ab71d560a3604cd3688f
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot Messaging Tables Disk Usage Warnings

In rare situations you may see a disk space usage warning at the command line after running the `rmtadmin status` command:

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

You need to be a Resource Monitoring Tool Administrator in order to run the necessary commands.