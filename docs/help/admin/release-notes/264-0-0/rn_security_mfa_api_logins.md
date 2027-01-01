---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 766f2b7b0c48d7c6fed16a69da95f0e84fc1b15f2369432a8c4014f913813567
title: Multi-Factor Authentication for API Logins Requires a One-Time Password App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_mfa_api_logins.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_mfa_api_logins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72760c964b80e43e4f6cd0dc178c28d80b23337d5a4ea91ed58c7d7b0575daf6
description: To improve security, Salesforce requires users with the Multi-Factor Authentication for API Logins permission to complete MFA with a time-based one-time password (TOTP) app, such as Google Authenticator, registered to their user account. These users can no longer use security tokens to complete MFA challenges for API access. If the API user doesn’t complete MFA with a TOTP app, Salesforce blocks API access.
products:
  - Cross Cloud
release: "264"
---
# Multi-Factor Authentication for API Logins Requires a One-Time Password App

To improve security, Salesforce requires users with the Multi-Factor Authentication for API Logins permission to complete MFA with a time-based one-time password (TOTP) app, such as Google Authenticator, registered to their user account. These users can no longer use security tokens to complete MFA challenges for API access. If the API user doesn’t complete MFA with a TOTP app, Salesforce blocks API access.

**Where:** This change applies to all editions.

**Who:** This change applies to users with the Multi-Factor Authentication for API Logins user permission.

**How:** If an API user with the Multi-Factor Authentication for API Logins permission doesn't complete MFA with a TOTP app, Salesforce returns an HTTP 500 error with the description `INVALID_LOGIN: Invalid username, password, security token; or user locked out`. To resolve the error, update the integration to [complete MFA challenges with a TOTP app](https://help.salesforce.com/s/articleView?id=xcloud.mfa_automation_totp.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Multi-Factor Authentication for API Access](https://help.salesforce.com/s/articleView?id=xcloud.security_require_2fa_api.htm&language=en_US)
- [_Salesforce Help_: Complete MFA Challenges for Automation Users](https://help.salesforce.com/s/articleView?id=xcloud.mfa_automation_totp.htm&language=en_US)
- [_Knowledge Article_: MFA for API Logins Requires a One-Time Password App](https://help.salesforce.com/s/articleView?id=005468003&type=1&language=en_US)