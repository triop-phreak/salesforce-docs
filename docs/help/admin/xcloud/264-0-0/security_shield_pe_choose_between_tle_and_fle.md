---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2ae1155ed0763b162080ce839f4357a2d7f31a1cd10b4d4f6b78283bdc7978
title: Application Tier and Data Tier Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_choose_between_tle_and_fle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_choose_between_tle_and_fle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8461e401a68a6d17dada5e0f59561d32d262755b265b2d08bc426cf12520af4
description: Application tier encryption refers to encryption for specific Salesforce features, such as Field-Level Encryption, Chatter, Event Bus Data, and CRM Analytics data. The at-rest data for each features is encrypted using a feature-specific data encryption key (DEK). Encryption at the Data tier refers to encryption at the underlying data level, such as with Database Encryption. It covers everything in the transactional database, regardless of which feature makes use of the data.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Application Tier and Data Tier Encryption

Application tier encryption refers to encryption for specific Salesforce features, such as Field-Level Encryption, Chatter, Event Bus Data, and CRM Analytics data. The at-rest data for each features is encrypted using a feature-specific data encryption key (DEK). Encryption at the Data tier refers to encryption at the underlying data level, such as with Database Encryption. It covers everything in the transactional database, regardless of which feature makes use of the data.

Application tier encryption happens before data tier encryption. So when Database Encryption is enabled, any feature-specifc encryption that is enabled benefits from two encryptions. This redundant encryption has no effect on performance.

## Database Encryption vs FLE

In this guide, we focus on FLE as the representative application tier feature. To learn more about the other application tier products, refer to [What You Can Encrypt](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&type=5&language=en_US) in Help.

Database Encryption and Field-Level Encryption are different features, and each has different advantages and limitations.

- To benefit from Database Encryption, your org must be in Hyperforce.
- Application tier encryption supports Salesforce-generated keys, Bring Your Own Key (BYOK), Cache-only keys, and External Key Management (EKM) options.
- Database Encryption supports Salesforce-generated keys and BYOK.
- Application tier encryption provides the ability to archive and destroy keys.
- Database Encryption supports key archiving.
- Application tier encryption provides the ability to synchronize all of your encrypted data with the most recent encryption key by hand. Database Encryption doesn’t.
- Database Encryption provides full filtering, querying, searching, and sorting of the data that it encrypts.
- Field-Level Encryption—the feature that enables you to exercise fine-grain control over record data—has some restrictions on filtering, querying, searching, and sorting.

#### See Also

- [Special Database Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_special_tle_considerations.htm&language=en_US)