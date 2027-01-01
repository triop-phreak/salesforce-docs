---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b33a81a5abd06c6b867b4990ba2ebf0125137ad5c89054b1267198d6cbab92bc
title: Configure a Third-Party Identity Provider for B2C Commerce SSO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_sso_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3d606ab0e0679d2756e279245b2f967857349a0032d40711a31db37ace9e95a
description: Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure a Third-Party Identity Provider for B2C Commerce SSO

Connect your third-party identity provider (IdP), such as Okta, Azure AD, or Duo, to Salesforce Identity, and then connect Account Manager to Salesforce Identity to complete single sign-on (SSO) for B2C Commerce.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

SSO support for B2C Commerce uses core-licensed products and requires three connections.

- Your IdP
- Salesforce Platform
- Account Manager

This topic is a general integration overview. For precise instructions, use the most up-to-date integration documentation from your IdP.

## Okta

See [Integrate Okta with Salesforce Identity for B2C Commerce SSO](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_integrate_okta.htm&release=264.0.0&type=5 "Connect Okta to Salesforce Identity so that users who authenticate with Okta can use single sign-on (SSO) to access B2C Commerce. For precise instructions, use the most up-to-date integration documentation from Okta.").

## Azure AD SAML Provider

When you integrate Salesforce with Azure AD, you can:

- Control who has access to Salesforce through Azure AD.
- Enable your users to be automatically signed in to Salesforce with their Azure AD accounts.
- Manage your accounts in one central location: the Azure portal.

To enable Salesforce SSO and Salesforce provisioning with Azure, see the [Azure documentation](https://docs.microsoft.com/en-us/azure/active-directory/saas-apps/salesforce-tutorial#configure-azure-ad-sso).

## Duo

To enable Salesforce SSO and Salesforce provisioning with Duo, see the [Duo documentation](https://duo.com/docs/sso-salesforce#:~:text=Enable%20SSO%20in%20Salesforce,-Add%20Duo%20Single&text=In%20the%20Salesforce%20Classic%20UI,Click%20Save.). The Duo documentation includes step-by-step instructions and screenshots that show how to configure Duo as an authentication provider in Salesforce.

## Connect Account Manager to Salesforce Identity

After your IdP is connected to Salesforce Identity, complete the SSO configuration in Account Manager. See [Identity Federation with Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. Account Manager uses identity federation to enhance security and the app login experience.").

1. [Configure Account Manager for Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.")
2. [Install Account Manager in Your Salesforce Org in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_install_account_manager_in_your_salesforce_org.htm&release=264.0.0&type=5 "Configure the Salesforce org where you want to use identity federation.")
3. [Link Your Account Manager Account to Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_link_account_to_salesforce_identity_sso.htm&release=264.0.0&type=5 "As an Account Manager user, link your own account to a Salesforce Identity account at login. Log in to Account Manager, choose to link with a Salesforce account, and confirm. Whether multifactor authentication is required depends on whether your organization sets Identity Federation to Allowed or Enforced.")

#### See Also

- [How SSO Data Flows Between Account Manager and Your Identity Provider](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5 "Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.")
- [SSO Design Considerations for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_design_considerations.htm&release=264.0.0&type=5 "Before you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider, plan how you provision users, migrate existing users, and give partners access.")
- [Salesforce Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&type=5&language=en_US)
- [Configure an Azure as an IDP](https://docs.microsoft.com/en-us/azure/active-directory/saas-apps/salesforce-tutorial#configure-azure-ad-sso)
- [Configure OKTA as an IDP](https://help.okta.com/en/prod/Content/Topics/Provisioning/Salesforce/sfdc-provision.htm)
- [Configure DUO as an IDP](https://duo.com/docs/sso-salesforce#:~:text=Enable%20SSO%20in%20Salesforce,-Add%20Duo%20Single&text=In%20the%20Salesforce%20Classic%20UI,Click%20Save.)
- [Configure Salesforce as the Service Provider with SAML Single Sign-On](https://help.salesforce.com/articleView?id=sso_saml.htm&type=5&language=en_US)
- [Configure an Authentication Provider Using OpenID Connect](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_openid_connect.htm&type=5&language=en_US)
- [Single Sign-On Implementation Guide for Developers](https://developer.salesforce.com/docs/atlas.en-us.250.0.sso.meta/sso/sso_about.htm)
- [Identity Federation between Account Manager and Salesforce Identity](https://salesforce.vidyard.com/watch/2ywi4S53unu7PAi6o8bNJf?)
- [B2C Commerce Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/groups/0F93A000000DGi3SAG?tab=discussion&sort=LAST_MODIFIED_DATE_DESC)