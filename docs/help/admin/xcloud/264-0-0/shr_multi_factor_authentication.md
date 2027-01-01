---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8776b3ff566eb4d2cbc14227e621d8f229719b8e79c681bc0609c34a84204e4a
title: Review Multi-Factor Authentication Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_multi_factor_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_multi_factor_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129437895287545ffd43a42bfdc6e9c81bbee982be11db4ed72641f80fa3b646
description: Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password.
products:
  - Security
release: "264"
---
# Review Multi-Factor Authentication Controls

Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password.

To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all direct and single sign-on (single sign-on) logins to production and sandbox orgs. As security threats grow more common, it's important to implement strong measures to protect your Salesforce data, your business, and your customers. Usernames and passwords alone are no longer sufficient for guarding against unauthorized account access. By requiring multiple forms of verification to confirm a user's identity, MFA is one of the most straightforward and powerful methods for strengthening login security.

Salesforce automatically enforces MFA. For direct logins, your users must register a verification method. See [Register an Identity Verification Method for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_register_verifiers.htm&language=en_US).

For single sign-on (SSO), you can meet the requirement by using your identity provider's MFA service. To do so, your provider must comply with Salesforce security standards. For more information, see [Set Up MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_use_thirdparty_steps.htm&language=en_US). If you don't use your identity provider's MFA service, Salesforce requires users to [register an identity verification](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_register_verifiers.htm&language=en_US) to log in.

Security Health Review uses configuration signals to assess your MFA implementation against Salesforce best practices, identifying high-risk security and business gaps. To keep your MFA settings secure, run Health Check periodically.

- **[Implement Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.shr_implement_mfa_for_salesforce_orgs.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) adds a verification factor beyond passwords, significantly reducing the risk of account compromise.
- **[Configure the MFA Verification Methods Available to Users for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_the_mfa_verification_methods.htm&release=264.0.0&type=5)**  
    Salesforce supports multiple MFA verification methods so users can verify their identity during login or device activation.