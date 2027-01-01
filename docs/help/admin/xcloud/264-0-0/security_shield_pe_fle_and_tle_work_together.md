---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bd8bb295edffc1a6f55857dd8434e40b02bf559c349579c0718f7797bebe1de
title: Application Tier Encryption and Database Encryption Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_fle_and_tle_work_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_fle_and_tle_work_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6350b376a0446fb391c6be7d262ae099b26a789e6b75b25dd2a01024dcb9e9ef
description: Even if you’re using Database Encryption, you can still use application tier encryption like FLE on as required for security and compliance.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Application Tier Encryption and Database Encryption Work Together

Even if you’re using Database Encryption, you can still use application tier encryption like FLE on as required for security and compliance.

Features like FLE happen at the application tier, and Database Encryption happens at the data tier. As a result, when a user saves data, the data configured for encryption at the application tier are encrypted first. When control passes to the database layer, the database fragment that contains the encrypted data is encrypted by Database Encryption. So, when Database Encryption is enabled, application tier data configured for encryption is encrypted twice.

Though used at the same time, the encryption processes are completely separate. The data encryption keys are derived from different key material.

To learn how using more than one encryption type affects another, refer to [Onboard to Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_to_shield_pe.htm&language=en_US) in Salesforce Help.