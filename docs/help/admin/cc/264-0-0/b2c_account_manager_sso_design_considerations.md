---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f828f6b95cccddd0e1de22a990c7acba1651a0618a986a2076ba7fb4459b4bfc
title: SSO Design Considerations for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_sso_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 658727c28ed003d2d4116242044ac26842caa606a6a93a8f6fa47f14bf511dc0
description: Before you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider, plan how you provision users, migrate existing users, and give partners access.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SSO Design Considerations for B2C Commerce

Before you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider, plan how you provision users, migrate existing users, and give partners access.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Provisioning Users in Account Manager

Single sign-on (SSO) doesn't support deleting user accounts between B2C Commerce Account Manager and Salesforce Identity. An Account Manager admin creates a profile and assigns access for each user to applications like Business Manager or Control Center.

When just-in-time user provisioning is enabled in Account Manager, a user is automatically provisioned as part of SSO. After a user is provisioned, the Account Manager admin assigns roles to the user. The role assignment allows the user to access B2C Commerce applications.

Until automatic deletion is available, the link between an Account Manager user and a Salesforce Identity profile persists. A deleted user in Salesforce Identity isn't able to log in to Account Manager. An admin must [reset the account](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_user.htm&release=264.0.0&type=5 "Return a user's account to the state it was in when it was created, and unlink it from Salesforce Identity. The user must reactivate the account. Only account administrators can reset a user's account.") in Account Manager to unlink accounts from Salesforce Identity.

## Bulk Migration or Creation of Account Manager Users

An open-source tool, the Salesforce Commerce Cloud (SFCC)-CI CLI, provides user management bulk actions in B2C Commerce Business Manager and Account Manager. The CLI makes it easier to consolidate users from multiple Business Manager instances to one Account Manager instance. Although the CLI isn't automated, it reduces manual work. See [Command Line Interface](https://github.com/SalesforceCommerceCloud/sfcc-ci).

## Partners and Single Sign-On to Salesforce

Your company security policies drive partner login through your identity provider (IdP). Some IdPs offer guest logins that don't require a license. Alternatively, your partners can log in to B2C Commerce apps with their existing Account Manager credentials.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning Shared credentials invite the extreme risk of account takeover and are NOT recommended in any use case. Make sure that your partner users have specific and unique login credentials, whether through your IdP or with Account Manager credentials directly. Additionally, Salesforce prohibits sharing user credentials with multiple users. Before you can satisfy the [multifactor authentication (MFA) requirement](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&type=5&language=en_US), resolve any shared accounts or credentials that are in use. This practice is incompatible with MFA because each user must register and connect a unique verification method to their Salesforce account before they can log in. If multiple users are sharing a single account, only one person can log in to that account after MFA is enabled.

#### See Also

- [How SSO Data Flows Between Account Manager and Your Identity Provider](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5 "Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.")
- [Configure a Third-Party Identity Provider for B2C Commerce SSO](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5 "Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.")