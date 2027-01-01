---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 893b1231b232e9082d4970bcfe6442ffbc95857bbf64567253f2f80e37c62a35
title: Protect Your Data with Salesforce Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cfd470b1c98fdfc3802bf918639ccd6b5e8f27048a6cb37c9d3f1242b63b28c
description: Use Salesforce Backup to prevent data loss, recover from data incidents quickly, and simplify your overall data management strategy. Protect your organization from permanent data loss and corruption by automatically generating backups. You can create backup policies for high-value and regulated data, and restore that data in just a few clicks.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Protect Your Data with Salesforce Backup

Use Salesforce Backup to prevent data loss, recover from data incidents quickly, and simplify your overall data management strategy. Protect your organization from permanent data loss and corruption by automatically generating backups. You can create backup policies for high-value and regulated data, and restore that data in just a few clicks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

The file storage pricing for Salesforce Backup is calculated at 10% of the actual GB used. For example, if an org stores 100 GB of files in Salesforce Backup, the "effective storage" GB that's charged to the customer is 10 GB.

Salesforce doesn't show the data consumption of security products to customers. To view your product's data consumption, contact Salesforce Support.

- **[Install the Salesforce Backup Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_install.htm&release=264.0.0&type=5)**  
    Salesforce Backup is a managed package that you install by using the link from your subscription order form.
- **[Assign the Salesforce Backup License and Permission Set](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_permissions.htm&release=264.0.0&type=5)**  
    Give users access to the Salesforce Backup app. Then assign them permission to back up and restore data on specific objects.
- **[Configure Salesforce Backup Settings](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_provision.htm&release=264.0.0&type=5)**  
    After installing the Salesforce Backup app and assigning permissions, configure a secure connection between the app and Salesforce.
- **[Plan Your Salesforce Backup Strategy](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_plan.htm&release=264.0.0&type=5)**  
    To create high-value and time-efficient policies, make a plan for identifying and prioritizing the data that you want to back up. Then make sure that users have access to the objects that store data and build your backup policy in batches.
- **[Back Up Data with Salesforce Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_create_policy.htm&release=264.0.0&type=5)**  
    Your Salesforce Backup policy defines what data is included in backups. You can back up object data, including related records, files, and attachments. You can rely on the daily scheduled backup, set a custom schedule, or backup manually.
- **[Restore Data from a Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_run_restore.htm&release=264.0.0&type=5)**  
    The Salesforce Backup app can restore much of your data from a backup for you. You can also export data from a backup and restore it with a data import tool such as Data Loader or Data Import Wizard. Before you start, make sure that you have object-level permissions for the records that you want to restore.
- **[View and Interpret Salesforce Backup Logs](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_logs.htm&release=264.0.0&type=5)**  
    Follow these instructions to view logs in Salesforce Backup. These logs contain information about the status of various Salesforce Backup policies and activity.
- **[Exception Codes for Troubleshooting Salesforce Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_error_codes.htm&release=264.0.0&type=5)**  
    Salesforce Backup shows exception codes for specific errors that can happen during backup and restore processes. Use the exception code to determine what caused the error and how to fix the problem.
- **[Salesforce Backup Considerations](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_consideration.htm&release=264.0.0&type=5)**  
    Before you use Salesforce Backup, review these considerations.