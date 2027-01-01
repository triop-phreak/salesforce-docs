---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7bf1b51ca777de03b6ab08f15f2351ec1e54530cb790df3409805acc8652418
title: Why Encrypt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_why.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_why.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b4b6d42532fd2f1d2a32048abba01246defb67c3ee22e3aa1160f6d7d61efd
description: Security and trust are major factors in every company’s evaluation of public cloud services. Salesforce customers choose which business functions to run on the Salesforce Platform, which applications they can build to extend those functions, and what data they must store to enable those functions.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Why Encrypt

Security and trust are major factors in every company’s evaluation of public cloud services. Salesforce customers choose which business functions to run on the Salesforce Platform, which applications they can build to extend those functions, and what data they must store to enable those functions.

The [2024 ITRC Data Breach Report](https://www.idtheftcenter.org/publication/2024-data-breach-report/) counted 3,158 confirmed compromises worldwide in 2023. In addition, the report estimates over 1.3 billion victim notices sent in the same year. Compromises involving sensitive personal information remained the most common type of breach in 2024.

Customers increasingly use the Salesforce Platform to build applications that require personally identifiable information (PII) and other sensitive, confidential, or proprietary data. Standard features such as authentication and single sign-on, granular access controls, and activity monitoring give most customers enough control over when and how they protect their data. But when sensitive data is stored on the Salesforce Platform, some customers want additional layers of protection on top of our standard security measures.

- **[Balance Data Security with Business Needs](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_balance.htm&release=264.0.0&type=5)**  
    Choosing to store PII, sensitive, confidential, or proprietary data with any third party often prompts customers to more closely investigate external regulatory and internal data compliance policies. Internal policies frequently rely on interpretation of external regulations.
- **[Salesforce Encryption Principles](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_principles.htm&release=264.0.0&type=5)**  
    To balance security demands with customers’ functional requirements, Salesforce defined a set of principles that drove our solution design and architecture decisions. We focused on the problems that we wanted to solve, clearly defined the boundaries of our solution, and identified the implications and tradeoffs of the design.