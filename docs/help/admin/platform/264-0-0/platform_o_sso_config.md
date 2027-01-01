---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0fa85fe3ef725a44bd6a42de4be2ab4bc8c38f5c8609ebf3c880f9c2ffb428a
title: Single Sign On (SSO)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_sso_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c38d235209fb24a3e9a85a9699eb6490441a41a3bc5430a56fa316d2647365b4
description: The Own Data Platform supports Single Sign-On using SAML 2.0. You can set your own authentication using your managed Identity Provider instead of using local authentication for password and security policies.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Single Sign On (SSO)

The Own Data Platform supports Single Sign-On using SAML 2.0. You can set your own authentication using your managed Identity Provider instead of using local authentication for password and security policies.

Own uses SAML 2.0, so to authenticate, the Identity Provider must allow the SAML Assertion to be used. Create an SSO application in your IdP provider before enabling SSO in the platform.

## SSO Settings Access

SSO settings are only accessible to Master Admin and Admin users, and not visible to non-admin users. For Admin users, it is read-only, while the Master Admin users can make changes.

## SSO Settings Impact

Changes to SSO settings affect all the regions in the account. Therefore, any Master Admin can make changes, no matter what region they're the Master Admin of. We recommend having a single Master Admin user across all regions in the account.

## IdP Application Connection

Only one application in the IdP can connect to the Own Data Platform, even if you have multiple regions.

- **[Enable Single Sign-On](https://help.salesforce.com/s/articleView?id=platform.platform_o_single_sign_on.htm&release=264.0.0&type=5)**  
    Own from Salesforce supports single sign on using SAML 2.0. Instead of relying on local authentication for password and security policies, you can set your own authentication using your managed Identity Provider.
- **[Enable Asserted Encryption with SSO](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_enable_asserted_encrypt.htm&release=264.0.0&type=5)**  
    In order to meet FAL2 requirements, your IdP may need to sign assertions it generates. Find the variables you need to enter in your IdP to enable encrypted assertion.
- **[Migrate SSO Users to Own Data Platform](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_migrate.htm&release=264.0.0&type=5)**  
    Own is launching a new Data Platform. If you access our applications with Single Sign On through your chosen Identity Provider, make sure your organization has made the necessary updates to continue benefiting from our improved platform security. For SSO users migrating to the Own Data Platform, it's important to configure your Identity Provider (IdP) by December 15th to verify access. After this date, access to the regional login URL will no longer be available.
- **[Create a Connected App for SSO in Salesforce](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_salesforce.htm&release=264.0.0&type=5)**  
    To use Salesforce as your identity provider while using single sign on, configure the correct settings for your app integration.
- **[Create an App Integration for SSO in Okta](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_okta.htm&release=264.0.0&type=5)**  
    To use Okta as your identity provider while using single-sign on, configure the correct settings for your app integration.
- **[Create an Application for SSO in Azure](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_azure.htm&release=264.0.0&type=5)**  
    To use Azure as your identity provider while using single sign-on, configure the correct settings for your app integration.
- **[Create a SAML App for SSO in Google Workspace](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_google.htm&release=264.0.0&type=5)**  
    To use Google as your identity provider while using single sign-on, configure the correct settings for your app integration.
- **[Create an SSO Application in Ping](https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_app_for_ping.htm&release=264.0.0&type=5)**  
    To use Ping as your identity provider while using single sign-on, configure the correct settings for your app integration.