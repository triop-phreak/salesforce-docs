---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a92f1a4e6df6b3bb487d59feaa99fe1eedb82a0517f4672ae762887c1255d8d2
title: Undelete an Account in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_undelete_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_undelete_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47c799b015831d2d9d2ac280e16fea1eb1bb81e38c507814d476ab5013d8c7f3
description: Restore an account that was deleted by mistake or as a security precaution. Only account administrators can undelete an account.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Undelete an Account in Account Manager for B2C Commerce

Restore an account that was deleted by mistake or as a security precaution. Only account administrators can undelete an account.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of accounts.
3. In the **Filter by status** list, select **Deleted Users Only**.
4. Click **Undelete** next to the user whose account you want to undelete.
    
    A dialog box asks you to confirm that you want to undelete the user's account. If you click **Cancel**, the undelete operation is canceled, and the user's account remains deleted.
5. Click **Undelete**.
    
    Account Manager restores the account. If the deleted account was linked to Salesforce Identity (SSO), Account Manager cancels the link to Salesforce Identity. To link the account, the user registers a verification method for multifactor authentication (MFA) with Account Manager. This action is a one-time requirement for the account.

#### See Also

- [Delete an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_delete_account.htm&release=264.0.0&type=5 "Prevent the user from logging in to services that require Account Manager credentials. Account Manager keeps the user record for security-related reasons, so you can undelete the account until it's purged.")
- [Purge an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_account.htm&release=264.0.0&type=5 "Remove the user record from the Account Manager database. You can purge an account only if you're an account administrator and the account is within one of your organizations.")
- [Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is an extra layer of protection beyond a single password.")