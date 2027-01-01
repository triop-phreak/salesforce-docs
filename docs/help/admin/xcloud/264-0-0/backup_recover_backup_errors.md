---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c16dca4bed190933fd1bc548e512fec7cffa7316fc806e8cccff939e0571794d
title: Troubleshoot Salesforce Backup & Recover Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_backup_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_backup_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4d60fe21f3cd0f9e2a3a0157aea775ac8f29e55ac1fb282d770cf0c305b1cb6
description: If a backup or an object in a backup fails, use these error messages to find the cause and resolve the problem.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Troubleshoot Salesforce Backup & Recover Next

If a backup or an object in a backup fails, use these error messages to find the cause and resolve the problem.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

  
| error Message | error Cause | Tips for Fixing the problem |
| --- | --- | --- |
| MALFORMED QUERY | Backup and Recover Next currently doesn’t support this object. See [Salesforce Backup & Recover Next Considerations](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_considerations.htm&release=264.0.0&type=5 "Before using Salesforce Backup & Recover Next, review these considerations.") for a list of unsupported objects. | Open a support case and include the error message and the affected object. |
| INSUFFICIENT ACCESS | Backup and Recover Next can't access this object. | Open a support case and include the error message and the affected object. |