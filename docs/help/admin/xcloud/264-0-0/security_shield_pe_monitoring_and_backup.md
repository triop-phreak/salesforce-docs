---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd7901d369c7cbb091c30d61258885035ab44a1e06c881b9abcc8429d484d4e
title: Encryption Monitoring And Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_monitoring_and_backup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_monitoring_and_backup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c13d58b96173f471cbd6277b06ce48abea0097ddf3b7e8a48f230453811bb7f
description: Along with the many encryption options that we provide with Shield Platform Encryption, we also make it easy to review the state of your encryption landscape. We also provide a facility to bulk encrypt data when you start using a new encryption feature, or after you have rotated an encryption key.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Encryption Monitoring And Backup

Along with the many encryption options that we provide with Shield Platform Encryption, we also make it easy to review the state of your encryption landscape. We also provide a facility to bulk encrypt data when you start using a new encryption feature, or after you have rotated an encryption key.

The Encryption Statistics page is a central tool for managing Shield Platform Encryption. It provides a comprehensive overview of your encrypted data, which helps you with key rotation and management tasks. You can use the page to see how much of your data is encrypted by the active key, which is crucial for determining if a data synchronization is needed. This page presents data in three main views: summary cards for bulk-encrypted databases like Database Encryption, a field-level encryption summary that shows statistics for individual objects, and an encryption detail view that provides granular information on fields and historical data.

Background Encryption Service helps keep your data aligned with the most recent encryption policies and keys. You can perform self-service synchronization for most standard and custom fields, the Attachment—Content Body field, and changes to field history and feed tracking directly from the Encryption Statistics and Data Sync page in Setup. This process can be run once every seven days and is ideal for keeping data encrypted with the most up-to-date key material. However, if your data requires synchronization for types not supported by the self-service tool, you must contact Salesforce Customer Support for assistance.

#### See Also

- [Get Statistics About Your Encryption Coverage](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats.htm&language=en_US)
- [Background Encryption Service](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&language=en_US)