---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4f9accb865351bb5ac0cf1a1cfcdf6c3b01dd91cda097656320732b9bc1e61f
title: Set Up Your Encryption Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_encrypt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce3ba744fa4147080c54599a9951e7f0e27a26081e0d3613f45c7c42cd8aad62
description: An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Up Your Encryption Policy

An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

To provide Shield Platform Encryption for your org, contact your Salesforce account executive. They’ll help you provision the correct license so you can create key material and start encrypting data.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning Salesforce recommends testing Shield Platform Encryption in a sandbox org to confirm that your reports, dashboards, processes, and other operations work correctly.

- **[Shield Platform Encryption Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_best_practices.htm&release=264.0.0&type=5)**  
    Take the time to identify the most likely threats to your org. This process helps you distinguish data that needs encryption from data that doesn’t, so that you can encrypt only what you need to. Make sure that your tenant secret and keys are backed up, and be careful who you allow to manage your secrets and keys.
- **[Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_permissions.htm&release=264.0.0&type=5)**  
    Assign permissions to users according to their roles regarding encryption and key management. Some users need permission to select data for encryption, while other users require combinations of permissions to work with certificates or key material. Enable these permissions for user profiles just like you do for any other user permission.
- **[Generate and Manage Root Keys and Tenant Secrets](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_create_manage_ts.htm&release=264.0.0&type=5)**  
    Salesforce has multiple secret types that are used to encrypt different categories of data. You can generate root keys, data encryption keys, and tenant secrets right from Setup.
- **[Differences Between FLE and Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_diff_with_fle.htm&release=264.0.0&type=5)**  
    While Database Encryption supports most Salesforce features, there are some differences in what it supports and what FLE supports.
- **[Turn On Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&release=264.0.0&type=5)**  
    You can choose to implement the broadest protection of your data by encrypting the entire transactional database. With database encryption, all data in the transactional database is encrypted at the data tier level.
- **[Manage Field-Level Encryption from the Shield App](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_fle_from_shield_app.htm&release=264.0.0&type=5)**  
    Set up and maintain your Field-Level Encryption (FLE) policy from the Shield app. Assess the impact of encrypting fields, turn encryption on or off, and update your encryption schemes as needed.
- **[Manage Field-Level Encryption from Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5)**  
    Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.
- **[Encrypt New Files and Attachments](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_files_attachments.htm&release=264.0.0&type=5)**  
    For another layer of data protection, encrypt files and attachments. If Shield Platform Encryption is on, the body of each file or attachment is encrypted when it’s uploaded.
- **[Encrypt Archived Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_archive_enable.htm&release=264.0.0&type=5)**  
    When you turn on encryption for Archive in Setup, Salesforce creates a root key dedicated to your org’s data archives and begins encrypting your data.
- **[Encrypt Data Backups](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_enable.htm&release=264.0.0&type=5)**  
    You can encrypt data backups made with Backup & Recover Next. To encrypt data backups, turn on encryption for Backup & Recover. Salesforce creates a root key for you and begins encrypting your data.
- **[Encrypt Data in Chatter](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_chatter.htm&release=264.0.0&type=5)**  
    Enabling Shield Platform Encryption for Chatter adds an extra layer of security to the information that users share in Chatter. You can encrypt data at rest in feed posts and comments, questions and answers, link names and URLs, poll questions and choices, and content from your custom rich publisher apps.
- **[Encrypt Data 360 with Customer-Managed Root Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_pe_for_data_cloud.htm&release=264.0.0&type=5)**  
    By default, Salesforce encrypts all Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Platform Encryption for Data 360, you can generate and control a Data 360 root key in Salesforce. Your Data 360 root keys are specific to your org and secure the DEKs that encrypt and decrypt your data. In this way, you control the chain of keys that encrypt your data. If you want to generate or manage keys outside of Salesforce, you can also use Bring Your Own Key (BYOK) or Shield External Key Management (EKM).
- **[Encrypt Search Index Files with a Tenant Secret](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable.htm&release=264.0.0&type=5)**  
    In orgs that don't yet use the updated search index framework, use a tenant secret in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.
- **[Encrypt Search Index Files with a Root Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_seas.htm&release=264.0.0&type=5)**  
    In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.
- **[Encrypt CRM Analytics Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_analytics_enable.htm&release=264.0.0&type=5)**  
    To get started with CRM Analytics Encryption, generate a tenant secret with Shield Platform Encryption. After you generate a CRM Analytics tenant secret, CRM Analytics Encryption uses the Shield Platform Encryption key management architecture to encrypt your CRM Analytics data.
- **[Encrypt Event Bus Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_eventbus_enable.htm&release=264.0.0&type=5)**  
    To enable encryption of change data capture or platform event messages at rest, generate an event bus tenant secret and then enable encryption.
- **[Fix Compatibility and Configuration Problems](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_validation_errors.htm&release=264.0.0&type=5)**  
    When you select fields or files to encrypt with Shield Platform Encryption, Salesforce automatically checks for potential side effects. The validation service then warns you if any existing settings may pose a risk to data access or your normal use of Salesforce. You have some options for how to clear up these problems.
- **[Disable Encryption on Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_disable_encryption.htm&release=264.0.0&type=5)**  
    You can disable Shield Platform Encryption for fields, files, or both. You can turn field encryption on or off individually, but file encryption is all or nothing.

#### See Also

- [Strengthen Your Data’s Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&release=264.0.0&type=5 "Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.")