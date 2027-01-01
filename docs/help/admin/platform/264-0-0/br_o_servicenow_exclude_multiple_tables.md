---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c95516c93e4bf692ff07a7f4e506c9e382978424c3c8c31732f32b29c8ff7553
title: Exclude Multiple Tables from a ServiceNow Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_exclude_multiple_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_exclude_multiple_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea8906af42fb188c5112619cb6b400d0d1492ec17ea2c1d95f3dca4c3f779b08
description: Omit certain tables from the backup process to optimize performance, reduce backup duration, and avoid overloading the ServiceNow instance. Exclude various tables from backups, such as those that are non-critical, hold system data, or have restricted access.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Exclude Multiple Tables from a ServiceNow Backup

Omit certain tables from the backup process to optimize performance, reduce backup duration, and avoid overloading the ServiceNow instance. Exclude various tables from backups, such as those that are non-critical, hold system data, or have restricted access.

From the Permissions Report page, you can select multiple tables together to exclude from the backup.

1. Select the checkbox to the left of the row of the tables or, to select all the available tables, check the checkbox to the left of the Item Type column.
2. Click Exclude.
    
    The "Exclude from backup?" confirmation window appears.
3. Click Save.