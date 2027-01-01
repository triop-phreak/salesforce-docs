---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1914a7d8c9883dafb9b7391941e61158819eed8707f39238a5e3bcb4ae134a83
title: Back Up and Recover Data with Salesforce Backup & Recover Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a92052a901310213a4572659aa1a0ce9c4c7ffeef875c8a1336694052a10d4d
description: Use Salesforce Backup & Recover Next to protect your Salesforce data from loss or corruption, recover from data incidents quickly, and simplify your overall data management strategy. Protect your organization from permanent data loss and corruption by automatically generating backups. Manage what data to back up, identify changes easily, and use precise data restoration tools to recover data affected by integration issues, system errors, or user error in just a few clicks.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Back Up and Recover Data with Salesforce Backup & Recover Next

Use Salesforce Backup & Recover Next to protect your Salesforce data from loss or corruption, recover from data incidents quickly, and simplify your overall data management strategy. Protect your organization from permanent data loss and corruption by automatically generating backups. Manage what data to back up, identify changes easily, and use precise data restoration tools to recover data affected by integration issues, system errors, or user error in just a few clicks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

After you enable Salesforce Backup & Recover Next, a full backup of your existing data is created and stored. This backup is ready to serve as the base of a restore if there’s an unwanted or unexpected change to your data.

After the initial backup completes, incremental backups run daily. You can select how many backups run a day, up to every hour. These incremental backups record any changes made to your data, including records added, records changed, and records deleted. These changes are compared against the last backup to create a new up-to-date backup, without overwriting or affecting the previous backup. These incremental backups are faster than running a full backup every day and provide a successful backup that you can use to recover from data loss.

On Sundays, a full backup runs. This backup also acts as the base for the backups that follow throughout the week. If you run more than one backup a day, all subsequent backups are incremental, even on days with a full data backup. When a full data backup runs, an incremental file backup runs alongside it, backing up all changed and modified files since the last backup.

- **[Assign the Salesforce Backup & Recover Next Permissions](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_permissions.htm&release=264.0.0&type=5)**  
    Use Backup & Recover Next permissions so that users can run backups, configure specific settings, and run Backup & Recover Next activities. Assign them to profiles or permission sets to give your users the specific permissions that they need in Backup & Recover Next.
- **[Choosing a Backup Region](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_choose_region.htm&release=264.0.0&type=5)**  
    When you set up Salesforce Backup & Recover Next, you select a region to store your backup data. The region determines the physical location of your backed-up data and can differ from your Salesforce org's region. After setup, you can't change your backup region.
- **[Configure Salesforce Backup & Recover Next Settings](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_configure_settings.htm&release=264.0.0&type=5)**  
    After installing the Salesforce Backup & Recover Next app and assigning permissions, configure various settings for your backups.
- **[Enable Backups in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_enable_backup.htm&release=264.0.0&type=5)**  
    After configuring your backup settings, enable backups for your org and run your first backup.
- **[View Backup Data](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_view_backup.htm&release=264.0.0&type=5)**  
    The Backup tab provides a full overview of all your backups. View backup information at a high level, or select a backup and see the included objects and details.
- **[Search for Terms in Your Backups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_search.htm&release=264.0.0&type=5)**  
    Find specific records across your backup data history. Search for records that contain a keyword or phrase and filter the search by object and backup date range. Add conditions to narrow the search results further.
- **[Compare Your Backups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_run_compare.htm&release=264.0.0&type=5)**  
    Identify record changes between two Salesforce backups by comparing them. Quickly spot additions, modifications, and deletions to ensure data accuracy and integrity.
- **[Restore Your Data](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_restore_data.htm&release=264.0.0&type=5)**  
    Recover from data corruption or loss event by restoring backed-up records and their deleted child records in Salesforce Backup & Recover Next.
- **[Audit Backup & Recover Next Events](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_audit.htm&release=264.0.0&type=5)**  
    You can download the audit log for a detailed record of all events in Backup & Recover Next, including who initiated the event and when. Events are stored for up to a year.
- **[Backup and Recover Next REST API](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_api.htm&release=264.0.0&type=5)**  
    Use the Backup and Recover Next REST API to start backups, browse backup data, and review audit events from your own applications.
- **[Salesforce Backup & Recover Next Considerations](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_considerations.htm&release=264.0.0&type=5)**  
    Before using Salesforce Backup & Recover Next, review these considerations.