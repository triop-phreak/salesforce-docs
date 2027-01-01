---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b79394b759376b62836f6735435fe751ed5cdddf10022f7a430b0d31fc5386e
title: Delete an Account in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_delete_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_delete_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1de401e04f5416807e0f16c2978c11c66a0f8db5636b1238b6ea79a6e3cf2bfa
description: Prevent the user from logging in to services that require Account Manager credentials. Account Manager keeps the user record for security-related reasons, so you can undelete the account until it's purged.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete an Account in Account Manager for B2C Commerce

Prevent the user from logging in to services that require Account Manager credentials. Account Manager keeps the user record for security-related reasons, so you can undelete the account until it's purged.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You can delete an account only if you're an account administrator and the account is within one of your organizations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To improve security, if a user is logged in and you delete their account, the user session is automatically invalidated.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of accounts.
3. Click **Delete** next to the user whose account you want to delete.
    
    A dialog box asks you to confirm that you want to delete the user's account. If you click **Cancel**, the delete operation is canceled, and the user's account isn't deleted.
4. Click **Delete**.
    
    The account is deleted. If the account is linked to a Salesforce Identity account, Account Manager cancels that link.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

- Users in the **Deleted** state for more than 180 days are automatically purged.
- After they log in, administrators see a warning banner when users in their organization stay in the **Deleted** state for more than 90 days.
- When the **Deleted Users Only** filter is selected in the User List page, a warning tooltip appears next to users with a deleted status that exceeds 90 days. The tooltip message states the number of days until Account Manager purges the user.
- Undelete users before they are automatically purged. See [Undelete an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_undelete_account.htm&release=264.0.0&type=5 "Restore an account that was deleted by mistake or as a security precaution. Only account administrators can undelete an account.").

#### See Also

- [Purge an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_account.htm&release=264.0.0&type=5 "Remove the user record from the Account Manager database. You can purge an account only if you're an account administrator and the account is within one of your organizations.")