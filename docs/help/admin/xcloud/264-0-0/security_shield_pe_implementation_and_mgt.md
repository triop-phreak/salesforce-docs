---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6add851a5194cb6f9b1418e501477faa37a2250431d8fc07503046283c76ad
title: Implementation and Ongoing Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_implementation_and_mgt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_implementation_and_mgt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5faf41bf47819b70f21a7c58beeac8ab9f8494e427b868738fc5c9a6d59ff9aa
description: As with any enterprise-wide activity, you should assess the preparations and repercussions of implementing Shield Platform Encryption prior to enabling it. Thorough planning, feature selection, and planning increase the likelihood of a smooth adoption.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Implementation and Ongoing Management

As with any enterprise-wide activity, you should assess the preparations and repercussions of implementing Shield Platform Encryption prior to enabling it. Thorough planning, feature selection, and planning increase the likelihood of a smooth adoption.

Performance testing, user testing, compliance reviews, auditing and disaster recovery are all things you should consider as part of your overall encryption strategy.

- **[Before You Encrypt](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_prep.htm&release=264.0.0&type=5)**  
    Before you encrypt data in Salesforce, or in any cloud service, first make sure that you’re matching the right security solution to the type of threats that you face.
- **[Moving to Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_moving_to_shield.htm&release=264.0.0&type=5)**  
    The process of onboarding to Shield Platform Encryption requires a methodical, phase-based approach, as encryption applies to different data stores using distinct keys. The initial steps involve determining your encryption scope, classifying sensitive data, and setting up the foundational encryption policies. We recommend you make use of developer orgs and production sandboxes before rolling out any of the Shield Platform Encryption features.
- **[Performance Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_performance_considerations.htm&release=264.0.0&type=5)**  
    Encrypting data with Shield Platform Encryption has minimal impact on the day-to-day performance of Salesforce for users. Salesforce recommends testing Shield Platform Encryption in a full copy sandbox under real-world conditions before enabling it in a production org.
- **[Encryption Monitoring And Backup](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_monitoring_and_backup.htm&release=264.0.0&type=5)**  
    Along with the many encryption options that we provide with Shield Platform Encryption, we also make it easy to review the state of your encryption landscape. We also provide a facility to bulk encrypt data when you start using a new encryption feature, or after you have rotated an encryption key.
- **[Disaster Recovery and Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_disaster_recovery.htm&release=264.0.0&type=5)**  
    You have control over the lifecycle of your encryption keys and tenant secrets. Salesforce provides several options for key material, including Salesforce-generated keys, Bring Your Own Key (BYOK), External Key Management (EKM), and the Cache-Only Key service. Salesforce strongly recommends that you regularly rotate your key material to align with security policies.