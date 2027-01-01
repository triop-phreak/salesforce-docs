---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 516873d88ed33ac62148973326f6205d7efb892f1287bbb9a38ed239a7985184
title: Encrypt Archive App Data with Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_pe_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de713a0af54a2b69eabb2400682b5afeef6ecafa69e9758855015b9eaa159bdb
description: Archived data requires the same protection as your production data. Encrypt sensitive data stored in your archives in a single click with root keys managed in Shield Platform Encryption. You can apply Salesforce-managed keys, bring your own keys (BYOK), or use Shield External Key Management (EKM) to access keys stored in AWS Key Management Service (KMS).
products:
  - Cross Cloud
release: "264"
---
# Encrypt Archive App Data with Shield Platform Encryption

Archived data requires the same protection as your production data. Encrypt sensitive data stored in your archives in a single click with root keys managed in Shield Platform Encryption. You can apply Salesforce-managed keys, bring your own keys (BYOK), or use Shield External Key Management (EKM) to access keys stored in AWS Key Management Service (KMS).

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Salesforce Shield or Shield Platform Encryption and Archive add-on licenses on Hyperforce.

**When:** This change is available starting in September 2026.

**How:** On the Encryption Settings page in Setup, turn on **Manage Archive Keys**. Salesforce generates a root key for you and applies it to all data in your archive type. All data that you archive after your key is activated are encrypted with your Active key.

After you have an initial root key, you can bring your own key or use a root key stored in AWS KMS via EKM.

#### See Also

- [Check Your Encryption Key Status in Archive Settings](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_encryption_key_status.htm&release=264.0.0&type=5 "Archive Settings shows the status of the Shield Platform Encryption key that protects your archived data. The status can be Active, Encrypting, Decrypting, or Key Inactive. Monitor it so you can restore access quickly if the key becomes inactive.")
- [_Salesforce Help_: Encrypt Archived Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_archive_enable.htm&type=5&language=en_US)