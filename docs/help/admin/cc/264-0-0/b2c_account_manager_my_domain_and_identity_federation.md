---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e8ca346186f91ddf5603bc49f3f97fb246afb090f8779c31724741654b01f89
title: Salesforce My Domain and Account Manager Identity Federation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_my_domain_and_identity_federation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_my_domain_and_identity_federation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8df643511f193dc681c560c86def61ea2201a9649acf89140122ea0defce6d1
description: Account Manager for B2C Commerce uses Salesforce My Domain to identify the subdomain of a user's Salesforce org. Whether a user must verify My Domain depends on how their account is set up.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Salesforce My Domain and Account Manager Identity Federation

Account Manager for B2C Commerce uses Salesforce My Domain to identify the subdomain of a user's Salesforce org. Whether a user must verify My Domain depends on how their account is set up.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Account Manager uses Salesforce My Domain to identify the subdomain of a user's org in Salesforce (Salesforce Identity Management (SFIDM)). If their organization's Salesforce My Domain is used by more than one Account Manager organization, users select their Account Manager organization during the SSO process. This one-time selection is required for account linking. For My Domain verification, the user's Account Manager and Salesforce org email address must match. To verify My Domain and use just-in-time user provisioning, a user logs in to their Salesforce My Domain and authenticates with their Salesforce Identity or third-party Identity and Access Management (IAM). Identity Federation of Account Manager with third-party IAM is done through Salesforce Identity. Account Manager doesn't directly integrate with third-party IAM.

Account Manager activation and account linking for users depend on how their account is set up.

- **Non-linked user account**: To link their account to SFIDM, Account Manager verifies that the My Domain of the user's primary organization matches the one used for SSO with SFIDM.
- **Existing account**: My Domain verification isn't required, but the user's primary organization's My Domain must match the one that was used for SSO with SFIDM.
- **Just-in-time user provisioning**: Salesforce My Domain is verified during just-in-time user provisioning.

#### See Also

- [Configure Account Manager for Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.")
- [User Provisioning Options for Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5 "With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).")
- [Link Your Account Manager Account to Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_link_account_to_salesforce_identity_sso.htm&release=264.0.0&type=5 "As an Account Manager user, link your own account to a Salesforce Identity account at login. Log in to Account Manager, choose to link with a Salesforce account, and confirm. Whether multifactor authentication is required depends on whether your organization sets Identity Federation to Allowed or Enforced.")