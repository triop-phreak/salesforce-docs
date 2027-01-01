---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 297f752b8ee49af6911c71015cf75c3a0a6f5fd2b098b274bf1b68250d77829d
title: Security Infrastructure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_overview_infrastructure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_overview_infrastructure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43fba83b07e5ece286d25ab49ad92c386a5dc020eb659735c68f9f4997bb72ce
description: Salesforce utilizes some of the most advanced technology for Internet security available today. When you access the application using a Salesforce-supported browser, Transport Layer Security (TLS) technology protects your information using both server authentication and Classic Encryption, ensuring that your data is safe, secure, and available only to registered users in your organization.
products:
  - Security
release: "264"
---
# Security Infrastructure

Salesforce utilizes some of the most advanced technology for Internet security available today. When you access the application using a Salesforce-supported browser, Transport Layer Security (TLS) technology protects your information using both server authentication and Classic Encryption, ensuring that your data is safe, secure, and available only to registered users in your organization.

One of the core features of a multi-tenant platform is the use of a single pool of computing resources to service the needs of many different customers. Salesforce protects your organization's data from all other customer organizations by using a unique organization identifier, which is associated with each user's session. Once you log in to your organization, your subsequent requests are associated with your organization, using this identifier.

In addition, Salesforce is hosted in a secure server environment that uses a firewall and other advanced technology to prevent interference or access from outside intruders.

Salesforce requires that cipher suites used for outbound calls meet security standards. Check your servers’ cipher suite lists and ensure that they support the advanced encryption standard (AES) with 128-bit (AES128) or 256-bit (AES256) stream keys. Otherwise, custom code that relies on outbound calls to the HTTPS server fails.

#### See Also

- [_Knowledge Article:_ Salesforce Services and Marketing Cloud Engagement supported Cipher Suites for outbound calls](https://help.salesforce.com/articleView?id=000351981&language=en_US&type=1&mode=1)