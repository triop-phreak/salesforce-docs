---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2bf79f3c9eeec11b204897b93dbd84dbc35f686ac8db61c36727bbfc327ed016
title: Set up Your Government Cloud Account
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gov-cloud/gov-cloud-account-setup.md
canonical_url: https://docs.mulesoft.com/gov-cloud/gov-cloud-account-setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ea552f21db8ba8bee4ed85421dc59dd26c1ccc6591294beac0a0e809e916585e
description: MuleSoft Documentation Site
products:
  - MuleSoft Government Cloud
latest: true
---
---
product: MuleSoft Government Cloud
---

# Set up Your Government Cloud Account

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you set up your account, Government Cloud works with your identity provider (IdP) to enable
single sign-on (SSO) for users in your agency. Instead of using the Anypoint Platform sign-in page,
your users sign in to the SSO system to access Anypoint Platform.

When you purchase Government Cloud, your Customer Success Manager sends you onboarding instructions
and access to the [Salesforce Help](https://help.salesforce.com).

To configure your IdP to work with Government Cloud:

1.  Verify that you have access to the Support Portal.

    If not, contact your Customer Success Manager for credentials.

2.  In the Support Portal, click **Create New Case**.

3.  Enter your Support Center credentials and click **Log in**.

4.  Request to configure the connection to your external identity provider for your organization to
    enable SSO.

5.  Provide the required information about your IdP and any additional information, if applicable.

    For the required information, see the documentation that applies to the SSO standard you use:

    - [OpenID Connect](https://docs.mulesoft.com/access-management/conf-openid-connect-task)

    - [SAML](https://docs.mulesoft.com/access-management/conf-saml-sso)

Using the information you provide, MuleSoft Support configures the connection to your IdP to enable
SSO for your organization.

> [!IMPORTANT] Government Cloud does not support the configuration of local users, for which
> usernames and encrypted passwords are stored outside of Government Cloud.
