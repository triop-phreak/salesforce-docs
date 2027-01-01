---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c749ced2cc13d075bfe6604c9679563aa26a233086143824f72785222bd71d
title: Data Encryption Keys for Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_data_encryption_keys_for_tle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_data_encryption_keys_for_tle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aa8d633defe92fdee2474e2ba8e3d24e40728ce79a32c351f3f51e3325c4036
description: Similar to FLE, DEKs for Database Encryption are either generated or supplied by the customer.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Encryption Keys for Database Encryption

Similar to FLE, DEKs for Database Encryption are either generated or supplied by the customer.

The database tenant secret (generated or BYOK) is used as one part of the final derived DEK. The database tenant secret is used to derive the final tenant-specific per-fragment DEK that is used for encryption and decryption in the database. Having per-fragment keys mitigates the potential concerns with AES GCM and key overuse.

The parts that contribute to the derived key are:

- Your database tenant secret (Salesforce generated or BYOK)
- A per-data-fragment randomly generated 128-bit salt

These components are supplied to a key derivation function (KDF) to generate a different DEK for every database fragment. The key derivation function is based on openssl HKDF. Unlike FLE, where the derivation happens on a key derivation server, with Database Encryption, the derivation happens within the transactional database.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/images/icon_note.png)

Note Due to the nature of encryption within the database, there’s a delay before a new Database Encryption seed is used. [See Special Database Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_special_tle_considerations.htm&release=264.0.0&type=5 "Certain aspects of transactional databases require delays before keys are used and before data can be encrypted.") for more information.