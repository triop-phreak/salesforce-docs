---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10ae8ff6ceddcab5c01eef947ada594a20ef6e6bb36dae3396653add9081af74
title: Backup Exclusions in ServiceNow – Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_exclusions_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_exclusions_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b0101d3833637917eb012532d09fcebacf24f14fdb5a98a083397030df52b2
description: ServiceNow Backup exclusions let you control backup content by creating rules to exclude items. Exclude items that you don't need in the backup for data security or to reduce the backup duration.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Backup Exclusions in ServiceNow – Overview

ServiceNow Backup exclusions let you control backup content by creating rules to exclude items. Exclude items that you don't need in the backup for data security or to reduce the backup duration.

Backup Exclusions allow you to create rules to control your backup content. Through this new self-service feature, you can select the items you wish to exclude from your backups and have one simple view of everything that is excluded per item with a clear audit trail.

Any previously created exclusion rules are automatically imported to the new view but will not include the when, why, and by who the exclusion rules were created. Once an exclusion rule is created, the selection will not be included in future backups. You may always manage exclusions back at a future time.

In the Backup Exclusions tab, you can view and manage all the exclusions affecting a backup. You can also create rules to select the items to be excluded if you don't need them in the backup, data security, or to reduce the backup duration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Only Master Admins and Business Unit Admins can add or remove an exclusion rule, otherwise, the New Rule drop-down, and Remove exclusion button is disabled.