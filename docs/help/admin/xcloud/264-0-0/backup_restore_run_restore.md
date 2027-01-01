---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 616324aa8bcb7cee861e7631f16aa8a91e8b5a78cd98b33ea39cafc8fecf4fa5
title: Restore Data from a Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_run_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_run_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77c07c1d66793c74b6e319b2864d3f75674e2777d1f0cbdf4aa63c1c4fcc1d5c
description: The Salesforce Backup app can restore much of your data from a backup for you. You can also export data from a backup and restore it with a data import tool such as Data Loader or Data Import Wizard. Before you start, make sure that you have object-level permissions for the records that you want to restore.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Restore Data from a Backup

The Salesforce Backup app can restore much of your data from a backup for you. You can also export data from a backup and restore it with a data import tool such as Data Loader or Data Import Wizard. Before you start, make sure that you have object-level permissions for the records that you want to restore.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

The file storage pricing for Salesforce Backup is calculated at 10% of the actual GB used. For example, if an org stores 100 GB of files in Salesforce Backup, the "effective storage" GB that's charged to the customer is 10 GB.

- **[Restore Records with Salesforce Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_restore_records.htm&release=264.0.0&type=5)**  
    The Salesforce Backup app can restore records from a backup for you. Use this method for most restoration jobs. Before you start, make sure that you have object-level permissions for the records that you want to restore.
- **[Restore Files with Salesforce Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_restore_files.htm&release=264.0.0&type=5)**  
    Restore a deleted or modified file from a backup. When an older or shared file has multiple versions, you can use filters to identify and restore a specific version of a file quickly. A file is restored on all of the records that it’s related to.
- **[Export Data from a Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_export.htm&release=264.0.0&type=5)**  
    You can export data from backups made with the Salesforce Backup app. Exports are helpful when you want to reference historical data, values, or information models. You can also use exported backups to complete larger or more complex data restoration projects.