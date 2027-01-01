---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1463653a7c7f69ae918857c9fdcd9b96a6cc3555949e2616fa7cf0382dd3ff9
title: Bring Your Own Key (BYOK) for Recover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_recover_byok_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byok_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ecda7ff838aafeb11e73c3cb1c61cac65b5f84759e46bd0288b03db0589a714
description: Bring Your Own Key (BYOK) gives you more control over your encryption keys. You can create your own encryption keys to encrypt your cloud data. Your data will be encrypted using these keys, not derivative or composite keys. Encrypted, dedicated data tenancy helps you meet advanced security requirements. Schedule key rotation, or rotate keys on demand. If needed, you can also immediately revoke keys.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Bring Your Own Key (BYOK) for Recover

Bring Your Own Key (BYOK) gives you more control over your encryption keys. You can create your own encryption keys to encrypt your cloud data. Your data will be encrypted using these keys, not derivative or composite keys. Encrypted, dedicated data tenancy helps you meet advanced security requirements. Schedule key rotation, or rotate keys on demand. If needed, you can also immediately revoke keys.

Today’s enterprises bear higher data protection liability and business risk than ever before. Increasingly, stricter and more comprehensive enterprise security policies are required to protect organizational assets and privacy. With that, data encryption procedures must keep pace with fast-moving business strategies and security requirements. For many organizations, maintaining a comprehensive encryption key management system is essential for protecting data in the cloud.

BYOK allows organizations to meet increased security requirements and to use and keep safe their own data encryption keys.

BYOK is an extremely powerful ability and can play a critical role within an organization’s data protection strategy. Access to the administration of these additional controls is limited to your organization’s Account Owner.

BYOK enables additional information-security controls over the encryption keys that are used to encrypt customer data.

When BYOK is enabled and a master encryption key is set, account data is moved to a dedicated volume/bucket that is encrypted at rest with your customer-provided master encryption key.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important

Once BYOK is enabled, it can't be disabled.

You can later archive that key and replace it with another master encryption key. When a new master encryption key is provided, a new dedicated volume/bucket will be created and the data re-encrypted with the new master encryption key. Active master encryption keys can also be revoked, resulting in immediate inaccessibility to the underlying data.

![Own Backup secure data management architecture diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/backup_restore_o_byok.png)

- **[Set Up and Manage Bring Your Own Key for Recover (AWS)](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byok_aws.htm&release=264.0.0&type=5)**  
    Set up, manage, and migrate Bring Your Own Key (BYOK) for enhanced data security in an AWS region.
- **[Set Up and Manage Bring Your Own Key for Recover (Azure)](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byok_azure.htm&release=264.0.0&type=5)**  
    Set up, manage, and migrate Bring Your Own Key (BYOK) for enhanced data security in an Azure region.
- **[Bring Your Own Key Management Service for Recover](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byokms.htm&release=264.0.0&type=5)**  
    Encrypting the S3 bucket used to store your data using your AWS Key Management Service (KMS) gives you sole access and management capabilities of the key used to encrypt the bucket. BYOKMS enhances Bring Your Own Key (BYOK) activities. Backups are stored in AWS Simple Storage Service (S3) with a separate S3 bucket for each customer.
- **[Bring Your Own Key Vault for Backup & Recover](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byokv.htm&release=264.0.0&type=5)**  
    Install the enterprise application to store your data using your Azure Key Vault. This gives you sole access and management capabilities of the key used to encrypt the storage account where your data is stored. Bring Your Own Key Vault (BYOKV) is an enhancement to Bring Your Own Key (BYOK).