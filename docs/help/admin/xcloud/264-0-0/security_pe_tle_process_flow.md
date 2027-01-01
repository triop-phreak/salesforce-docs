---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84d1820c8e959d96c6b6b16f2def3f75a614fc58e8f8dda02da092a3bb7c59fc
title: Database Encryption Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_process_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_process_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d661540ba6e5c8e2a05dddf3b2d47e1de4ba45da9e5673cd62d18c261d7d114
description: Salesforce's Database Encryption operates at the fragment level, encrypting and decrypting data in chunks, typically 64KB or smaller.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Database Encryption Process

Salesforce's Database Encryption operates at the fragment level, encrypting and decrypting data in chunks, typically 64KB or smaller.

## Encryption Process

When a user saves data, if Database Encryption is active, the database encryption service attempts to retrieve the necessary encryption keys from its encrypted key cache. If the key is not in the cache, the service requests the database tenant secret from the regional Key Management System (KMS). Data transfer between the KMS and the encryption service is secured by the mutual TLS (mTLS) protocol, using a regularly rotated certificate. The retrieved tenant secret is then stored in the encrypted key cache.

Once a database fragment is ready to be written, the encryption service generates a unique per-fragment salt. This salt, along with the database tenant secret, is fed into a Key Derivation Function (KDF) to derive a unique Data Encryption Key (DEK) for that specific fragment. The entire fragment is then encrypted using OpenSSL AESGCM-256. The per-fragment salt and an identifier for the key material used are saved alongside the encrypted fragment in the database.

## Decryption Process

When an authenticated user requests encrypted data, the database encryption service retrieves the relevant encrypted database fragments, along with their associated per-fragment salt and a reference to the tenant secret used during encryption. The service first checks its key cache for the matching DEK. If not found, it requests the database tenant secret from the regional KMS (again, secured by mTLS), and stores it in the cache. The database then uses the retrieved tenant secret and the per-fragment salt in the KDF to derive the correct DEK. Finally, the data is decrypted and returned to the user.