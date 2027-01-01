---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b2f8ef069b390183d5b291dc084f9bffa109a5d5a482d70b769558df090ec51
title: Encrypt Existing Backups with Your Tenant-Specific Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_bar_key_reencryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_key_reencryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1980fc8bd7ccc1500873ed0f2d63fd8e6b601db3397e3a16e0dc464a24cef425
description: Turn on Shield Platform Encryption for Backup & Recover Next at any time, including after you've already run backups. When you enable a key, Salesforce encrypts your existing backups with it.
products:
  - Cross Cloud
release: "264"
---
# Encrypt Existing Backups with Your Tenant-Specific Key

Turn on Shield Platform Encryption for Backup & Recover Next at any time, including after you've already run backups. When you enable a key, Salesforce encrypts your existing backups with it.

**Where:** This change applies to Backup & Recover Next in Lightning Experience in Enterprise, Unlimited, and Developer editions.

**When:** This functionality is available starting in December 2026.

**How:** On the **Encryption Settings** page in **Setup**, turn on **Manage Backup & Recover Keys**. In Key Management, generate a key with Shield Platform Encryption or bring your own and upload it as your root key for Backup & Recover Next. You no longer need to select a key before you run your first backup. Salesforce encrypts all of your existing backups with the key.

#### See Also

- [_Salesforce Help_: Encrypt Data Backups](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_enable.htm&language=en_US)