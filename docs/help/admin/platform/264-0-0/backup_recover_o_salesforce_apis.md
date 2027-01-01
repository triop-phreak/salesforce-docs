---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a012a832117d7750169cb341d8d316461232712e3c087ee8593285df83f57f7c
title: How Backup & Recover Uses Salesforce APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_salesforce_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_salesforce_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cef5c0d23ea7f7c111ea092e57d629b6d6a225c11e74170b3395249b085a05a
description: Backup & Recover uses Salesforce APIs for its backup and restore operations. The API calls that Backup & Recover makes don’t count against your org's API limits.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# How Backup & Recover Uses Salesforce APIs

Backup & Recover uses Salesforce APIs for its backup and restore operations. The API calls that Backup & Recover makes don’t count against your org's API limits.

## Salesforce API Utilization

Backup & Recover uses specific Salesforce APIs for backup and restore functions based on the type and volume of the operation.

- Bulk API & Bulk API 2.0: The Salesforce Bulk API is a specialized API designed for efficiently handling large volumes of data.
- REST API: This API is used to manage the transfer of files and attachments during the backup process.
- Metadata API: This API is dedicated to backing up and restoring metadata components, such as Apex Classes, Page Layouts, Reports, and Dashboards.
- Streaming API with CDC: This API is used for Continuous Data Protection services.

## API Consumption and Organizational Limits

Although these transactions are visible in the Salesforce System Overview and API Usage monitoring tools, they’re exempt and will not impact the total number of available API calls in the customer’s environment.