---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0425a6c262ab47c2bae7d96ea7759cace7b910ce780d57a4f2369d02757aa889
title: Key Management for Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_key_management_for_tle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_key_management_for_tle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24ec902c11eae2f02e04541def7bdd0e567dc071a4f259a5933a6bc3076c7008
description: Database Encryption provides you with the ability to rotate your database tenant secret after it’s listed on the Key Management page. Deleting database tenant secrets isn’t permitted.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Key Management for Database Encryption

Database Encryption provides you with the ability to rotate your database tenant secret after it’s listed on the Key Management page. Deleting database tenant secrets isn’t permitted.

When you rotate your database tenant secret, all subsequent database encryption requests use the new database tenant secret to derive the per-fragment DEKs. The previous database tenant secrets are maintained for reading old data. Updates to data previously encrypted using DEKs derived with an older database tenant secret are done by using the new seed, so in a typical database, there’s a gradual migration of data encrypted with DEKs derived with the older seed to DEKs derived with the latest seed.

Along with your database tenant secret, one of the components of your final database encryption key is the salt for the database fragment or page being written. As a result, a relatively small amount of data is encrypted with an identical final database encryption key.

Currently, key rotation only affects new encryption operations. If you have a use case where you must re-encrypt your entire database, contact Salesforce support.