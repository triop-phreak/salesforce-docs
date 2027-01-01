---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 432aa850641f9408c499c2dc3adcbaf4866bb92d4014a64205ca5f8d7eb5a914
title: User Email Address Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_user_email_address_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_address_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdcd0c86ab831cf6b5e921bb7a409ccb399d195ad0a0107e668866443d0c8f21
description: Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. Learn how to identify users with unverified email addresses and help them complete this required step.
products:
  - Security
release: "264"
---
# User Email Address Verification

Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. Learn how to identify users with unverified email addresses and help them complete this required step.

- **[Manage User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_manage.htm&release=264.0.0&type=5)**  
    Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. This requirement improves security in Salesforce and reduces the risk of email spoofing and spam. Identify users with unverified email addresses or return email addresses. Then learn how to initiate the verification process.
- **[Verify Email Addresses with Async Email](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_async_email_verification.htm&release=264.0.0&type=5)**  
    Send email messages to internal and external users to ensure they’re registered with a valid email address that they own. Async email messages contain a verification link (URL). Users simply click the link to verify their email address. After verifying their email address, external users can log in with one-time password (OTP) via email (passwordless login).
- **[Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5)**  
    If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.

#### See Also

- [Email Security](https://help.salesforce.com/s/articleView?id=xcloud.security_email.htm&release=264.0.0&type=5 "To enable Salesforce to send email, verify your email domains. And protect outbound communications with email security standards including Transport Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication (DMARC). And help your users complete the required verification of their email address and return email address in Salesforce.")