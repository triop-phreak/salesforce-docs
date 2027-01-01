---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62333da2e4f202ec887b7b1068ce1c098133f1f9b0c7b41716e2e4c96c4b76a8
title: Common Errors and Warnings for ServiceNow – Synthetic Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_errors_synthetic_backup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_errors_synthetic_backup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 787a939956021292d3d8babea48409a0397c3cba04bffa9ffd24e2b0569ad641
description: Check out common errors and warnings related to Synthetic Backup you sometimes encounter while using Backup & Recover for ServiceNow. For each issue, we offer a clear explanation of the cause and actionable steps you can take to resolve it.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Common Errors and Warnings for ServiceNow – Synthetic Backups

Check out common errors and warnings related to Synthetic Backup you sometimes encounter while using Backup & Recover for ServiceNow. For each issue, we offer a clear explanation of the cause and actionable steps you can take to resolve it.

## Error Message: Error retrieving the changelog for Synthetic backup. Falling back to Full backup.

Reason: There was an issue that prevented the retrieval of the Own Recover Changelog table during the backup. This results in the backup retrieving each table’s data in its entirety instead of using the synthetic approach.

Solution: No action required. If this message is consistently shown for your backups, open a Support ticket for further investigation.

## Error Message: Unable to retrieve Synthetic backup for table as the change tracking business rule for the table is newly created.

Reason: The table has been set to Synthetics with Business Rules, but the change tracking business rule has not existed for enough backups to create a synthetic backup.

Solution: No action required - the next backup should perform a synthetic backup for this table.

## Error Message: Monitor Business Rule missing. Skipping Synthetic backup for \[table\_name\] and falling back to Full.

Reason: The Monitor Business Rule does not exist in your ServiceNow instance.

Solution: Open a Support ticket requesting to configure the Monitor Business Rule for your backup service.

## Error Message: Monitor Business Rule mismatch identified. Skipping Synthetic backup for table\_name and falling back to Full.

Reason: The Monitor Business Rule that exists in the instance is not configured as expected.

Solution: Open a Support ticket requesting to reconfigure the Monitor Business Rule for your backup service.

## Error Message: Section will be backed up in the next weekly Full backup due to previous failure of Synthetic backup.

Reason: The previous Synthetic backup for this table failed, and the table is configured with a Fallback Policy that results in this table being skipped until the next Full backup.

Solution: No action required - the table will be backed up in the next Full backup. If the table’s backup is required before the next Full backup, open a Support ticket requesting to remove the table’s Fallback Policy.

## Error Message: Unable to perform synthetic backup due to unavailability of table in the previous backup. Retrieving a full backup.

Reason: The table could not be backed up using the synthetic backup approach because we did not see that table in the previous backup.

Solution: No action required. This is simply an informational message. If we don’t see this table in a previous backup we run a full backup instead of synthetic. This message in the next backup. If this message is consistently applied for a table in each backup, open a Support ticket for further investigation.

## Error Message: Internal error occurred when backing up \[table\_name\]. Error: SchemaChangedError, detail: Schema of the table \[table\_name\] has changed.

Reason: The table could not be backed up using the synthetic backup approach because the metadata does not exist or has changed.

Solution: No action required. This will show if new tables are added or the table metadata changes. It will clear after 3 synthetic backups. If this message is persistently applied for a table in each backup, open a Support ticket for further investigation.