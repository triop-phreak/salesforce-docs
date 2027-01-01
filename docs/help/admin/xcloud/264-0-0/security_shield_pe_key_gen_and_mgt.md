---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de2347add5de55ab1b1f159cf5a41a0fad59a31f2bca21c360919d207611a5d1
title: Key Generation and Management Architecture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_key_gen_and_mgt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_key_gen_and_mgt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c74aad695e310eacaea24fd3fe034efc30d3af10ea4a2bfc8e0b71f5b4b9442
description: We use traceable and secure methods for creating key material. This section explores the architecture behind Salesforce's key generation and management, emphasizing the security of encryption keys. It details how Salesforce uses highly secure and traceable processes, including a Hardware Security Module (HSM) and a Key Escrow Server, to generate and manage cryptographic key material.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Key Generation and Management Architecture

We use traceable and secure methods for creating key material. This section explores the architecture behind Salesforce's key generation and management, emphasizing the security of encryption keys. It details how Salesforce uses highly secure and traceable processes, including a Hardware Security Module (HSM) and a Key Escrow Server, to generate and manage cryptographic key material.

The content also explains how Data Encryption Keys (DEKs) are derived from securely wrapped and stored secrets, ensuring they are never persisted in a composite form. Furthermore, it introduces the concept of root key wrapping, a method used by some features to enable customer-controlled key generation and wrapping. Finally, it highlights the flexibility offered to customers, allowing them to manage their own keys through options like frequent key rotation.

- **[Secure Secret Material Generation via HSM and Primary Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_secure_material_gen.htm&release=264.0.0&type=5)**  
    Your data may be encrypted, but unless your encryption keys are generated and stored securely, your data is still vulnerable. Salesforce uses a highly secure and traceable process for generating its primary keys and your tenant secrets. New primary keys are generated regularly, and all key material is securely stored in key management servers.
- **[Data Encryption Key Derivation](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_derive.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption uses the Shield Key Management Service to derive DEKs for encrypting customer data at rest. DEKs are derived from partial key secrets that are securely wrapped and stored in the Shield KMS. Key derivation ensures that the derived keys are never persisted in their composite forms, and it enables customers to control the key lifecycle.
- **[Root Key Wrapping](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_root_key_wrapping.htm&release=264.0.0&type=5)**  
    Some of the Shield Platform Encryption features, like Search Index Encryption, make use of a customer controlled root key for DEK wrapping.