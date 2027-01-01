---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57c34174993eb44b85d3161df77a1e304428cfe3ba25a7d22a8b076e73abfa63
title: Configure Salesforce Backup & Recover Next Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_configure_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_configure_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1759a71c84f73ca0e263bfa967ac7372393e2b693ac1c75ce873ec99104692a8
description: After installing the Salesforce Backup & Recover Next app and assigning permissions, configure various settings for your backups.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Configure Salesforce Backup & Recover Next Settings

After installing the Salesforce Backup & Recover Next app and assigning permissions, configure various settings for your backups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

- **[Exclude Objects from Backups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_exclude_objects.htm&release=264.0.0&type=5)**  
    Set up exclusion rules to customize and optimize your backup strategy. These rules define which Salesforce objects to exclude from backups, minimizing backup time and ensuring that backups only include essential data. Also use these rules to exclude data from your backup to conform with data security policies.
- **[Exclude Object Groups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_exclude_object_groups.htm&release=264.0.0&type=5)**  
    Within Backup & Recover Next are different object groups that we recommend excluding. When creating an exclusion rule, you can select to exclude these groups, rather than exclude each object individually.
- **[Include Objects or Object Groups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_include_objects.htm&release=264.0.0&type=5)**  
    Remove exclusion rules that you created to include objects or object groups in future backups.
- **[Exclude Files and Attachments from Backups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_exclude_files.htm&release=264.0.0&type=5)**  
    Backing up files and attachments makes sure that backups are as true and accurate as possible for recovery. If backups of files and attachments aren’t necessary in your case, you can remove them for improved backup times.
- **[Schedule When Your Backup Runs](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_schedule.htm&release=264.0.0&type=5)**  
    To minimize the impact on your business, choose when your backups start and how often they run. You can run backups up to 24 times a day.
- **[Understand Backup Retention](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_retention_policy.htm&release=264.0.0&type=5)**  
    A data retention policy describes how long to keep data to meet business or legal requirements. You can configure these policies to align with your organization’s internal requirements for data backups and control how long Salesforce stores your backups.
- **[Encrypt Your Data with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_platform_encryption.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption integrates with Backup & Recover Next so you can encrypt your data with your own encryption key.