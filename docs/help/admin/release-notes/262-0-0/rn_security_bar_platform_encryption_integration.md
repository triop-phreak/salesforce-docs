---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f506b10ac7d809d7f02dc80657caa47ea854870f173ee99538d1ec2e26b1755d
title: Encrypt Backup Data with Tenant-Specific Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_bar_platform_encryption_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_platform_encryption_integration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0abf83eac8c33ec9d6300c0d4846580ec5531d450fa4429d487b3e631547b988
description: Protect your at-rest backup data and meet compliance requirements by using dedicated, tenant-specific root keys with Shield Platform Encryption. Create a key with Shield Platform Encryption, or bring your own root key.
products:
  - Cross Cloud
release: "262"
---
# Encrypt Backup Data with Tenant-Specific Keys

Protect your at-rest backup data and meet compliance requirements by using dedicated, tenant-specific root keys with Shield Platform Encryption. Create a key with Shield Platform Encryption, or bring your own root key.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Salesforce Shield or Shield Platform Encryption add-on license and Backup & Recover Next license.

**How:** On the Encryption Settings page in Setup, turn on **Manage Backup & Recover Keys**. Salesforce generates a root key for you. If you have an active key when you enable backups for the first time, Salesforce encrypts your backups with that key automatically. Otherwise, when enabling backups, click **Go to Platform Encryption** and create a key.

#### See Also

- [_Salesforce Help_: Encrypt Backup & Recover Next Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_backup_recover_next.htm&language=en_US)
- [_Salesforce Help_: Encrypt Your Data with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_platform_encryption.htm&language=en_US)
- [_Salesforce Help_: Learn About Backup & Recover Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_about.htm&language=en_US)
- [_Salesforce Help_: Turn on Encryption for Backup & Recover Next](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_enable.htm&language=en_US)