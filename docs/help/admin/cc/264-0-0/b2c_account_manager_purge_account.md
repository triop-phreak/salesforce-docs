---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c82007f18837136d0459d89bd39e19e0f6758a3953e13bee0cc4d4a25721ffa0
title: Purge an Account in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_purge_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54c73a42d6f1d778bab2c9c0a5350419e199debbeb0684a1b1f33a43913753f5
description: Remove the user record from the Account Manager database. You can purge an account only if you're an account administrator and the account is within one of your organizations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Purge an Account in Account Manager for B2C Commerce

Remove the user record from the Account Manager database. You can purge an account only if you're an account administrator and the account is within one of your organizations.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Purged accounts can't be restored.

Before you purge an account, check that the account you want to purge is deleted. Only deleted accounts can be purged.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of accounts.
3. In the **Filter by status** list, select **Deleted Users Only**.
4. Click **Purge** next to the user whose account you want to purge.
    
    A dialog box opens, asking you to confirm that you want to purge the user's account. If you click **Cancel**, the purge operation is canceled, and the user's account isn't purged.
5. Click **Purge**.
    
    The account is now purged.

If a user is purged and you want to recreate the user with the same login username, complete one of the following options. Don't complete both options.

1. Option 1: Delete the user in Business Manager.
2. Option 2: Request to have an admin recreate the user in Account Manager and update the user's universally unique identifier (UUID) in their Business Manager user profile. To update the Business Manager user profile:
    1. In Business Manager, click **App Launcher** ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Users**.
    2. Select the user.
    3. Locate the user's Account Manager User ID and compare with the User ID for the user in the Account Manager User Details page. The values must match.
    4. If necessary, update the value in Business Manager to match the Account Manager value.

#### See Also

- [Delete an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_delete_account.htm&release=264.0.0&type=5 "Prevent the user from logging in to services that require Account Manager credentials. Account Manager keeps the user record for security-related reasons, so you can undelete the account until it's purged.")
- [Undelete an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_undelete_account.htm&release=264.0.0&type=5 "Restore an account that was deleted by mistake or as a security precaution. Only account administrators can undelete an account.")