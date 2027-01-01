---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7edeaa5ae68cbbc1ff069a9f102d0f807715e6de71aac9508be0a3982600d8e9
title: How SSO Data Flows Between Account Manager and Your Identity Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_sso_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aacc4091c9cafa10328f35e052356b41670666cc652c3c57dd1e6cc2b12f1472
description: Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# How SSO Data Flows Between Account Manager and Your Identity Provider

Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Single sign-on (SSO) is an authentication method that gives users access to multiple applications with one login and one set of credentials. You can set up your Salesforce org to trust an external identity provider to authenticate users.

![A diagram that illustrates the workflow for integrating B2C Commerce with SSO.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_sso_1.png)

This diagram illustrates the workflow for integrating B2C Commerce with SSO.

- A third-party management system manages identities and user accounts.
- Salesforce Identity authenticates users and identities.
- Customers access B2C Commerce tools and applications.
- SSO works across Salesforce Clouds.

## Login Flow with Salesforce Identity

Use this guided flow chart to understand how Salesforce Identity authenticates Account Manager users.

![A diagram that illustrates the sequence of steps for login with Salesforce Identity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_login_flow.png)

#### See Also

- [SSO Design Considerations for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_design_considerations.htm&release=264.0.0&type=5 "Before you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider, plan how you provision users, migrate existing users, and give partners access.")
- [Configure a Third-Party Identity Provider for B2C Commerce SSO](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5 "Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.")