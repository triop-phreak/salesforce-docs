---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ffc267d03fca6b20f786861b03bb4f4bd132fe791ff538707c2de8beb551575
title: Use the Simplified Account Manager Login Screen Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_am_login_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_am_login_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fef6ac43b00ef04ba6ad050025de3e87aff09f1671a6b37e7aa8ba325f89bdcb
description: As part of the Account Manager infrastructure upgrade, Salesforce is simplifying the Account Manager login screen flow. Updates include changes to the forgotten password link location, Multi-Factor Authentication (MFA) verification, and Salesforce Identity Management (SFIDM) redirect steps.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use the Simplified Account Manager Login Screen Flow

As part of the Account Manager infrastructure upgrade, Salesforce is simplifying the Account Manager login screen flow. Updates include changes to the forgotten password link location, Multi-Factor Authentication (MFA) verification, and Salesforce Identity Management (SFIDM) redirect steps.

**Where:** This change applies to Account Manager for B2C Commerce.

These updates apply to the Account Manager login screen flow.

- The "Forgot Password?" link is now on the second login page, where the user enters their password. It was previously located on the first login page.
- When registering a new verifier during login for Multi-Factor Authentication (MFA), the user no longer has to perform an extra MFA verification.
- If identity federation is enforced for Salesforce Identity Management (SFIDM), the user is redirected to SFIDM before entering their password for the first time. An existing user no longer has to enter their My Domain name in SFIDM when linking their account. Previously, the user entered their password before being redirected to SFIDM. The old behavior still applies if identity federation is allowed.

#### See Also

- [_Salesforce Help_: Log into Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&language=en_US)
- [_Salesforce Help_: Reset a Forgotten Password in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_forgotten_password.htm&language=en_US)
- [_Salesforce Help_: Verify Your Identity with Multi-Factor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verify_with_mfa.htm&language=en_US)