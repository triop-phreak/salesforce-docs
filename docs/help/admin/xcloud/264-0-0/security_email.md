---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49f539e048040b605b977b143b1e3c9e60e527ed558ecccbca3f776582e4c2ce
title: Email Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73224af2da6b4182d4544612505a7d357163a170b769bdde94d5d39561c9b81d
description: To enable Salesforce to send email, verify your email domains. And protect outbound communications with email security standards including Transport Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication (DMARC). And help your users complete the required verification of their email address and return email address in Salesforce.
products:
  - Security
release: "264"
---
# Email Security

To enable Salesforce to send email, verify your email domains. And protect outbound communications with email security standards including Transport Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication (DMARC). And help your users complete the required verification of their email address and return email address in Salesforce.

- **[Get Started with Email and Email Security](https://help.salesforce.com/s/articleView?id=xcloud.security_email_get_started.htm&release=264.0.0&type=5)**  
    Configure email sending methods, set up shared email addresses, and protect your org with email verification and authentication controls.
- **[Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5)**  
    Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.
- **[Email Security Mechanisms](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_security_mechanisms.htm&release=264.0.0&type=5)**  
    Salesforce supports several email security mechanisms: Transaction Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication, Reporting, and Conformance (DMARC). Each mechanism protects different aspects of an email message.
- **[Authorized Email Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domains.htm&release=264.0.0&type=5)**  
    Both DomainKey Identify Mail (DKIM) keys and authorized email domains verify ownership of your email-sending domains. Salesforce recommends DKIM because it also improves email delivery. To copy domain verification to sandboxes, use authorized email domains. If a trusted integration or admin manages users' email addresses, you can use authorized email domains to bypass email address verification.
- **[User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_address_verification.htm&release=264.0.0&type=5)**  
    Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. Learn how to identify users with unverified email addresses and help them complete this required step.