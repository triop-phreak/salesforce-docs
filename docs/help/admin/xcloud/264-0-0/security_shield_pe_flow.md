---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d2d6ecfa5288f83d1a75bea3308de545503a377332aef360ed5d5303ef24a2b
title: Shield Platform Encryption Process Flow for Application Tier Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45257732d1aae8808dc02f4e929f7bece8459af4cae7a61b7f49701b5ae33607
description: Before data is encrypted, a Salesforce administrator must enable encryption and generate or supply key material. For the each field, file, attachment, and data element on which encryption is enabled in the application tier, the corresponding metadata in the UDD is updated to reflect the new encryption setting.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Shield Platform Encryption Process Flow for Application Tier Encryption

Before data is encrypted, a Salesforce administrator must enable encryption and generate or supply key material. For the each field, file, attachment, and data element on which encryption is enabled in the application tier, the corresponding metadata in the UDD is updated to reflect the new encryption setting.

![Encryption process flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-product/images/platform_encryption_flow.png)

1. When a user saves encrypted data, the runtime engine determines from metadata whether the field, file, attachment, or data element must be encrypted before storing it in the database.
2. If the decision is to encrypt, the encryption service checks for the matching data encryption key in the encrypted key cache.
3. The encryption service determines if the key exists.
    1. If yes, the encryption service retrieves the key.
    2. If no, the service sends a derivation request to the regional Shield KMS and returns it to the encryption service running on the Lightning Platform. Data moving between the regional Shield KMS and the encryption service is encrypted by the TLS protocol, which uses a certificate signed by a dedicated Salesforce authority. This certificate’s private key is stored by the regional Shield KMS and the encryption service in an encrypted form. The certificate’s public and private keys are rotated regularly.
4. After retrieving or deriving the key, the encryption service generates a random IV and encrypts the data by using JCE’s AES-256 implementation.
5. The ciphertext is saved in the database or file storage. The IV and corresponding ID of the key material used to derive the data encryption key are saved in the database.