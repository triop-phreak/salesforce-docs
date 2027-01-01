---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1221eda486e4ce312cffffa132e5a05cb088d6f1ad7e334a2336134de04faad8
title: Storing Encrypted Payloads for Application Tier Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_storing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_storing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8f093d9aefd2d831d021b69e3bfd83b4367282767eeae30a78a03f4edc15dea
description: For FLE and other application tier features, encrypted data is stored in the database with its metadata.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Storing Encrypted Payloads for Application Tier Encryption

For FLE and other application tier features, encrypted data is stored in the database with its metadata.

The metadata includes:

- A bit that, when set, indicates the field contains ciphertext
- The ID of the customer’s key material used to derive the matching encryption key
- A random or static 128-bit IV

The key material’s ID is used to locate the key value and creation date. These values are stored in a Salesforce object called [TenantSecret](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_tenantsecret.htm). When a user accesses or saves encrypted data, the encryption service sends a request to the regional Shield KMS. The regional Shield KMS then uses the customer’s key material and corresponding KDF seed, identified by the key material’s generation or upload date, to derive a DEK. The random IV is used with the encryption key to non-deterministically encrypt the data.