---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29b5b1ead58e0e23822f6b6fa95ff655f7458af3c17e0e22739816fb695290b1
title: Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_pe.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf418e8c6a82d7393ef38a8f56e860ed018165971020ec8cf9466508ea2a4096
description: Start managing your Field-Level Encryption (FLE) policy from the Shield app. Prepare for the legacy FLE experience retirement from Setup in Winter ’27. Sync large amounts of data to your active key with fewer delays.
products:
  - Cross Cloud
release: "262"
---
# Shield Platform Encryption

Start managing your Field-Level Encryption (FLE) policy from the Shield app. Prepare for the legacy FLE experience retirement from Setup in Winter ’27. Sync large amounts of data to your active key with fewer delays.

- **[Manage Field-Level Encryption with an Upgraded UI](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_fle_ui.htm&release=262.0.0&type=5)**  
    You can now set up and maintain your Field-Level Encryption (FLE) policy directly from the Shield app. The new UI makes it easier to review encryption blockers, enable or disable encryption for fields, and update encryption schemes. The legacy UIs for managing FLE are still available in Setup and in the Shield Extension managed package.
- **[Prepare for a Consolidated Field-Level Encryption Experience in Winter ’27](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_consolidated_fle.htm&release=262.0.0&type=5)**  
    Salesforce plans to retire the legacy Field-Level Encryption (FLE) experience from Setup in Winter ’27. When this change occurs, users are redirected to the new FLE experience in the Shield app, which is available starting in Summer ’26. Your existing FLE policy and all related functionality are preserved while we roll out these UI enhancements.
- **[Increased Record Limit for Encryption Sync](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_encryption_limit.htm&release=262.0.0&type=5)**  
    You can now run self-service background encryption on objects containing up to 40 million records. The larger limit threshold means that you can expect fewer delays when syncing data to your active key.
- **[Encrypt Backup & Recover Next Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_backup_recover_next.htm&release=262.0.0&type=5)**  
    Backup data presents the same compliance and security risks as live data. Protect your data backups with Shield Platform Encryption for Backup & Recover Next. Encrypt backups with tenant-specific root keys that you control. These root keys secure and control the data encryption keys used to encrypt backups at rest. You can generate a root key in Setup, use Bring Your Own Key (BYOK) to upload a key, and rotate root keys.
- **[Field Limits for Analysis and Email Notification of Analyzer Results](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_field_limits_and_email_notifcation.htm&release=262.0.0&type=5)**  
    A 100-field limitation ensures your analysis jobs will complete successfully. We also send you an email when your analysis completes.
- **[Know How Fields for Analysis Are Divided Among Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_fields_for_analysis_by_object.htm&release=262.0.0&type=5)**  
    You now have better insight into how fields for analysis are divided among the objects in your org.