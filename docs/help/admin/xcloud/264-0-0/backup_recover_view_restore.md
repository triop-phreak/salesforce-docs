---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 706a81587bf5d7471e62694367eefd6915ea47838e19ce7cc365e5a5b39aff74
title: View Restore Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_view_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_view_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d0c2f1275d251c2495a7e3b08f5d75e57841a867e5960aa354da98b792caf38
description: The restore results show a summary of the records included in the restore.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Restore Results

The restore results show a summary of the records included in the restore.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

The results’ header shows the status of the restore, how many records were updated and inserted, and how many records failed to update.

The records list is split into two tabs, inserted and updated records.

The inserted records list shows all the inserted records of a specific object, including the child object records. Select the object shown from the list on the left. Successfully inserted records have new record IDs. Click the new record ID to go to the newly created record.

Both lists detail the results for the individual records, whether they managed to restore successfully and what error caused the restore to fail.

- **[Retry Failed Records](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_retry_restore.htm&release=264.0.0&type=5)**  
    Review your restore results to identify records that failed, and then reattempt the restoration.