---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d911ca1df99bc089277fff5a82b07a9542f07bdc67b3da2694c5ab38e7dd945
title: Forbidden Tables in ServiceNow Backup Exclusions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_exclusions_forbidden_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_exclusions_forbidden_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96dfa1b3690b690a78c84b5b51980b0fe994674c2fca1c2fbffc00b50fcdbd32
description: To maintain backup and recover capabilities, there are some tables that can't be excluded from backups. If you try to create a backup exclusion rule for these forbidden tables, an error message appears.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Forbidden Tables in ServiceNow Backup Exclusions

To maintain backup and recover capabilities, there are some tables that can't be excluded from backups. If you try to create a backup exclusion rule for these forbidden tables, an error message appears.

The forbidden tables are:

- license\_details
- sys\_db\_object
- sys\_dictionary