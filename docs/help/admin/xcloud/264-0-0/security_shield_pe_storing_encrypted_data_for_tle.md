---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fefd0d1a5ff5733722f817c51690a416ff3015e5509369663d7915fc59dd863a
title: Storing Encrypted Data for Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_storing_encrypted_data_for_tle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_storing_encrypted_data_for_tle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95fc029a932db60780dc3dfcc460b36041161a83ad6af916dae97e1b3e3d702
description: For Database Encryption, encrypted data is stored in a database fragment along with the IV and database tenant secret key ID.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Storing Encrypted Data for Database Encryption

For Database Encryption, encrypted data is stored in a database fragment along with the IV and database tenant secret key ID.

The key material’s ID is used to locate the key value and creation date. These values are stored in a Salesforce object called [TenantSecret](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_tenantsecret.htm). When a user accesses or saves encrypted data, the database encryption service retrieves the fragment and then uses the key ID to get the appropriate secret from the encrypted key cache.