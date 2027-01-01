---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a12c3812ba9b7dfcb5718b949f4fef3348e9b19480d591285c2c3473c8c532d
title: Account Manager 3.3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_3_3_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_3_3_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4574ada1fe519e008b1aa2e437dab4f99ab0425e7b55ceb9b57bdceaff0a1e4
description: "The B2C Commerce Account Manager 3.3 is available on October 22, 2025. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 3.3

The B2C Commerce Account Manager 3.3 is available on October 22, 2025. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure updates

- **[Improve Security and Authentication Success with API Client Public Key Validation](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_public_key_validation.htm&release=264.0.0&type=5)**  
    Account Manager now verifies the Client JSON Web Token (JWT) Bearer Public Key field in API client configurations to prevent authentication failures and improve system security. You can input a PEM-formatted certificate or a Base64-encoded RSA public key (for B2C Commerce only), with or without headers. The system checks for correct formatting and valid cryptographic material. You can still create API clients without JWT public keys if public keys aren’t needed for your use case.
- **[Gain Visibility into Instance Filters for All User Accounts](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_instance_filters.htm&release=264.0.0&type=5)**  
    All users can view the instance filters that are applied to their Account Manager user roles in their account profile. Instance filters limit a role's scope to specific Business Manager instances. Previously, this information was visible only to account administrators.
- **[Ensure Account Access with One-Time Passwords as Multi-Factor Authentication Fallback](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_mfa_fallback.htm&release=264.0.0&type=5)**  
    If service issues prevent the use of multi-factor authentication (MFA), you can log in using a time-based one-time password (TOTP) from a registered authenticator app. This fallback option ensures that you maintain access to B2C Commerce applications and works with your registered Salesforce or third-party party authenticator apps. To use this fallback option, make sure that you register at least one authenticator app that supports TOTP.