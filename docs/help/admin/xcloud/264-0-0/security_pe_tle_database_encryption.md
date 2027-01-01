---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb7980e3bac9bc47d02c17af3c99b2da1c8fcdee8474b1248b4df186e2d301fd
title: Learn About Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_database_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_database_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c266aecef2358d4a38edbc69c5199979244caa4d33c6c03f3b0f63a0e6eb04
description: Database Encryption is available to all Hyperforce customers with a Shield or Shield Platform Encryption license. You can encrypt most of your data without impeding filtering, sorting, or impeding the many Salesforce features that rely on sorting and filtering. Because most of your data is encrypted by default with a tenant-specific key, Database Encryption helps you meet your compliance and regulatory requirements with minimal effort.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Database Encryption

Database Encryption is available to all Hyperforce customers with a Shield or Shield Platform Encryption license. You can encrypt most of your data without impeding filtering, sorting, or impeding the many Salesforce features that rely on sorting and filtering. Because most of your data is encrypted by default with a tenant-specific key, Database Encryption helps you meet your compliance and regulatory requirements with minimal effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

Shield Platform Encryption offers field-level encryption (FLE) at the app tier before storing data in the database. However, FLE has known limitations depending on the encryption scheme you choose. While deterministic encryption for FLE allows for operations like sorting, filtering (for exact matches), and grouping on encrypted data, probabilistic encryption generally restricts these operations. These limitations, especially for probabilistic encryption, can sometimes be less than optimal compared to operations on unencrypted data or on data encrypted solely with Database Encryption.

Use Database Encryption on its own, or in conjunction with other Shield Platform Encryption features that use their own key material, such as FLE, Search Index Encryption, Chatter encryption, and more. When you use these features together, Database Encryption is applied after the feature encryption.

#### See Also

- [Turn On Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&release=264.0.0&type=5 "You can choose to implement the broadest protection of your data by encrypting the entire transactional database. With database encryption, all data in the transactional database is encrypted at the data tier level.")