---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ed2e46c2bd4102583c293bd7d7172da12ee275fa18bc608513249fcf60de356
title: Manage Dynamics Backup Exclusion Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_manage_exclusion_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_manage_exclusion_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f10853bf124098d03b3512c3cbf593077595ddfda20882cc7dec47e19e3bfa1b
description: Create and verify rules to control your Microsoft Dynamics backup content with backup exclusions. Select items that you don't want backed up and easily view them in one place with a clear audit trail.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Dynamics Backup Exclusion Rules

Create and verify rules to control your Microsoft Dynamics backup content with backup exclusions. Select items that you don't want backed up and easily view them in one place with a clear audit trail.

## Create a Backup Exclusion Rule

1. Navigate to the service you wish to use.
2. From the left-hand menu, select Backup Exclusions.
3. From New Rule, select Table
    
    The table name must match the Dynamics API naming convention. If the name entered is not an exact match, the relevant table or field will not be excluded, resulting in the object's inclusion in future backups and can result in errors.
    
    You can filter by entering the Excluded name in the search box.
4. Exclusion Reason. If you select Other, add a comment.
5. Click Save.
6. Click Save.
    
    If you try to create a rule for a forbidden table, an error message appears.
    
    If a rule for the same type and name already exists, the new rule won't be added.

## Verify a Backup Exclusion Rule

Once a new exclusion rule has been added, it will affect your next running backup.

Check the rule was correctly applied:

1. Go to the Backup History tab.
2. Select the backup you wish to check.
3. Check the Show empty tables check box.
4. Enter the Table name in the search to show the backup exclusions.

## Delete a Backup Exclusion Rule

1. Go to the service you want to use.
2. Select the Backup Exclusions tab.
3. Select the rule you want to delete, and click the X icon at the end of the row.
    
    A confirmation popup appears.
4. Click Remove.
    
    A success message appears.