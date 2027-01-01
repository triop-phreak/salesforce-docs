---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b80f6bfaedfbdaa215f9c8391b6cf4c01bb99b8ee9af4b12a7d769899494761
title: Synthetic Backup for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_synthetic_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_synthetic_backups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e1f392afbdc53aabc295474d43861570420953c9e00abf655e0505834648fdd
description: When planning synthetic backups for Dynamics, review the tables that are excluded.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Synthetic Backup for Dynamics

When planning synthetic backups for Dynamics, review the tables that are excluded.

Synthetic backup applies to all tables in Dataverse that are in the backup scope and have the “Track Changes” option enabled. Click [here](https://learn.microsoft.com/en-us/power-platform/admin/enable-change-tracking-control-data-synchronization) to find out how to enable Track Changes in Dataverse.

The following tables are not currently included in the synthetic backup and will be backed up daily via a full backup:

- activitymimeattachments
- datalakefolderpermissions
- datalakefolders
- goals
- msdyn\_recurringsalesactions
- msdynmkt\_eventmetadataset
- msdynmkt\_marketingformsubmissions
- publishers
- sitemaps