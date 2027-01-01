---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d71e293af96af0a37d1143c196fdb9a729460a015fbaaeb5e4a11289d28c90
title: Identity Federation with Salesforce Identity in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_identity_federation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_identity_federation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3ca46f45f670b70b0a53d6a176206a26c593ec9636d236870c2cd9e449648a2
description: With identity federation, users access multiple applications or systems with a single set of credentials. Account Manager uses identity federation to enhance security and the app login experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Identity Federation with Salesforce Identity in B2C Commerce

With identity federation, users access multiple applications or systems with a single set of credentials. Account Manager uses identity federation to enhance security and the app login experience.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you enable identity federation in Account Manager, review the three settings and their impact on your federated user experience:

- **Allowed**: A user can decline to link their Account Manager account with Salesforce Identity and still log in to B2C Commerce with an Account Manager account.
- **Enforced**: If a user declines to link their Account Manager account with Salesforce Identity, they can't log in to B2C Commerce with an Account Manager account.
- **Disabled**: Users can't link their Account Manager account with Salesforce Identity.

- **[Configure Account Manager for Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5)**  
    With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.
- **[Install Account Manager in Your Salesforce Org in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_install_account_manager_in_your_salesforce_org.htm&release=264.0.0&type=5)**  
    Configure the Salesforce org where you want to use identity federation.
- **[User Provisioning Options for Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5)**  
    With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).
- **[Salesforce My Domain and Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_my_domain_and_identity_federation.htm&release=264.0.0&type=5)**  
    Account Manager for B2C Commerce uses Salesforce My Domain to identify the subdomain of a user's Salesforce org. Whether a user must verify My Domain depends on how their account is set up.
- **[Identity Federation FAQ and Troubleshooting for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5)**  
    Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.