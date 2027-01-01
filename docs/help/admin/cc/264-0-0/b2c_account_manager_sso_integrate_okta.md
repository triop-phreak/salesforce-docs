---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d6bc9d4b01a372fe68a52a4c79842e55c48d993c5bfa9d8e0c1e0ad8a5e4d9c
title: Integrate Okta with Salesforce Identity for B2C Commerce SSO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_sso_integrate_okta.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_integrate_okta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a13a51ff9547b42b424597bff6ccceff5309b8f9662911b351aa5a9c5da5d7f0
description: Connect Okta to Salesforce Identity so that users who authenticate with Okta can use single sign-on (SSO) to access B2C Commerce. For precise instructions, use the most up-to-date integration documentation from Okta.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Integrate Okta with Salesforce Identity for B2C Commerce SSO

Connect Okta to Salesforce Identity so that users who authenticate with Okta can use single sign-on (SSO) to access B2C Commerce. For precise instructions, use the most up-to-date integration documentation from Okta.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

SSO support for B2C Commerce uses core-licensed products and requires three connections.

- Account Manager
- Salesforce Platform
- Okta

1. To enable Salesforce SSO and Salesforce provisioning with Okta, follow the [Okta documentation](https://saml-doc.okta.com/SAML_Docs/How-to-Configure-SAML-2.0-in-Salesforce.html).
    
    The Okta documentation covers configuring Security Assertion Markup Language (SAML) 2.0 for Salesforce, configuring SP-initiated SAML between Salesforce and Okta, and, optionally, configuring delegated authentication in Salesforce.
2. To allow authenticated users to flow from Okta to Salesforce, configure [Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&type=5&language=en_US).
    
    SAML is an open-standard authentication protocol that Salesforce uses for SSO into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with just-in-time (JIT) user provisioning.
    
    With SAML, your identity provider exchanges user information with Salesforce. When a user tries to log in, your identity provider sends SAML assertions containing facts about the user to Salesforce. Salesforce receives the assertion, validates it against your Salesforce configuration, and allows the user to access your org.

If your users can't log in, see [Identity Federation FAQ and Troubleshooting for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5 "Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.").

#### See Also

- [Configure a Third-Party Identity Provider for B2C Commerce SSO](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5 "Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.")
- [How SSO Data Flows Between Account Manager and Your Identity Provider](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5 "Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.")
- [Customize SAML Start, Login, Logout, and Error Pages](https://help.salesforce.com/articleView?id=sso_saml_start_stop_pages.htm&type=5&language=en_US)
- [View and Edit Single Sign-On Settings](https://help.salesforce.com/articleView?id=sso_saml_detail.htm&type=5&language=en_US)
- [SAML Login Errors](https://help.salesforce.com/articleView?id=sso_saml_validation_errors.htm&type=5&language=en_US)
- [Just-in-Time Provisioning for SAML](https://help.salesforce.com/articleView?id=sso_jit_about.htm&type=5&language=en_US)