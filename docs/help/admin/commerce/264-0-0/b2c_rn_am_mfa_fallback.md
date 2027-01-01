---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a859e136bedd79e5bf43ab3f73f1e2f377d10073eccc0d4903ce052216ea382
title: Ensure Account Access with One-Time Passwords as Multi-Factor Authentication Fallback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_am_mfa_fallback.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_mfa_fallback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 260900bcb211ebc27868fac0c705f33fa07ec67e77664134c87510cf2e4fbebf
description: If service issues prevent the use of multi-factor authentication (MFA), you can log in using a time-based one-time password (TOTP) from a registered authenticator app. This fallback option ensures that you maintain access to B2C Commerce applications and works with your registered Salesforce or third-party party authenticator apps. To use this fallback option, make sure that you register at least one authenticator app that supports TOTP.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ensure Account Access with One-Time Passwords as Multi-Factor Authentication Fallback

If service issues prevent the use of multi-factor authentication (MFA), you can log in using a time-based one-time password (TOTP) from a registered authenticator app. This fallback option ensures that you maintain access to B2C Commerce applications and works with your registered Salesforce or third-party party authenticator apps. To use this fallback option, make sure that you register at least one authenticator app that supports TOTP.

**Where:** This change applies to Account Manager for B2C Commerce.

**How:** In the case of a multi-factor authentication service disruption, the Account Manager login screen shows your registered authenticator apps. To log in, select an app and enter the TOTP. You can’t register a new authenticator during MFA outages.

![List of registered authenticator apps with TOTP for MFA fallback.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_10/b2c_account_manager_mfa_fallback.png)

#### See Also

- [_Salesforce Help_: Log into Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&language=en_US)