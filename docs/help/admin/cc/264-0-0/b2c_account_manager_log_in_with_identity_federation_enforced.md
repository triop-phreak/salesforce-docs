---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 898456b3da5de7a9427f8de2d70717fed82907e5b44745b0d69638372636bf2b
title: Log In with Identity Federation in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_log_in_with_identity_federation_enforced.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_log_in_with_identity_federation_enforced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cdd4c043e354bc8c4ba706ea128df0ca1160e46ce24195c508ac6935e09e934
description: When your organization uses identity federation, you receive an email with a login link. How you log in depends on whether identity federation is enforced or allowed for your organization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Log In with Identity Federation in B2C Commerce

When your organization uses identity federation, you receive an email with a login link. How you log in depends on whether identity federation is enforced or allowed for your organization.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Account Manager sends you an email in these cases.

- An admin creates or resets your user account with Salesforce Identity Management (SFIDM), and identity federation is either allowed or enforced.
- You link your account to SFIDM.

If identity federation is allowed and you already have an account, the email describes your options to either link your account or log in with your Account Manager credentials.

1. In the email, click **Login Page**.
2. Log in based on your organization's identity federation setting.
    
    | Setting | Action |
    | --- | --- |
    | Enforced | Click **Link for Single Sign-On**. Enter the email address associated with your Salesforce ID or third-party identity provider and authenticate your account. If your username is different from your email address, enter the username associated with your Salesforce ID or third-party identity provider. |
    | Allowed | To link your account to your Salesforce Identity, click **Link for Single Sign-On**. To log in without linking, enter your Account Manager credentials. |
    
    ![Account Manager login page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_login.png)

#### See Also

- [Link Your Account Manager Account to Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_link_account_to_salesforce_identity_sso.htm&release=264.0.0&type=5 "As an Account Manager user, link your own account to a Salesforce Identity account at login. Log in to Account Manager, choose to link with a Salesforce account, and confirm. Whether multifactor authentication is required depends on whether your organization sets Identity Federation to Allowed or Enforced.")
- [How SSO Data Flows Between Account Manager and Your Identity Provider](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5 "Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.")