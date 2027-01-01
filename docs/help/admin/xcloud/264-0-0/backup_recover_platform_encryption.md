---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7783146e0cc25fa6f7070483955fb356e48037fef771a550a88ebbccf810003a
title: Encrypt Your Data with Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_platform_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_platform_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b2a4e6aa70b206ca896b5396dc68431e4fb71f1f27e0735a901739c25b299c8
description: Shield Platform Encryption integrates with Backup & Recover Next so you can encrypt your data with your own encryption key.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Your Data with Shield Platform Encryption

Shield Platform Encryption integrates with Backup & Recover Next so you can encrypt your data with your own encryption key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

For most, Backup & Recover Next uses the default encryption key to encrypt backup data. Shield customers with Platform Encryption can instead encrypt their backups with their own key, rather than the default offering.

When you enable backups, Backup & Recover Next automatically detects your active encryption key in Shield Platform Encryption and uses that key to encrypt your existing backups and all backups created after.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important The option to create an encryption key for backup data doesn't appear in Platform Encryption until you select a region for your backups. See [Select Your Storage Region](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_select_region.htm&release=264.0.0&type=5 "Before you start backing up data, select the region where Backup & Recover Next stores backup data. Selecting a region helps your organization meet data residency requirements and align backup placement with disaster recovery plans.")

#### See Also

- [_Salesforce Help_: Learn About Backup & Recover Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_about.htm&language=en_US)
- [_Salesforce Help_: Turn on Encryption for Backup & Recover Next](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_enable.htm&language=en_US)