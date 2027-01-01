---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3023b174de06f68e763802ad7bfab789bafca9d54a490787419fdf9336fb2486
title: Identity Federation FAQ and Troubleshooting for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_idfed_faq_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14246127fe8ef6db809c688572894babd4c86ff02eb7e57d8528d27e7bb1c25d
description: Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Identity Federation FAQ and Troubleshooting for B2C Commerce

Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Where Can I Find Login Flow Details for Different SSO and Identity Federation Scenarios?

For a detailed overview of the login flow with Salesforce Identity, see [How SSO Data Flows Between Account Manager and Your Identity Provider](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_sso_workflow.htm&release=264.0.0&type=5 "Learn how data flows through the configurations when you integrate B2C Commerce Account Manager and other Salesforce applications with your identity provider.").

## Why Don't I See Account Manager as a Connected App in My Salesforce org?

Account Manager appears as a connected app after you configure identity federation. See [Install Account Manager in Your Salesforce Org in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_install_account_manager_in_your_salesforce_org.htm&release=264.0.0&type=5 "Configure the Salesforce org where you want to use identity federation.").

## What Happens When a User Is Assigned to Multiple Organizations?

If you're assigned to multiple organizations, the settings of your primary organization determine whether Salesforce Identity or Account Manager is used for authentication.

## Do I Still Have to Create Users in Account Manager When I Turn On Salesforce Identity?

If just-in-time user provisioning is configured in Account Manager, creating users in Account Manager isn't required. Otherwise, create users in Account Manager. See [just-in-time user provisioning](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5 "With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).").

## What Happens When My User Account in Salesforce Has a Different Email Address Than My User Account in Account Manager?

Linking an Account Manager account to a Salesforce account updates the Account Manager username to match the Salesforce account's email address.

## Can You Unlink a User from Salesforce Identity?

Unlink a user from Salesforce Identity on the user list page in the Account Manager UI. Clicking the reset link in the user table unlinks the account and sends an activation email to the user.

## What Happens When You Turn Off Salesforce Identity Again?

Reset users in Account Manager. The Account Manager administrators reset users' accounts. When a user account is reset, the user receives an activation email with instructions to reactivate their accounts. Upon activation, users log in directly to Account Manager.

## How Do I Turn Off Enforced Identity Federation When My Identity Provider Is Down?

If your AM Org setting has Identity Federation Enforced and your customer IdP (for example, Ping) is down, you have two options to switch from enforced to disabled. An invited user with the Access Administration role to this org can change the settings, provided their primary org isn't using the impacted IdP. Alternatively, contact Salesforce support to change the Identity Federation setting. After switching, [reset all users](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_user.htm&release=264.0.0&type=5 "Return a user's account to the state it was in when it was created, and unlink it from Salesforce Identity. The user must reactivate the account. Only account administrators can reset a user's account.") so that they can either link their account to the new setting or log in with Account Manager credentials.

## What Happens When the User Email Is Changed in Salesforce Identity?

The change is also reflected in Account Manager during the next login. This ensures that both systems remain synchronized with the correct email address.

## Can You Change the "Salesforce My Domain Subdomain Name"?

Yes. You can change the "Salesforce My Domain Subdomain Name," but a reset of the Salesforce Identity integration is required. To do this:

1. Disable Identity Federation for the organization.
2. Save the page.
3. Reenable Salesforce Identity Federation.
4. Set the new "Salesforce My Domain Subdomain Name."
5. Reset the users to link their accounts to the new subdomain or log in with Account Manager credentials.

## Why Can't I Access WebDAV, Cartridge Upload, Pipeline Debugger, Script Debugger, or a Protected Storefront After I Link My Account with Salesforce Identity?

WebDAV, cartridge upload, pipeline debugger, script debugger, or a protected storefront don't support SSO or federation. Use an access key as the password for these clients instead. Access keys expire after one year. If entered incorrectly six times, you can't use that access key in that authentication scope. See [Create an Access Key for Logins for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_access_keys_for_business_manager.htm&type=5&language=en_US).

## Why Can't My Users Log In with Okta SSO?

If your users can't log in, [review the SAML login history](https://help.salesforce.com/articleView?id=sso_saml_login_history.htm&type=5&language=en_US) to determine why. Use the [SAML Assertion Validator](https://help.salesforce.com/articleView?id=sso_saml_validation.htm&type=5&language=en_US) to troubleshoot errors in the SAML assertion.