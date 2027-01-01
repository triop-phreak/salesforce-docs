---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c3bb3be53734bea6e85a1884c1afd28fa358a36c193beb1056064f25a2f1bbe
title: What is Encrypted with Field-Level Encryption?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what_fle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_fle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33041ca37b58f89cdda9de2f777963854b134ebc4eb50510476b9e8e8b39dba1
description: In contrast to Classic Encryption, which uses a custom field type in the Salesforce data model, Shield Platform Field-Level Encryption makes more fields, files, and data elements available for encryption with every release.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What is Encrypted with Field-Level Encryption?

In contrast to Classic Encryption, which uses a custom field type in the Salesforce data model, Shield Platform Field-Level Encryption makes more fields, files, and data elements available for encryption with every release.

With FLE you can encrypt most standard and custom fields. You can encrypt fields using either a probabilistic or deterministic encryption scheme. Probabilistic is more secure, but there's a tradeoff for filtering and sorting with certain types of data. Deterministic is more flexible, but it is less secure, and if you use the case-insensitive variant, it creates an extra sorting field.

FLE (Probabilistic) shares the tenant secret used for Files and Attachments Encryption and Chatter.

FLE (Deterministic) uses a dedicated tenant secret.

For the complete list of fields that you can encrypt with Shield Platform Encryption, see [What Can You Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&language=en_US) in Salesforce Help.

#### See Also

- [Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_fle_about.htm&language=en_US)