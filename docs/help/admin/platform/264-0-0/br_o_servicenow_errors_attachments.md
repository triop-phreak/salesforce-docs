---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbb1175c087e2dcfcf74a60ffd5e236d1824e4add6845550b449ea82f4ad3c00
title: Common Errors and Warnings for ServiceNow – Attachments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_errors_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_errors_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51112a449ac953b971a8503a024e05b7b8823ba171e3fd3c4c2f1178f1056531
description: Check out common errors and warnings related to attachments you sometimes encounter while using Backup & Recover for ServiceNow. For each issue, we offer a clear explanation of the cause and actionable steps you can take to resolve it.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Common Errors and Warnings for ServiceNow – Attachments

Check out common errors and warnings related to attachments you sometimes encounter while using Backup & Recover for ServiceNow. For each issue, we offer a clear explanation of the cause and actionable steps you can take to resolve it.

## Error Message: Failed processing binary. Exception while backing up service now attachment data for sys\_id \[sys\_id\]: The attachment was downloaded with a size of XMB, but the correct file size is YMB. The difference in size (Y-X MB) is greater than 1MB. Discarding downloading file.

Reason: The difference in file size according to ServiceNow and the retrieved file is greater than 1MB. The download was stopped to save time and resources because the file we received was corrupted. This is likely related to a transaction timeout.

Solution: Adjust the “Maximum Duration (seconds)” of the Transaction Quota Rules related to the type of REST API request within ServiceNow. Navigate to System Definition > Transaction Quota Rules.

- Update both the REST Table API request timeout and REST and JSON Catch All transaction rule:
- Prevents inbound REST Table API transactions from running for longer than 60 seconds by default. Set this to 900 seconds (15 mins) or a comfortable duration.
- Update the REST Attachment API request timeout transaction rule for attachments:
- Prevents inbound REST Import Set API transactions from running for longer than 60 seconds (default). Set this to 900 seconds (15 mins), or a comfortable duration time.