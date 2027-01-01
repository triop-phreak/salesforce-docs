---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eef4b4f9dfc8fd688d0bc5f4b293f5b22b707cad853b310c40a8f367cf6628c7
title: Before You Encrypt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310ab5d919cc28091bfa006addb80c06b220ca2d2dcecd2669f6f23639b2cc41
description: Before you encrypt data in Salesforce, or in any cloud service, first make sure that you’re matching the right security solution to the type of threats that you face.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Before You Encrypt

Before you encrypt data in Salesforce, or in any cloud service, first make sure that you’re matching the right security solution to the type of threats that you face.

For example, if you’re concerned about protecting against end-user or administrative account takeover attacks, it’s possible that data encryption [isn’t an appropriate control](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_trust.htm&language=en_US) against such a threat. Takeover attacks usually occur through social engineering and malware infection. Instead, consider malware detection and activity monitoring as ways to identify when users could have been compromised and a malicious outsider is attempting to gain access to data.

Salesforce Shield Platform Encryption protects data at rest. Don’t confuse it with a control that encrypts data in transit, such as [Transport Layer Security (TLS)](https://en.wikipedia.org/wiki/Transport_Layer_Security), which Salesforce provides for your org by default.

Shield Platform Encryption is best suited for:

- Protecting against data compromise due to unauthorized database access
- Bolstering compliance with regulatory requirements or internal security policies
- Satisfying contractual obligations to handle sensitive and private data on behalf of customers

The best approach is to adopt a defense-in-depth strategy that takes advantage of all the security features Salesforce offers. To learn about the available customer-controlled security capabilities, take the [Security Basics Trail](https://trailhead.salesforce.com/modules/security_basics).

After completing a [threat modeling exercise](https://trailhead.salesforce.com/content/learn/modules/threat-modeling-fundamentals/learn-threat-modeling-fundamentals), use the outcome to inform a granular data classification. Identify data elements that are sensitive, private, or confidential. Your best strategy is to encrypt only the most sensitive of those data elements. Doing so can help balance stronger data protection controls against the need to build and preserve critical business functionality on the Salesforce Platform.