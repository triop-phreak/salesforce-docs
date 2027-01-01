---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8bdc2089819ce8b0ff6d979ca7bf4fb1201bcfc357f6696d49c74a891906f9b
title: Review Encryption at Rest - Shield Platform Encryption (Add-On)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_encryption_at_rest_shield_platform_encryption_add_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_encryption_at_rest_shield_platform_encryption_add_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d2eb2c4f1bfe9035e0fa474da7dc416026c52524321a567cc0c551ed89ef40b
description: Salesforce Shield Platform Encryption is the add-on security feature of Salesforce that encrypts sensitive data at rest without breaking the features your team needs, like search and workflows.
products:
  - Security
release: "264"
---
# Review Encryption at Rest - Shield Platform Encryption (Add-On)

Salesforce Shield Platform Encryption is the add-on security feature of Salesforce that encrypts sensitive data at rest without breaking the features your team needs, like search and workflows.

Shield Platform Encryption includes the following capability to encrypt your data at rest:

- AES 256-Bit Encryption: Uses the industry-standard Advanced Encryption Standard with 256-bit keys.
- Flexible Key Management:
    - Salesforce-Generated: Let Salesforce handle the key lifecycle.
    - Bring Your Own Key (BYOK): You generate and manage your own "tenant secrets" outside Salesforce.
    - Cache-Only Keys: Your keys are stored in your own external Key Management System (KMS) and are only briefly "cached" in Salesforce memory when needed, never hitting the disk.
- Two Encryption Schemes:
    - Probabilistic Scheme
    - Deterministic Scheme
- Broad Coverage: Unlike "Classic" encryption (which only handles a few custom fields), Shield can encrypt Standard Fields (like Name or Phone), Custom Fields, Files, Attachments, and even Search Indexes.

When configured, Shield Platform Encryption addresses the risk of data exposure at rest, protecting sensitive information from unauthorized access at the database and infrastructure levels rather than just the application level. By encrypting data as it is written to disk, it mitigates the "insider threat" of backend users or service providers viewing raw data, while also fulfilling stringent regulatory compliance requirements (such as HIPAA, GDPR, and FINRA) that demand proof of data custody. Furthermore, it addresses data sovereignty risks by allowing companies to maintain exclusive control over their encryption keys, making sure that even in a multi-tenant cloud environment, their most critical PII remains unreadable to anyone without the specific tenant-secret-derived key.

- **[Shield Platform Encryption (Add-On) Encryption Policy - Salesforce Managed Keys](https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_salesforce_managed_keys.htm&release=264.0.0&type=5)**  
    Enable Tenant Secrets and rotate periodically.
- **[Shield Platform Encryption (Add-On) Encryption Policy - Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_database_encryption.htm&release=264.0.0&type=5)**  
    Enable Tenant Secrets and rotate periodically.
- **[Shield Platform Encryption (Add-On) Encryption Policy - Enable Encryption on Supported Features](https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_enable_encryption_on_supported_features.htm&release=264.0.0&type=5)**  
    Enable encryption in the supported features.
- **[Shield Platform Encryption (Add-On) Encryption Policy - Manage Data 360 Keys](https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_manage_data_360_keys.htm&release=264.0.0&type=5)**  
    Enable Data 360 encryption and manage the keys.
- **[Shield Platform Encryption (Add-On) Encryption Policy - Restrict Access to Encryption Policy Settings](https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_restrict_access_to_encryption_policy_settings.htm&release=264.0.0&type=5)**  
    Periodic review of encryption-related permissions.
- **[Shield Platform Encryption (Add-On) Encryption Policy - Enable Opt Out Key Derivation and BYOK](https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_enable_opt_out_key_derivation_and_byok.htm&release=264.0.0&type=5)**  
    Using Bring Your Own Key (BYOK) feature as final data encryption key to encrypt sensitive data.