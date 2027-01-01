---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d867aec47ec773c35b3f22b45cafd0ca0683a4a02a533e6b1cfa0dcc23461b0
title: Reset a User Account in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_reset_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c55f62d1059c2392f413295c40f9887b9adbd5600f54ba6f3cd8bb4a8506f3
description: Return a user's account to the state it was in when it was created, and unlink it from Salesforce Identity. The user must reactivate the account. Only account administrators can reset a user's account.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Reset a User Account in Account Manager for B2C Commerce

Return a user's account to the state it was in when it was created, and unlink it from Salesforce Identity. The user must reactivate the account. Only account administrators can reset a user's account.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If a user is logged in and you reset their account, their user session is automatically invalidated. To continue their session, the user must log in again.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of accounts.
3. Click **Reset** next to the user whose account you want to reset.
    
    A dialog box asks you to confirm that you want to reset the user's account. If you click **Cancel**, the reset operation is canceled, and the user's account isn't modified.
4. Click **Reset**.
    
    Account Manager resets the user's account. If the account is linked to Salesforce Identity, Account Manager cancels the link. Account Manager sends a message to the user's email address. This email message contains an activation URL, which serves as a starting point for the user to activate the account. On the Users page, a message next to the user's account confirms the reset and shows the activation URL.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If a user is reactivated, they register a verification method for multifactor authentication (MFA) with Account Manager one time to complete the linking.

#### See Also

- [Activate Your Account in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_activate_account.htm&release=264.0.0&type=5 "Activate your B2C Commerce account by setting a password in Account Manager. After your account administrator creates your account, Account Manager sends you an email with an activation link.")
- [Unlock an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_unlock_account.htm&release=264.0.0&type=5 "End the 30-minute lock that Account Manager applies after six unsuccessful login attempts. An account administrator can unlock locked accounts within the administrator's organizations.")
- [Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is an extra layer of protection beyond a single password.")