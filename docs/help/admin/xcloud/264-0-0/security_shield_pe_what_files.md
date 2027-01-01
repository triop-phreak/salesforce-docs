---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c31a9a6d3b05c74a0f8af3b80637acac7bbd8fe03e435baec59759efc14ac0
title: What is Encrypted with Files and Attachments Encryption?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98baf6f969ca69574406a018782598b4b00d1b657f02fb523f3f893adaefa076
description: Shield Platform Encyrption encrypt all files and attachments uploaded into Salesforce. The body of each file is ecrypted. If you have enabled Database Encryption, files and attachments smaller than 32K in size are stored directly within the transactional database and are under its encryption protection. Larger files are always stored as encrypted binary objects in a separate content store.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What is Encrypted with Files and Attachments Encryption?

Shield Platform Encyrption encrypt all files and attachments uploaded into Salesforce. The body of each file is ecrypted. If you have enabled Database Encryption, files and attachments smaller than 32K in size are stored directly within the transactional database and are under its encryption protection. Larger files are always stored as encrypted binary objects in a separate content store.

Files and Attachments Encryption shares the tenant secret used for Fields (Probabilistic) and Chatter.

#### See Also

- [Files and Attachments](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview_files.htm&language=en_US)