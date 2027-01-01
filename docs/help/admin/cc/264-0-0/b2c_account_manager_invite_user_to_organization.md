---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c0d6d2b0751942c39f1b6c7dd6dc529854f661697e4cf6d3be7f539a5d3cacd
title: Add an Existing Account to Your Organization in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_invite_user_to_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_invite_user_to_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b70217e6836f4c0c0886f624e12acea9e815519aa4185f0d8be0927552402a0e
description: Account administrators add existing user accounts, such as partner accounts, to their organization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add an Existing Account to Your Organization in B2C Commerce

Account administrators add existing user accounts, such as partner accounts, to their organization.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of accounts.
3. Click **Add User**.
    
    The Email validation page opens.
4. In the **Email Address** field, enter the email address of the account you want to add to your organization. If your email provider supports subaddressing, you can enter a subaddress with a + sign in the email address. Subaddressing directs variations of an email address to a single inbox. For example, if you want to create a user account for a specific function, such as development, you can enter a subaddress such as `username+development@sample.com`. Subaddresses help you manage roles at a granular level. See [Manage Partner Account Access in Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_manage_partner_access.htm&release=264.0.0&type=5 "Account administrators can use Account Manager to manage access of user accounts invited to the administrator's organization (for example, a partner account). You can control which B2C Commerce applications the invited account can access.").
5. Click **Add**.
    
    If Account Manager can't find the account, the Add User page opens and you can create an account. See [Create a User Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_create_user.htm&release=264.0.0&type=5 "Account administrators create user accounts for the organizations that they belong to. Each account belongs to one or more organizations."). If Account Manager finds the account, you can click **Add** to add the account to your organization.
    
    If the user account is from another organization (for example, a partner account), the added account shows up in the user list of your organization under **Invited Users**. Account Manager emails the user about their membership in your organization.

Next, manage the account's access to B2C Commerce applications. See [Manage Partner Account Access in Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_manage_partner_access.htm&release=264.0.0&type=5 "Account administrators can use Account Manager to manage access of user accounts invited to the administrator's organization (for example, a partner account). You can control which B2C Commerce applications the invited account can access.").