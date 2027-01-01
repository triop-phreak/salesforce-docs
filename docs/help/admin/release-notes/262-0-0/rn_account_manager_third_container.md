---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acfa3bfed5d46ab45d648ce086a22fe73c4dd716f660ea576367ee6c807759df
title: Account Manager 3.11
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_account_manager_third_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_third_container.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f44ca4faf0b17697c65ae5951215220d36f9ca29217cd9e92916e5a9d9fa2ab
description: This B2C Commerce Account Manager 3.11 release is available on July 29, 2026.
products:
  - Cross Cloud
release: "262"
---
# Account Manager 3.11

This B2C Commerce Account Manager 3.11 release is available on July 29, 2026.

This release delivers:

- Security fixes
- Bug fixes
- Infrastructure updates

- **[Use Phishing-Resistant Verification Methods for Multi-Factor Authentication](https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_phishing_resistant_mfa_verifiers.htm&release=262.0.0&type=5)**  
    Account Manager now supports additional phishing-resistant verification methods, including passkeys, security keys, and built-in platform biometric authenticators such as Touch ID, Face ID, and Windows Hello. After you enable phishing-resistant methods on the organization detail page, Account Manager users can register those methods and use them at login. Phishing-resistant methods use FIDO2/WebAuthn to bind credentials to Account Manager, so attackers can't reuse them on a spoofed site. We highly recommend that Admin users register with one of the phishing-resistant verification methods.