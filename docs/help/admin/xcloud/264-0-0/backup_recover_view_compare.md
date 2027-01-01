---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c47d64e2215c8209694c9ddb496e6d1d311e5aa9e8613c396ea0365822700a25
title: View Compare Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_view_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_view_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 257eb9a947159c11ebf7a14172c5229dd32b51ab6cbe692e3180b419552e2a36
description: The compare report shows the record changes, including additions, modifications, and deletions, between objects in two different backups.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Compare Results

The compare report shows the record changes, including additions, modifications, and deletions, between objects in two different backups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

Select an object from the compare report to see all changes made to records.

- Added records are highlighted in green.
- Removed records are highlighted in red.
- Changed records’ updated fields are highlighted in yellow and can expand to show the previous field value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Record fields that were added, removed, or had their settings changed between the two backups aren't shown because they can't be compared.