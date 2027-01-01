---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 382847be0ddcba50b5233eda095b62029ffe212ac37d2c198735ef0b83f2319c
title: Excluding Attachments for ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_exclude_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_exclude_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd351a9fddaa992cf3dbf6043b12d213ddaf5b9836c97b47f994b66bd0e8c409
description: Create a Backup Exclusion rule to exclude attachments or limit the number of attachments downloaded per daily scheduled backup.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Excluding Attachments for ServiceNow

Create a Backup Exclusion rule to exclude attachments or limit the number of attachments downloaded per daily scheduled backup.

If you create a Backup Exclusion rule to exclude the Attachment group of tables, you will not see the Attachments section in the Options tab.

In the Options menu, you can limit the number of attachments downloaded per daily scheduled backup.

A warning is displayed on your backups until all attachments are downloaded. We continue attempting to download the attachments until we have successfully downloaded the number of attachments equal to the limit, or until all attachments are downloaded. For example, if we are downloading 100 attachments and the last 5 fail with errors, we download the next 5 (100-105) until we have 100 successful attachments.

Attachments with no file name are skipped and don't show as errors in the UI.