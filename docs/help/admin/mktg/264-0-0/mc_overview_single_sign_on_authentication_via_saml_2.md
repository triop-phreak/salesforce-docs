---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b86c0e9d73b144a526995c506f30f7ada87c06fee3352d35741f539c119e2f7
title: Single Sign-On Authentication Using SAML 2.0 for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_single_sign_on_authentication_via_saml_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_single_sign_on_authentication_via_saml_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e064e77cf17f39c023a9c9c0296e5d06839b24a5897410e094878eceaaed650
description: You can configure a third-party identity provider (IdP) to authenticate your users to Marketing Cloud Engagement. Each account supports one SAML key.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Single Sign-On Authentication Using SAML 2.0 for Marketing Cloud Engagement

You can configure a third-party identity provider (IdP) to authenticate your users to Marketing Cloud Engagement. Each account supports one SAML key.

The IdP that you use for single sign-on (SSO) must use SAML 2.0 to handle authentication to your accounts. The IdP must transmit Authentication Methods Reference (AMR) or Authentication Context Class Reference (ACR) signals, which prove that MFA was used. If your identity provider doesn't send the AMR or ACR signals, Marketing Cloud Engagement asks users to enroll in its own MFA system. See [Marketing Cloud MFA for SSO Users](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_sso_users.htm&release=264.0.0&type=5 "Turn on Marketing Cloud MFA to require multi-factor authentication (MFA) for single sign-on (SSO) users whose identity provider sends weak or missing MFA signals. It’s also a good practice to turn on Marketing Cloud MFA as a fallback option in case your identity provider stops sending strong MFA signals.").

After you finish configuring the IdP, a Salesforce admin can enter the configuration information from the IdP into Marketing Cloud Engagement.

After you configure SSO, go to your IdP's login page to log in to Marketing Cloud Engagement. After the user confirms their identity, the IdP sends the user back to Marketing Cloud Engagement, logging them in and granting them permission to access your account.

Your configuration must also support a single logout (SLO) procedure that logs out all authenticated accounts using a single command.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)

Important Marketing Cloud Engagement supports only self-signed certificates. If you can't upload a self-signed certificate to Marketing Cloud Engagement, you can modify your IdP policies to permit self-signed certificates. Alternatively, you can turn off signature validation on authentication requests, SLO requests, or assertion encryption, depending on which of these features you use.

- **[Enable SAML 2.0 Single Sign-On Authentication](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_enable_saml_task.htm&release=264.0.0&type=5)**  
    To enable single sign-on (SSO), you must have an identity provider, a Security Assertion Markup Language (SAML) key, and a completed Marketing Cloud Engagement service provider configuration.
- **[Change Single Sign-On Information](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_change_saml.htm&release=264.0.0&type=5)**  
    When you renew your security certificate or change your identity provider, update the single sign-on (SSO) settings in Marketing Cloud Engagement.
- **[Generate Tenant-Specific Single Sign-On Metadata for Multiple Tenants](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_tse_sso.htm&release=264.0.0&type=5)**  
    Configure a globally unique, tenant-specific service provider ID to use multiple Marketing Cloud Engagement tenants with the same identity provider (IdP) for single sign-on (SSO). You can request a tenant-specific endpoint entity ID for each tenant that you manage.
- **[Increase Login Security by Using Tenant-Specific Endpoint Isolation](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_sso_tse_isolation.htm&release=264.0.0&type=5)**  
    Enterprises that have multiple Marketing Cloud Engagement accounts can use Tenant-Specific Endpoint (TSE) Isolation for additional login security. If you turn on this feature, users who use single sign-on (SSO) to access Marketing Cloud Engagement can only do so by using a unique URL that’s specific to each account, as opposed to using a global login endpoint.
- **[Update Your Marketing Cloud Engagement SSO Certificate](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_update_sso_cert.htm&release=264.0.0&type=5)**  
    When you use single sign-on (SSO), your identity provider (IdP) authenticates the identity of each user that attempts to log in to Marketing Cloud Engagement. Salesforce provides a digital certificate that ensures the security and integrity of communications to and from your IdP. These certificates expire after a specific amount of time. When your certificate expires, you must update the certificate details with your IdP.
- **[Resolve Marketing Cloud Engagement Single Sign-On Errors](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_saml_error_resolution.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement returns an error message if an incorrect SAML assertion is received. Errors can occur during initial integration configuration or when you make modifications.
- **[Analyze a SAML Response](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_analyze_saml_response.htm&release=264.0.0&type=5)**  
    Check the strength of the authentication signals that your SSO identity provider sends to Marketing Cloud Engagement, by using the SAML Response Analyzer.
- **[Enable Single Sign-On with Marketing Cloud Engagement and the Salesforce Platform](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_single_sign_on_salesforce_platform.htm&release=264.0.0&type=5)**  
    Unify the login experience for your users by implementing single sign-on (SSO) for Marketing Cloud Engagement and Salesforce Platform applications, such as Data 360, Sales Cloud, and Service Cloud. For example, if your organization uses Data 360 with Marketing Cloud Engagement, you can configure both platforms so that your users log in only one time to use both applications.