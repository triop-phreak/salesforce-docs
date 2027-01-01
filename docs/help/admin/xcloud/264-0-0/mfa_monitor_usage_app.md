---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d3337b3eb0153fd4d15bf7426e92f1eaa325e737eb053246eb48894ad5bc0f0
title: Monitor Salesforce Logins with the Lightning Usage App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_monitor_usage_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_monitor_usage_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a8cd7b54ac83c2fde4f120bb1357fe0c20ed89fe2611e69a40f9df7b9dec9a7
description: Use the Login Metrics tab in the Lightning Usage App to monitor logins in your org. See how many users are logging in with your org’s various identity services, including multi-factor authentication (MFA) and single sign-on (SSO).
products:
  - Security
release: "264"
---
# Monitor Salesforce Logins with the Lightning Usage App

Use the Login Metrics tab in the Lightning Usage App to monitor logins in your org. See how many users are logging in with your org’s various identity services, including multi-factor authentication (MFA) and single sign-on (SSO).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

To access the Lightning Usage App, from the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/app_launcher_icon.png)), find and open **Lightning Usage**. From the app, click **Login Metrics** under SECURITY on the left side of the page to view the associated data. The Login Metrics page shows login data for password-free, single sign-on (SSO), and username and password login methods, with and without MFA, for the last 7 days and the last 3 months. For more MFA and security resources, click any of the links below Multi-Factor Authentication (MFA) and General Security Actions.

- Password-free logins track certificate-based logins, Lightning logins, and passwordless logins.
- Single sign-on logins track Salesforce and third-party logins done via federated SSO, including the SAML and OpenID Connect open standards.
- Delegated Authentication logins are tracked under the Username and Password login metric.
- Logins with MFA track direct logins to Salesforce only.

![Lightning Usage App with Login Metrics tab selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/lua-login-metrics.png)

#### See Also

- [Identify Your Users and Manage Access](https://help.salesforce.com/s/articleView?id=xcloud.identity_overview.htm&type=5&language=en_US)