---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 277aad5a2aa658d44739f7e4b1fd4932ee754bd623f38334a36e78d32bf2c1a8
title: Manage Backup Exclusion Rules in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_manage_exclusion_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_manage_exclusion_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5699f4faac1a50fa4a6ea52239a0a49b2068c34bfa6ab85fea51b7caa5ce7d5
description: Create and verify rules to control your Salesforce backup content with backup exclusions. Select items that you don't want backed up and easily view them in one place with a clear audit trail.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Backup Exclusion Rules in Backup & Recover for Salesforce

Create and verify rules to control your Salesforce backup content with backup exclusions. Select items that you don't want backed up and easily view them in one place with a clear audit trail.

## Create a Backup Exclusion Rule

1. Go to the service you want to manage exclusion rules for.
2. Select **Backup Exclusions**.
3. Click **New Rule**. Select from:
    
    - Group of Tables
    - Table
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
        
        Note The name entered must match the Salesforce API naming convention. If the name entered isn't an exact match, the relevant table or field won't be excluded from future backups. Errors may also result.
    - Field
    
    You can filter by entering the Excluded name in the search box.
4. Enter an Exclusion Reason. If you select Other, add a comment.
5. Click **Save**.
    
    If you try to create a rule for a table that can't be backed up, an error message appears.
    
    If a rule for the same type and name already exists, the new rule isn't added.

## Verify a Backup Exclusion Rule

After a new exclusion rule is added, it affects your next running backup.

1. Go to the **Backup History** tab.
2. Select the backup you want to check.
3. Check the **Show empty sObjects** checkbox.
4. Enter the sObject name in the search box to show the backup exclusions.
5. To check that the rule was correctly applied to a field, click the number of records to download a CSV file of the records. In the CSV file, verify that the removed table no longer appears.

## Delete a Backup Exclusion Rule

1. Go to the service you want to modify.
2. Select the **Backup Exclusions** tab.
3. Select the rule you want to delete, and click the X icon at the end of the row.
    
    A confirmation popup appears.
4. Click **Remove**.
    
    A success message appears.