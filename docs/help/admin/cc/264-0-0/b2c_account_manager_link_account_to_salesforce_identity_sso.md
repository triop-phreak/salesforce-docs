---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46a967c33adf142b0ad3acb107fe606727cecc55f70c4a3a96001014bb049bb1
title: Link Your Account Manager Account to Salesforce Identity in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_link_account_to_salesforce_identity_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_link_account_to_salesforce_identity_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e689e8afa4ef1bfb4ad3684a070e1ac3588bb6068a83a1381d2fbefd052bb0ac
description: As an Account Manager user, link your own account to a Salesforce Identity account at login. Log in to Account Manager, choose to link with a Salesforce account, and confirm. Whether multifactor authentication is required depends on whether your organization sets Identity Federation to Allowed or Enforced.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Link Your Account Manager Account to Salesforce Identity in B2C Commerce

As an Account Manager user, link your own account to a Salesforce Identity account at login. Log in to Account Manager, choose to link with a Salesforce account, and confirm. Whether multifactor authentication is required depends on whether your organization sets Identity Federation to Allowed or Enforced.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In a web browser, go to [https://account.demandware.com](https://account.demandware.com/).
2. Enter your username (email address).
3. Click **LOG IN**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If Identity Federation with Salesforce Identity is set to **Enforced** as part of Organization configuration, you're redirected to Salesforce Identity to enter your password.
4. Enter your password.
5. Click **LOG IN**.
6. If your organization requires it, verify your identity with multifactor authentication (MFA).
    
    If you've already registered an MFA verification method, provide your method to finish logging in. If you haven't registered a method, you're prompted to do so before you're able to log in. See [Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is an extra layer of protection beyond a single password.").
7. Click **LINK ACCOUNT**.
    
    You're now redirected to Salesforce. After you successfully log in to Salesforce, you return to Account Manager.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)
    
    Warning Linking your Account Manager account with a Salesforce account can change your Account Manager username to the email address of your Salesforce account. The confirmation page shows the new username. If you don't want your Account Manager username changed, you can cancel this procedure and contact your account administrator.
8. To finish linking accounts, click **CONTINUE**. To cancel, click **CANCEL**.

What happens after you link depends on how your organization sets Identity Federation. For a definition of each setting, see [Identity Federation with Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. Account Manager uses identity federation to enhance security and the app login experience.").

If a user is reset or deleted, the link is removed. After reactivation, the user logs in with MFA to restore it.

If you're an administrator, review the user provisioning options for Account Manager identity federation. See [User Provisioning Options for Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5 "With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).").

#### See Also

- [Log In with Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_log_in_with_identity_federation_enforced.htm&release=264.0.0&type=5 "When your organization uses identity federation, you receive an email with a login link. How you log in depends on whether identity federation is enforced or allowed for your organization.")
- [Identity Federation FAQ and Troubleshooting for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5 "Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.")