---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 520d0bd4c682d890895959c9f464ce98f9428a96155cf0d7e96961957689a528
title: Learn About Encrypting Backup & Recover Next Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_backup_recover_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 742551756c7793e3c4a1c4bdc8ee4c01ab0884e60a7020b890c9132adf141121
description: Your backups contain the same sensitive data that you encrypt in your production org. It makes sense to protect backups the same way. Shield Platform Encryption extends to Backup & Recover Next and encrypts backup data at rest with a root key that's unique to your org. As a result, your backup data meets the same compliance and regulatory requirements as your production data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting Backup & Recover Next Data

Your backups contain the same sensitive data that you encrypt in your production org. It makes sense to protect backups the same way. Shield Platform Encryption extends to Backup & Recover Next and encrypts backup data at rest with a root key that's unique to your org. As a result, your backup data meets the same compliance and regulatory requirements as your production data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses.</td></tr></tbody></table>

Encryption for Backup & Recover Next uses a two-tier key architecture. You control a Backup & Recover root key, which Salesforce then uses to protect the data encryption keys (DEKs) that encrypt data backups at rest. Generate your root key with Salesforce, or use Bring Your Own Key (BYOK) to generate a root key outside Salesforce and then upload it. Manage your root key in Setup or through the API, including key rotation. All Salesforce-generated and customer-supplied key material is visible on the Key Management page for auditing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Backup & Recover root keys encrypt backups made with Salesforce Backup & Recover Next. These root keys don’t encrypt data backups made with Backup & Recover for Salesforce or the legacy Salesforce Backup.

Your Backup & Recover root key encrypts all backups created after you activated your root key. Earlier backups remain unencrypted. If you’re new to Backup & Recover Next, generate a root key before your first backup.

#### See Also

- [Back Up and Recover Data with Salesforce Backup & Recover Next](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover.htm&type=5&language=en_US)