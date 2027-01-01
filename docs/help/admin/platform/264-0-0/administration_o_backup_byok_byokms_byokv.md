---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa04cd585231ca206c2a7af93d808df6cbf4cb1f653dabc8304af7b10d388161
title: Bring Your Own Key (BYOK, BYOKMS and BYOKV) for Backup & Recover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_byok_byokms_byokv.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_byok_byokms_byokv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 894dd949a2d6a9988d5ce6161bf27723978e122ced7fee71484e8893472fa06b
description: Understand the differences between Bring Your Own Key (BYOK), Bring Your Own Key Management Service (BYOKMS) and Bring Your Own Key Vault (BYOKV) for Backup & Recover.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Bring Your Own Key (BYOK, BYOKMS and BYOKV) for Backup & Recover

Understand the differences between Bring Your Own Key (BYOK), Bring Your Own Key Management Service (BYOKMS) and Bring Your Own Key Vault (BYOKV) for Backup & Recover.

For Own customers without Bring Your Own Key (BYOK), Bring Your Own Key Management System (BYOKMS), or Bring Your Own Key Vault (BYOKV) enabled, their backup data is stored within Own's own S3 Bucket or Azure storage account. For S3, each tenant has their own entity within the bucket, separated from other entities. For Azure, each organization has their own container within the storage account, separated from other containers. These are encrypted with Own’s encrypted key.

Bring Your Own Key (BYOK) for Backup & Recover allows customers to create their own encryption keys to add an additional layer of security to their data. Once BYOK is enabled and an encryption key is activated and added to a Recover service, their data is moved to a dedicated bucket/storage account encrypted at rest with the key. Once the data is copied over, the original client entity in the Own S3 bucket/Azure storage account is deleted. Once completed, the customer’s data is officially only accessible with their own encryption key.

Backups and other jobs are not impaired during this process.

The process of moving data from the Own storage to the customer encrypted storage takes time, depending on the amount of existing data. Until the migration is complete, the data still exists within the Own storage, where it is encrypted with Own’s key.

## Key Rotation

Customers can later archive their key and replace it with another encryption key. When a new encryption key is provided, the client S3 bucket/Azure storage account is redirected to the new encryption key.

For customers using BYOK, they upload their wrapped encryption key to Own and the S3 bucket/Azure storage account is redirected to the new key.

For customers using BYOKMS and BYOKV, rotating their key automatically redirects their S3 bucket.

BYOKMS customers can also rotate their KMS, which would involve uploading new key ID and key alias ARNs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important For BYOKMS and BYOKV, deleting archived keys will result in loss of access to data.

## Key Revocation

Active encryption keys can also be revoked, resulting in immediate inaccessibility to the underlying data.

BYOK customers can revoke their key through the Own application, while BYOKMS customers can revoke their key through their own KMS.

## Bring Your Own Key (BYOK)

With Bring Your Own Key (BYOK) the customer provides Own with their encryption key for use encrypting their own data.

The customer is provided with Own’s Public Key which is used to wrap the customer’s encryption key before uploading it to Own. This allows the customer to provide Own their key without exposing it.

Rotating their key requires repeating the process of wrapping the key and uploading it to Own.

To generate and wrap an encryption key, see:

- For AWS: [Generating an Encrypted Encapsulated Key and Key Hash](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byok_aws.htm&release=264.0.0&type=5 "Set up, manage, and migrate Bring Your Own Key (BYOK) for enhanced data security in an AWS region.")
- For Azure: [Generating an Encrypted Key and Passphrase](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byok_azure.htm&release=264.0.0&type=5 "Set up, manage, and migrate Bring Your Own Key (BYOK) for enhanced data security in an Azure region.")

## Bring Your Own Key Management Service (BYOKMS)

With Bring Your Own Key Management Service (BYOKMS) the customer manages their keys within their own key management service, only providing Own with a key ID and an alias to encrypt their data. These allow Own to create a bucket encrypted with the key without sending the actual key to Own, providing access to it, or exposing it.

Own cannot be responsible for weak keys, keys generated on a compromised machine, or keys moved through insecure media - all of which weaken the security of the stored data.

## Bring Your Own Key Vault (BYOKV)

With Bring Your Own Key Vault (BYOKV) the customer manages their keys within their own Azure Key Vault. By installing the Own Enterprise application in their Azure account and assigning their key a role assignment to the application, Own can create a storage account encrypted with the key without sending the actual key to Own, providing access to it, or exposing it.

- **[Bring Your Own Key (BYOK) for Recover](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_recover_byok_overview.htm&release=264.0.0&type=5)**  
    Bring Your Own Key (BYOK) gives you more control over your encryption keys. You can create your own encryption keys to encrypt your cloud data. Your data will be encrypted using these keys, not derivative or composite keys. Encrypted, dedicated data tenancy helps you meet advanced security requirements. Schedule key rotation, or rotate keys on demand. If needed, you can also immediately revoke keys.