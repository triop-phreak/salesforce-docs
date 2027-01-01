---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c19fe8d9cb18294a2b1d910ca1a3a715c06b0ce5dd6ef4dd9bd361f8105856bd
title: Single Sign-On for Salesforce Customer Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_single_sign_on_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_single_sign_on_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9db23b39490b3710e60fbbf251f0594213fc20eb933ecb8fde19a31a404789c5
description: With single sign-on (SSO) for Salesforce Customer Identity, users can log in to multiple applications with one set of credentials. Depending on your use case, you can configure your site as a service provider or relying party so users can log in with credentials from a third party, such as Google. Or you can set up your site as an identity provider so it can authenticate users for a third-party app. You can also set up SSO between your site and mobile apps.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Single Sign-On for Salesforce Customer Identity

With single sign-on (SSO) for Salesforce Customer Identity, users can log in to multiple applications with one set of credentials. Depending on your use case, you can configure your site as a service provider or relying party so users can log in with credentials from a third party, such as Google. Or you can set up your site as an identity provider so it can authenticate users for a third-party app. You can also set up SSO between your site and mobile apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note SSO terms differ depending on which authentication protocols you're using. For more information, see [Single Sign-On Terminology](https://help.salesforce.com/s/articleView?id=xcloud.sso_terminology.htm&type=5&language=en_US).

Configure single sign-on for these use cases.

## Let Users Log in to Your Site from a Third Party

When you configure your site as a service provider or relying party, users are logged in to your site from a third-party provider. You can use the SAML authentication protocol to configure your site as a service provider for a third-party identity provider. Or you can use OpenID Connect, which handles both authentication and authorization, or similar protocols to configure your site as the relying party with authentication providers. For example, when users visit your site login page, they see an option to log in with a third party such as Google. When they select this option, they’re redirected to a Google login form where they can enter their credentials. After Google authenticates their credentials, they’re redirected to your site and logged in.

## Let Users Log in to a Third Party with Salesforce Credentials

If you want users to log in to an external web app using credentials from your site, you can configure your site as an identity provider. For this use case, Salesforce performs authentication. You can configure your site as an identity provider using SAML or you can set up your site as an OpenID provider using the OpenID Connect protocol. With either configuration, your users are able to log in to your web app with their Salesforce credentials.

## Let Users Log In to a Mobile App from Your Site

If you want your users to access a mobile app from your site without logging in again, configure SSO for mobile apps. For this use case, you can use the Salesforce Mobile Software Development Kit (SDK) to create an app. Then you can use the OAuth protocol to configure your site to point to your app. For example, you create a mobile app for your site so that users can access it from their mobile devices. Set up SSO so that users can access your app with their credentials from your site.

- **[Configure Your Experience Cloud Site as a Service Provider or Relying Party](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_sso_sp.htm&release=264.0.0&type=5)**  
    To let users log in to your Experience Cloud site with credentials from a third-party provider, configure your site as a service provider or relying party. For single sign-on (SSO) authentication only, you can use SAML to configure your site as a service provider. Or, if you want the third party to authenticate users and authorize them to access third-party data, set up an authentication provider to configure SSO with your site as the relying party.
- **[Configure Your Experience Cloud Site as an Identity Provider or OpenID Provider](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_sso_idp.htm&release=264.0.0&type=5)**  
    To let users log in to a third-party service provider with credentials from your Experience Cloud site, configure your site as an identity provider. Depending on the third party you want to integrate, you can use SAML or OpenID Connect as your authentication protocol.
- **[Set Up SSO for Mobile Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_sso_mobile.htm&release=264.0.0&type=5)**  
    If you want your users to access a mobile app from your site without logging in again, configure SSO for mobile apps.