---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 017c2f68393ac0f645437f3779c8133992660fa838e3a631106326817ff238ae
title: Restore Merged Salesforce Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_restore_merged_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_restore_merged_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7663cdc73d1108004b88ffcf221d9b43ca551fcfbd0c55ae07a77a20204bb7b3
description: Restore records and related data after accidental merges by using the Dashboard tab or the Restore tab.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore Merged Salesforce Records

Restore records and related data after accidental merges by using the Dashboard tab or the Restore tab.

## Use the Dashboard Tab to Restore Merged Records

1. Determine the merge time frame. In the Dashboard tab, use the graph to identify when the merge occurred and the record was removed.
2. Confirm that the record was deleted from the Recycle Bin in your Salesforce org.
3. Select the appropriate backup.
    
    In the Backup History, review backups taken around the merge date.
    
    If you performed a Manual or Forced Backup with a label, select it; otherwise, select the relevant backup based on the time frame.
4. Initiate the Restore. Click the Smart Restore icon in the Removed column.

## Use the Restore Tab to Restore Merged Records

1. Access and configure restore options. In the Restore tab, select the following options:
    
    - Source: Affected service
    - Type: Repair data loss
    - Objects: Merged objects to restore
    - Object slider: Number of levels for restoring object
2. Select backups for comparison. Under Backups:
    
    - Correct: Backup taken before the merge
    - Damaged: Backup taken after the merge
3. Restore records and related data.