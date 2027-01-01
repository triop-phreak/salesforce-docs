---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fea98456ed16db2b4ca811d0f8cf783dfd0f0715e12110b3bb7bc929802622db
title: Restore Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_restore_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_restore_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d420a58442fbe4285d2009e939dc74b77472f6cd426b6202647ec5ea7c272879
description: Recover from data corruption or loss event by restoring backed-up records and their deleted child records in Salesforce Backup & Recover Next.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Restore Your Data

Recover from data corruption or loss event by restoring backed-up records and their deleted child records in Salesforce Backup & Recover Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

Control the scope of your restore by selecting a specific object to restore, which of its records to restore, and define how many levels of child objects to restore alongside deleted records, up to ten levels. This approach helps you recover only what you need, instead of restoring unnecessary data or overwriting intended changes, so you can recover from incidents with greater confidence and less disruption. Target only affected records, preserve relationship context by restoring deleted child records, and verify outcomes before making production-impacting changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Increasing the level of child records to include in the restore increases restore time.

Use Preview Restore to verify every record in scope, including child records, to validate the changes the restore will make to your org.

Use Restore when you want to skip the preview and restore immediately. Skip the preview when you know the full scope of the restore settings and speed is the priority.

- **[Preview Your Restore](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_preview_restore.htm&release=264.0.0&type=5)**  
    When you restore data from a backup, you can select an object hierarchy depth to include child objects of that depth in the restore. To review all the child objects included in the restore before confirming the restore, do a preview restore.
- **[Restore without Previewing](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_run_restore.htm&release=264.0.0&type=5)**  
    Skip the preview and run a restore without reviewing the records included.
- **[Restore Specific Fields](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_restore_specific_fields.htm&release=264.0.0&type=5)**  
    To avoid overwriting valid changes in objects you restore, select specific fields to restore.
- **[View Restore Results](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_view_restore.htm&release=264.0.0&type=5)**  
    The restore results show a summary of the records included in the restore.