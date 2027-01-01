---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47b8284c22db62535f5359daafbee944e282e332a2a2fd8c415822e7e849f0ff
title: Securing Your Data with Salesforce Shield
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_shield_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_shield_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50cd96a02f71d6803d4a817d0c49a0ed05f98519862062224407d6f1148ee9c9
description: Salesforce Shield—a set of security tools that helps you protect data at rest, monitor usage, and prevent malicious activity—is fully supported. If you implement Shield, remember these considerations when securing your confidential client data using Platform Encryption, event monitoring, and Field Audit Trail.
products:
  - Financial Services
release: "264"
---
# Securing Your Data with Salesforce Shield

Salesforce Shield—a set of security tools that helps you protect data at rest, monitor usage, and prevent malicious activity—is fully supported. If you implement Shield, remember these considerations when securing your confidential client data using Platform Encryption, event monitoring, and Field Audit Trail.

We strongly recommend that you first review the Salesforce online help to understand how the Salesforce Shield security tools work. Use that information along with these important considerations when implementing security for Financial Services Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Financial Services Cloud doesn’t support Classic Encryption, for example, for data masking in components. To know more about the differences between Classic Encryption and Salesforce Shield, see [What’s the Difference Between Classic Encryption and Shield Platform Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

- **[Considerations for Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_shield_pe_considerations.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. The data you select is encrypted at rest, to help your firm confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data. All Financial Services Cloud objects and fields are fully compliant with Shield Platform Encryption, excluding the restrictions in Financial Services Cloud Availability and Limitations.
- **[Considerations for Monitoring User Activity with Event Log Files](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_shield_elf_considerations.htm&release=264.0.0&type=5)**  
    Event log files contain the granular details of user activity. Information about these user activities, known as events, let you swiftly identify abnormal behavior and safeguard data. Refer to these considerations when retrieving event log files that are stored in the EventLogFile API object.