---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5070d1d5da2ba025aa9a6f23f04e260e5fdcfc317c27a8f15d296668f704ffec
title: Manage Partner Account Access in Account Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_manage_partner_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_manage_partner_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 612112447bbc882b288fde111dcb5ba17a85d4547942a61f8540209e9a4ba308
description: Account administrators can use Account Manager to manage access of user accounts invited to the administrator's organization (for example, a partner account). You can control which B2C Commerce applications the invited account can access.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Partner Account Access in Account Manager

Account administrators can use Account Manager to manage access of user accounts invited to the administrator's organization (for example, a partner account). You can control which B2C Commerce applications the invited account can access.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of accounts.
3. In the **Invited Users** list, click the email address or subaddress of the account whose access you want to manage. If an account has the Account Admin role, but you don't want the account to have Account Admin access in your organization, create a new account based on a subaddress. Then, assign a more limited role to that account. See [Add an Existing Account to Your Organization in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_invite_user_to_organization.htm&release=264.0.0&type=5 "Account administrators add existing user accounts, such as partner accounts, to their organization.").
4. In the **Roles** section, click **Add** to open the **Assign Roles** window.
5. In the **Assign Roles** window, search for roles, and select each role that you want to assign to the account.
6. Click **Add**.
7. Specify a role scope for all roles requiring access to an instance.
    1. Select the filter icon.
    2. In the **Add Instance Filters** tab, select an organization.
    3. Enter the names for the instances you want the user to have access to.
    4. Select the instances.
    5. Click **Add**.
8. (Optional) To revoke the account's access to your organization, in the **Organizations** section, click the trash icon.