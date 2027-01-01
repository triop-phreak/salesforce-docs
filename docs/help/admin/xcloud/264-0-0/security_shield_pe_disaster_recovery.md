---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc450dc947bd6bac3515a495d826ad44042e6aa6b97f675c35742ffa7be8a2ba
title: Disaster Recovery and Key Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_disaster_recovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_disaster_recovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f68ff9fffc4abe957c09893436471925598e061f2b520f171e57bb7f655751b
description: You have control over the lifecycle of your encryption keys and tenant secrets. Salesforce provides several options for key material, including Salesforce-generated keys, Bring Your Own Key (BYOK), External Key Management (EKM), and the Cache-Only Key service. Salesforce strongly recommends that you regularly rotate your key material to align with security policies.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Disaster Recovery and Key Management

You have control over the lifecycle of your encryption keys and tenant secrets. Salesforce provides several options for key material, including Salesforce-generated keys, Bring Your Own Key (BYOK), External Key Management (EKM), and the Cache-Only Key service. Salesforce strongly recommends that you regularly rotate your key material to align with security policies.

Key rotation involves generating or uploading new key material, which becomes the active key for new data, while previous keys are archived for decrypting existing data. For data encrypted with Field-Level Encryption, you can synchronize existing data with the new active key. In contrast, Database Encryption does not have a self-service sync option; data is gradually re-encrypted over time as users edit it

For disaster recovery, it is crucial to have a strategy for backing up and archiving your keys and data. You are solely responsible for ensuring that your data and key material are backed up and stored in a safe place. If you destroy a key without a backup, all data encrypted with that key becomes permanently inaccessible. EKM keys, if disabled or deactivated on the external KMS, will also render the associated Salesforce data inaccessible once the key is flushed from the cache.

#### See Also

- [Rotate Your Encryption Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_rotate_keys.htm&language=en_US)
- [Back Up Your Tenant Secrets](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_import_export_keys.htm&language=en_US)