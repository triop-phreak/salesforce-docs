---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d85474bbbbfdccd23bc0c8406fd3fda1c130e577e919b827df48bb2fc143701f
title: External Key Management Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_ekm_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_ekm_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3c7fb84d113ec84fc786f898609d7814806d5a1384354351bae588e0577552d
description: For EKM, Shield Platform Encryption relies on the customer’s external KMS to generate and secure the DEKs used by the Shield Platform encryption service. These DEKs reside with the Shield Platform encrypted key cache in a wrapped state. When encryption or decryption operations are needed, the appropriate DEK is unwrapped by the external KMS. The customer key service then sends the unwrapped DEK securely back to the Shield Platform encryption service, which stores it in the Salesforce encrypted key cache. Encryption and decryption operations then use the cached DEKs.
products:
  - Security
  - Cross Cloud
release: "264"
---
# External Key Management Flow

For EKM, Shield Platform Encryption relies on the customer’s external KMS to generate and secure the DEKs used by the Shield Platform encryption service. These DEKs reside with the Shield Platform encrypted key cache in a wrapped state. When encryption or decryption operations are needed, the appropriate DEK is unwrapped by the external KMS. The customer key service then sends the unwrapped DEK securely back to the Shield Platform encryption service, which stores it in the Salesforce encrypted key cache. Encryption and decryption operations then use the cached DEKs.

The process begins when you create a root key in the customer KMS. You create a policy that gives Salesforce’s regional Shield KMS some important permissions.

- Permission to request the customer key service to generate and wrap a DEK by using the root key
- Permission to request the customer key service to unwrap the DEK by using the customer root key

You use this policy to create an EKM DEK in Setup. Then the Shield Platform encryption service requests the customer KMS to generate a DEK and wrap it by using the root key. The customer KMS creates a DEK, wraps it, and sends it to the Shield Platform encryption service over TLS. This copy is the only copy of the DEK that exists. Shield Platform Encryption stores the DEK wrapped by the root key in the database. Here’s the process, step by step.

1. The customer KMS admin creates a root key.
2. The Salesforce admin creates a key policy and copies it to the customer KMS.
3. With the policy in place, the Salesforce encryption service requests a DEK for local storage.
4. The customer KMS uses the root key to wrap the new DEK, which it sends back via TLS.
5. The encryption service stores the wrapped DEK in the Salesforce database.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-product/images/pe_ekm_flow_create_dek.png)

When the Shield Platform encryption service detects encryption operations that require the EKM DEK, it checks its encrypted key cache for it. If the unwrapped DEK isn’t present in the cache, the Shield Platform encryption service requests that the key service unwrap the DEK. The key service unwraps the DEK and sends it back to the Shield Platform encryption service over TLS. Then the Shield Platform encryption service adds the unwrapped key to the encrypted key cache.

1. A user accesses or saves encrypted data.
2. The Shield Platform encryption service gets the DEK from the TenantSecret table.
3. The encryption service sends the wrapped key to the customer KMS over a secure channel to be unwrapped.
4. The customer KMS uses the root key to unwrap the DEK and sends it back to the encryption service.
5. The encryption service stores the unwrapped key in the encrypted key cache for immediate use.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-product/images/pe_ekm_flow_unwrap_dek.png)

If the unwrapped DEK is present in the cache, the Shield Platform encryption service uses it for encryption and decryption of customer data.

Because EKM DEKs bypass the key-derivation process, they’re used to directly encrypt and decrypt your data.

The Shield KMS enhanced cache controls ensure that key material is stored securely while in the cache. The Shield KMS encrypts the fetched key material with an org-specific AES 256-bit cache encryption key and stores the encrypted key material in the cache for encrypt and decrypt operations. HSM-protected keys secure the cache encryption key in the cache, and the cache encryption key is rotated along with key lifecycle events such as key destruction and rotation. Once the encryption key is in the cache, encryption and decryption requests go through the encrypted key cache.

The enhanced cache controls provide a single source of truth for key material that’s used to encrypt and decrypt your data. Keys are unwrapped by the customer KMS and stored in the key cache until the DEK is revoked or rotated or until the cache is flushed. After the cache is flushed, the EKM service again fetches the DEK from your specified key service. The cache is flushed regularly every 72 hours. Certain Salesforce operations flush the cache, on average, every 24 hours. Destroying a DEK invalidates the corresponding DEK that’s stored in the cache.