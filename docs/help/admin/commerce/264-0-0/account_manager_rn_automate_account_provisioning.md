---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aed459a9560530d12f692c28675de44c94316f8900d85cd7858e65b45863c68b
title: Automate Account Provisioning with Just-In-Time User Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_automate_account_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_automate_account_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 027a73af492fc3734e161aa820cfa87d97557d70b5303869acc7313e740fb37d
description: The Just-in-time user provisioning setting enables automated account provisioning and linking for new Account Manager user accounts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Automate Account Provisioning with Just-In-Time User Provisioning

The Just-in-time user provisioning setting enables automated account provisioning and linking for new Account Manager user accounts.

**Why:** With Just-in-time user provisioning, Account Manager administrators don’t need to pre-populate users in Account Manager. After users are automatically provisioned, the account administrator can assign roles to these users.

**How:** Enable Just-in-time user provisioning in The Account Manager Organization Details page. Make sure Identity Federation is set to Enabled or Allowed and Salesforce My Domain is verified.

With Just-in-time user provisioning active, the Account Manager login flow for new users automatically creates and activates a user account in Account Manager. The flow also links the user’s Account Manager account with the user’s Salesforce Identity account that they use for single sign-on (SSO). Just-in-time user provisioning also supports SSO established through third-party IAM using Salesforce Identity.

**See Also**

- [Just-In-Time User Provisioning](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&language=en_US)
- [Automated Linking for Unlinked Accounts](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_automated_linking_for_unlinked_accounts.htm&language=en_US)
- [Log in with Identity Federation Enforced](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_log_in_with_identity_federation_enforced.htm&language=en_US)
- [Log in with Identity Federation Allowed](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_log_in_with_identity_federation_allowed.htm&language=en_US)