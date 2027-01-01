---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06e0335379749a07cbeb4e54685770eaa128987cd38c124561f30a69b9c1c610
title: What is Encrypted with Database Encryption?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what_de.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_de.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3f301dd549addba2af7e1ab1c69e02425ef523ad01aa18ec0006c412fcf7f88
description: Database Encryption encrypts the entire transactional database. All data stored within the database is encrypted to include standard and custom entities, all metadata, all setup configuration data, chatter posts, Einstein data, transaction logs, and storage catalogs.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What is Encrypted with Database Encryption?

Database Encryption encrypts the entire transactional database. All data stored within the database is encrypted to include standard and custom entities, all metadata, all setup configuration data, chatter posts, Einstein data, transaction logs, and storage catalogs.

With Database Encryption, every database transaction is encrypted, so all fields are encrypted implicitly. Not encrypted are files and attachments too large to be stored within the database, temporary event change files, and search indexes. Data 360 data resources are encrypted separately through Platform Encryption for Data 360.

Database Encryption uses a dedicated tenant secret.

#### See Also

- [Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_database_encryption.htm&language=en_US)