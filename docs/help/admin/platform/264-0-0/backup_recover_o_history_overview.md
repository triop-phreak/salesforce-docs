---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 437e9561df60b58ddbde7d75d60899cbdaccd8cf98589cdfae74b2b83d1d9c5d
title: Backup History Tab in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_history_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_history_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0e9ead269684388866c84a428e7ba1b3fa5f4e5c8bde44b1497ad85ee46bb68
description: For each backup service, the Backup History tab provides an overview of all backups performed. See what type of backup was done, how long it took, and how many records and files were backed up.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Backup History Tab in Backup & Recover for Salesforce

For each backup service, the Backup History tab provides an overview of all backups performed. See what type of backup was done, how long it took, and how many records and files were backed up.

## The Backup History Tab

The Backup History tab displays a comprehensive list of backups, including those with incomplete file downloads due to API limitations or errors. You can:

- Search for the objects. As you type, the options automatically filter.
- Filter the list by selecting All, Aborted, Label, Tag, or Status.
- Export the backup list as a CSV file.

The Backup History tab includes these columns:

 
| Column Name | Description |
| --- | --- |
| Status | The status of the backup (Success, Warning, or Error). |
| Type | The type of backup performed: synthetic full backup or full backup (see detailed descriptions below). |
| Started At | The date and time the backup was initiated. |
| Tag | Tags assigned to the backup. |
| Label | Labels assigned to the backup by the system or user. |
| Data Duration | The total time taken to backup the Data. |
| Items | The number of Records backed up and the number of Files backed up. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Objects that can't be replicated are listed on the backup history tab with a "-"entry for Removed, Changed, or Added. Objects listed with no entry in those columns have no changes.

## Backup Types

Synthetic Full Backup: An incremental backup that merges with previous full or synthetic full backups to create an updated full backup. This backup reduces run time and API consumption, while maintaining all the benefits of a full backup.

Full Backup: A backup that copies the entire set of sObject data. While this backup takes longer than a synthetic full backup, done periodically, it ensures a high level of data integrity.

## Status Definitions

- Success : Data backed up successfully.
    
    Possible File statuses:
    
    - Files backup completed.
    - Files backup in progress.
    - Files backup partially complete.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
        
        Note
        
        The number of files that can be backed up in a day has been reached. The binary files' backup continues on each consecutive day until all files are backed up.
- Warning : The backup contain warnings.
    
    The warning can be in the Data backup, the File backup or both.
- Error : The backup contains errors.
    
    The error can be in the Data backup, the File backup or both.

## Export Backups to CSV

The option to export all backups to a CSV file is located on the Backup History tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note

- 1TB CSV Download Limit
- There is a 1TB CSV download limit. This limit can prevent you from running exports. You can use export-to-s3 option for large volumes of data. There is no size limit for exporting data to external endpoints.

## Filtering Backups

Control which backups are displayed using the following options:

- All
- Label
- Tag
- Status - Warning
- Status - Error
- Status - Aborted
- Status - Successful

## Object File Status

The Files column on a selected backup shows how many of the total number of files associated with the Object are backed up.

- **[Download a Backup in Backup and Restore for Salesforce to CSV](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_download_csv.htm&release=264.0.0&type=5)**  
    Get a comprehensive and easily accessible record of your backup data in a CSV file. Use separated metadata objects for integration with other systems or for data management tasks. Gain insights into your backup history and performance when you filter and analyze backup data.