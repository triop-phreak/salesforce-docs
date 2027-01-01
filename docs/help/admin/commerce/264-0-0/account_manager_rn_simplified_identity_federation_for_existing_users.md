---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d03b2ca335b36c9679bee8f669d5d37e1716743652783467c19d39669ef1cb44
title: Simplified Identity Federation for Existing Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_simplified_identity_federation_for_existing_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_simplified_identity_federation_for_existing_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d369d65b07fdbe33985caeda571e9acf87da361ca74fc3c4b5cee4f0cecd4c9
description: Account Manager now supports automatic activation and linking for new user accounts. This change improves the single sign-on (SSO) user experience by making it simpler and faster.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Simplified Identity Federation for Existing Users

Account Manager now supports automatic activation and linking for new user accounts. This change improves the single sign-on (SSO) user experience by making it simpler and faster.

**Why:** With Just-in-time user provisioning, Account Manager administrators don’t need to pre-populate users in Account Manager. After users are automatically provisioned, the account administrator can assign roles to these users.

**How:** To use automatic activation and linking, your Account Manager administrator creates a user account in Account Manager. When the new User in an Initialize state performs SSO, their Account Manager account is automatically activated and linked to their Salesforce Identity account or third-party IAM that uses Salesforce Identity.

When an active Account Manager user in an enabled state performs SSO, their accounts are also automatically linked with their Salesforce Identity account. For security purposes, these users must authenticate with their Account Manager credentials before their accounts are linked. If they have an MFA verifier registered, they must submit their MFA verification to link their accounts.

**See Also**

- [Identity Federation with Salesforce Identity](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_identity_federation.htm&language=en_US)
- [Just-In-Time User Provisioning](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_tine_user_provisioning.htm&language=en_US)