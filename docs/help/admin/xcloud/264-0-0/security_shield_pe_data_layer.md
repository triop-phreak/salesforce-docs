---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 434f056f2eddce6af55637e7635d81bb301757ec7ff22e018d870dbe58e3de91
title: Database Encryption Happens in the Data Tier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_data_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_data_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 327361496d0f8b83b943f00fe27c144e3cb7669e13aad47c36482ef4ec8eacb7
description: The Lightning Platform’s foundation for Database Encryption is a fragment-driven architecture that supports multitenant transactional operations. It encrypts within the data tier.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Database Encryption Happens in the Data Tier

The Lightning Platform’s foundation for Database Encryption is a fragment-driven architecture that supports multitenant transactional operations. It encrypts within the data tier.

Unlike FLE and the other features which are encrypted in the application tier, Database Encryption is applied at the transactional data tier. It encrypts all data in the transactional database without impeding filtering, sorting, or interfering with the many Salesforce features that rely on those actions. All transactional data, including standard fields, custom fields, custom metadata, and apex data is encrypted.

## Cryptographic Library and Algorithms

For Database Encryption, Shield Platform Encryption uses the JCE to encrypt and decrypt data. Specifically, Shield Platform Encryption uses the AES- 256 in GCM mode with a random IV.

Like encryption at the field level, the secure key materials for Database Encryption are retrieved from the regional KMS. With Database Encryption, the encryption services reside within the transactional database and apply encryption at the database fragment level. That is, the smallest unit of encryption for Database Encryption is a database fragment, typically 64 KB or smaller.