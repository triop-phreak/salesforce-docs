---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b49b1fcfe6bfcdf300a0773999fbbf7df30ac61855462b7778edff0608fca6a
title: Edit a User Account in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_edit_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 744f9079e675783f54cecbda98945b354a99e82d7185e3dea8f5efad5055d857
description: Account administrators can edit the details, access permissions, and status of user accounts in their organization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Edit a User Account in Account Manager for B2C Commerce

Account administrators can edit the details, access permissions, and status of user accounts in their organization.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To improve security, if a user is logged in and you edit their account, Account Manager ends their session, and the user logs in again.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Users**.
    
    The Users page opens, showing a list of email addresses for all users in your organizations.
3. In the **Organization Users** section, click the email address of the account you want to edit.
    
    The user profile opens.
4. (Optional) In the **Multi-Factor Verification** section, click the trash bin icon of the verification method you want to remove. For example, if a user loses or replaces a method, remove it so they can add a new method.
    
    Account Manager displays a message asking you to confirm that you want to remove the method. Click **Remove**.
5. (Optional) In the **Organizations** section, click **Add**.
    
    1. Search for organizations, and select each organization that the account belongs to.
    2. To apply the organizations to the user, click **Add**.
    
    Account Manager emails the user about their membership in the new organization.
6. (Optional) In the **Primary Organization** list, select the user's primary organization.
    
    Only account administrators for the primary organization can manage the user's account.
7. (Optional) In the **Roles** section, click **Add** to open the **Assign Roles** window.
    
    If the user needs to access a Business Manager instance, select either **Business Manager User** or **Business Manager Administrator** under the **eCommerce Platform** section.
    
    1. Search for roles, and select each role that you want the user to have.
    2. To assign the roles to the user, click **Add**.
        
        Some roles, for example **Business Manager User** or **Business Manager Administrator**, need access to specific sandbox or primary instance group (PIG) instances and a role scope is required.
8. If the role needs access to an instance, add a role scope.
    
    1. Select the filter icon.
    2. In the **Add Instance Filters** tab, select an organization.
    3. Enter the names for the instances you want the user to have access to.
    4. Select the instances.
    5. Click **Add**.
    
    Users can check their assigned roles, including instance filters, on the Account Information page in Account Manager.

#### See Also

- [Account Manager Roles for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_roles.htm&release=264.0.0&type=5 "Account Manager roles control which B2C Commerce services an account can use and what it can do in each service. Some roles are scoped to an organization, and others to specific Business Manager instances.")
- [Reset a User Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_user.htm&release=264.0.0&type=5 "Return a user's account to the state it was in when it was created, and unlink it from Salesforce Identity. The user must reactivate the account. Only account administrators can reset a user's account.")
- [Enable Business Manager User Permissions for B2C Commerce](https://www.youtube.com/watch?v=yIRMhv_EevI&list=PLFNbZmUNjID7UuW9nGFwbNgAVF3yNlu3v&index=6&pp=iAQB)