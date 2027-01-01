---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 713446c2f083bedfb8ad6dcec381f88a0e428e27165d7e3f7f2f991beff3b9cc
title: Enable SAML 2.0 Single Sign-On Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_enable_saml_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_enable_saml_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d6bbbc1689270dd95a8ca85b19071c6cc3bb6b92f8b66328931686b1b56355f
description: To enable single sign-on (SSO), you must have an identity provider, a Security Assertion Markup Language (SAML) key, and a completed Marketing Cloud Engagement service provider configuration.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Enable SAML 2.0 Single Sign-On Authentication

To enable single sign-on (SSO), you must have an identity provider, a Security Assertion Markup Language (SAML) key, and a completed Marketing Cloud Engagement service provider configuration.

You must engage an identity provider before beginning this process.

1. **[Single Sign-On Identity Provider Support](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_identity_providers.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement supports identity providers that use the Security Assertion Markup Language (SAML) 2.0 specification, such as Salesforce Identity, Shibboleth, PingFederate, and Active Directory Federation Services (AD FS). The identity provider must trust Engagement as a service provider, sometimes called a relying party.
2. **[Configure Marketing Cloud Engagement as a Service Provider](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_administration_configure_marketing_cloud_as_service_provider.htm&release=264.0.0&type=5)**  
    After you configure your identity provider and create a key, configure Marketing Cloud Engagement to use the identity provider. Enable this feature in the parent account for all Enterprise and Enterprise 2.0 accounts.
3. **[Test Your SAML Configuration](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_administration_test_saml_configuration.htm&release=264.0.0&type=5)**  
    Test your SAML enablement for Marketing Cloud Engagement on a single user before enabling others on your account.