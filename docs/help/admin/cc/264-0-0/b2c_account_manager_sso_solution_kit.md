---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3657e8e0c1e6cdfc845685ee586ddeee85f35e4ed6c77aab001abd782f9e6d64
title: Single Sign-On with a Third-Party Identity Provider for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_sso_solution_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_solution_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4943fccf75d02bbf6048648ba087250d894ac9e21863450ec71c27910c9b04c
description: To make sure the connection is secure and reduce friction, integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Single Sign-On with a Third-Party Identity Provider for B2C Commerce

To make sure the connection is secure and reduce friction, integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This documentation helps you:

- [Connect your customer's identity provider (IdP) to Salesforce Identity.](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5 "Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.")
- [Connect B2C Commerce Account Manager to Salesforce Identity.](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5 "Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.")
- Enable a single sign-on (SSO) experience across Salesforce applications.
- [Provision and deprovision users for B2C Commerce.](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_design_considerations.htm&release=264.0.0&type=5 "Before you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider, plan how you provision users, migrate existing users, and give partners access.")

## License Requirements

- Two or more paid licenses in the Enterprise, Unlimited, Performance, and Developer Editions for Sales, Service, Industries, or Platform products
- An Identity license for each user. Identity licenses are available to Commerce users with a core org at no charge. To request them, work with your Account Executive.

## Other Requirements

- Administrator access to Account Manager
- Administrator access to your core or platform organization
- An Account Manager profile for every user (not needed if just-in-time user provisioning is enabled in Account Manager)
- A plan for multifactor authentication (MFA) with your third-party identity provider or Salesforce MFA
- A third-party identity provider such as Okta, Azure, or Duo (optional, only if needed by customers)
- A Developer Edition organization for testing your integration. If you aren't already a member of the Lightning Platform developer community, go to [developer.salesforce.com/signup](https://developer.salesforce.com/signup) and follow the instructions for signing up for a Developer Edition organization. Even if you already have Enterprise Edition, Unlimited Edition, or Performance Edition, use Developer Edition for developing, staging, and testing your solutions against sample data. Protect your organization's live user data.

- **[How SSO Data Flows Between Account Manager and Your Identity Provider](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5)**  
    Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.
- **[SSO Design Considerations for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_design_considerations.htm&release=264.0.0&type=5)**  
    Before you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider, plan how you provision users, migrate existing users, and give partners access.
- **[Configure a Third-Party Identity Provider for B2C Commerce SSO](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5)**  
    Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.
- **[Integrate Okta with Salesforce Identity for B2C Commerce SSO](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_integrate_okta.htm&release=264.0.0&type=5)**  
    Connect Okta to Salesforce Identity so that users who authenticate with Okta can use single sign-on (SSO) to access B2C Commerce. For precise instructions, use the most up-to-date integration documentation from Okta.