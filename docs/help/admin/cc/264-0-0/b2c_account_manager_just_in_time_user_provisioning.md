---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e23c175a64447c045295aa18fa91867c86c855d4d8060ee33036536a12d3cab0
title: User Provisioning Options for Account Manager Identity Federation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_just_in_time_user_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 120b082f7f472e06cbb3b5cffba620bcf7a5bc957a8bfbed5c362f9e3f3dc5ea
description: With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# User Provisioning Options for Account Manager Identity Federation

With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Just-in-Time User Provisioning

Just-in-time user provisioning creates user accounts in Account Manager automatically, so admins don't add users manually. It also links the account with the Salesforce Identity account used for SSO.

Just-in-time user provisioning requires that you set identity federation to **Allowed** or **Enforced**. It also requires the user to verify their Salesforce My Domain. Just-in-time user provisioning is supported with third-party Identity and Access Management (IAM) using Salesforce Identity. This requires that Salesforce Identity is also configured for just-in-time provisioning.

After a user is automatically provisioned, the admin can assign roles. By default, roles aren't assigned as part of just-in-time user provisioning.

## Automated Linking for Unlinked Accounts

If you don't want to use just-in-time provisioning, create user accounts in Account Manager and let them link automatically. When the new user first logs in with SSO, their Account Manager account activates and links to their Salesforce Identity account or third-party IAM that uses Salesforce Identity.

You can also use this approach with existing Account Manager users. When the user performs SSO, Account Manager links their account to their Salesforce Identity account. For security purposes, existing users must authenticate with their Account Manager credentials before Account Manager links their account. If the user has a multifactor authentication (MFA) verifier registered, they must submit the MFA verification to link the accounts.

After Account Manager links the user's Account Manager account to their Salesforce Identity account, Account Manager changes the user's username to the email address of their Salesforce Identity account.

#### See Also

- [Configure Account Manager for Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.")
- [Salesforce My Domain and Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_my_domain_and_identity_federation.htm&release=264.0.0&type=5 "Account Manager for B2C Commerce uses Salesforce My Domain to identify the subdomain of a user's Salesforce org. Whether a user must verify My Domain depends on how their account is set up.")
- [Just-in-Time Provisioning for Security Assertion Markup Language (SAML)](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&type=5&language=en_US)