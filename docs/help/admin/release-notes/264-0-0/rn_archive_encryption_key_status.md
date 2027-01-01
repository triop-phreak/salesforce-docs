---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eceae4ee468ddfd1bdd71dc9d58c16f2e07b971b1168d41503ae3657d17c63f5
title: Check Your Encryption Key Status in Archive Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_archive_encryption_key_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_encryption_key_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45d61a5e60c4b57380e2f27e5a2f8f3d2c6bbc2c69e51410fc033d4f7c9528cd
description: Archive Settings shows the status of the Shield Platform Encryption key that protects your archived data. The status can be Active, Encrypting, Decrypting, or Key Inactive. Monitor it so you can restore access quickly if the key becomes inactive.
products:
  - Cross Cloud
release: "264"
---
# Check Your Encryption Key Status in Archive Settings

Archive Settings shows the status of the Shield Platform Encryption key that protects your archived data. The status can be Active, Encrypting, Decrypting, or Key Inactive. Monitor it so you can restore access quickly if the key becomes inactive.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Salesforce Shield or Shield Platform Encryption add-on license in Hyperforce.

**Why:** See your key status at a glance, and during encryption or decryption, track a progress percentage that shows how far along the operation is.

**How:** In Archive Settings, go to Org Information and check your encryption key status. If the status is Key Inactive, restore access on the Key Management page in Setup. In the Rook Key Inventory section, click **Archive** and then click **Activate**.

#### See Also

- [Encrypt Archive App Data with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_archive.htm&release=264.0.0&type=5 "Archived data requires the same protection as your production data. Encrypt sensitive data stored in your archives in a single click with root keys managed in Shield Platform Encryption. You can apply Salesforce-managed keys, bring your own keys (BYOK), or use Shield External Key Management (EKM) to access keys stored in AWS Key Management Service (KMS).")
- [_Salesforce Help_: Encrypt Archived Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_archive_enable.htm&type=5&language=en_US)