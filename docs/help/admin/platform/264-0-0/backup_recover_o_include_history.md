---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84ed412f8a07984e30d024f4518f8e04598bce39dcd8d70a5c61a30592c35a22
title: Back Up History Tables in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_include_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_include_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28e9d92cf9afb8507a16eef306eda46b58db372e196c5ddbfcbfe56517f8f829
description: Include an object's field history in Salesforce backups. History tables capture and store historical data for each record, so you can track changes and understand the evolution of data over time.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Back Up History Tables in Backup & Recover for Salesforce

Include an object's field history in Salesforce backups. History tables capture and store historical data for each record, so you can track changes and understand the evolution of data over time.

1. From the service you want to modify, go to the **Backup Exclusions** tab.
2. Select the exclusion rule for History Tables.
3. Click the **Remove exclusion** icon.
4. Click **Remove**.
    
    The item is included starting from the next backup.