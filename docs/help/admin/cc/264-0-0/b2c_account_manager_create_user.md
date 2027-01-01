---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a82ac96412454bf9c0cee557411a9e3387bdb4f853c28da1fb71fdf8e4c58d42
title: Create a User Account in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_create_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_create_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65613f447aa66f19b78a297b924e3919936258bc37e81bb480d5773a01c9d5b7
description: Account administrators create user accounts for the organizations that they belong to. Each account belongs to one or more organizations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a User Account in Account Manager for B2C Commerce

Account administrators create user accounts for the organizations that they belong to. Each account belongs to one or more organizations.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If the email address already belongs to an account, add that account to your organization instead. See [Add an Existing Account to Your Organization in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_invite_user_to_organization.htm&release=264.0.0&type=5 "Account administrators add existing user accounts, such as partner accounts, to their organization.").

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **User**.
    
    The Users page opens, showing a list of email addresses for all users in your organizations.
3. Click **Add User**.
    
    The Email validation page opens.
4. Enter the email address and click **Add**.
    
    If Account Manager doesn't find an account, the Add User page opens. Enter the user's details.
5. On the Add User page, enter values for these fields.
    
    Email addresses accept only standard ASCII characters. Name fields and other text fields accept international characters.
    
    - **Email Address**. If your email provider supports subaddressing, you can use a + in the email address field.
    - **First Name**
    - **Last Name**
6. (Optional) Enter or select values for the following fields:
    - **Business Phone**
    - **Mobile Phone**
    - **Home Phone**
    - **Preferred Language**
7. To change the preselected organization, in the **Organizations** section, click **Add**.
    1. Search for organizations, and select each organization that the account belongs to.
    2. To apply the organizations to the user, click **Add**.
8. In the **Primary Organization** list, select the user's primary organization.
    
    Only account administrators for the primary organization can manage the user's account.
9. In the **Roles** section, click **Add** to open the **Assign Roles** window.
    
    If the user needs to access a Business Manager instance, select either **Business Manager User** or **Business Manager Administrator** under the **eCommerce Platform** section.
    
    1. Search for roles, and select each role that you want the user to have.
    2. To assign the roles to the user, click **Add**.
        
        Some roles, for example **Business Manager User** or **Business Manager Administrator**, need access to specific sandbox or primary instance group (PIG) instances and a role scope is required.
10. If the role needs access to an instance, add a role scope.
    
    1. Select the filter icon.
    2. In the **Add Instance Filters** tab, select an organization.
    3. Enter the names for the instances you want the user to have access to.
    4. Select the instances.
    5. Click **Add**.
    
    Users can check their assigned roles, including instance filters, on the Account Information page in Account Manager.
11. Click **Add**.
    
    Account Manager emails the user an activation link. See [Activate Your Account in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_activate_account.htm&release=264.0.0&type=5 "Activate your B2C Commerce account by setting a password in Account Manager. After your account administrator creates your account, Account Manager sends you an email with an activation link."). The user's email address immediately appears in your list of users.

#### See Also

- [Account Manager Roles for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_roles.htm&release=264.0.0&type=5 "Account Manager roles control which B2C Commerce services an account can use and what it can do in each service. Some roles are scoped to an organization, and others to specific Business Manager instances.")
- [Edit a User Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_user.htm&release=264.0.0&type=5 "Account administrators can edit the details, access permissions, and status of user accounts in their organization.")
- [Manage B2C Commerce Users with Account Manager](https://www.youtube.com/watch?v=MaWiLbyC55E&list=PLFNbZmUNjID7UuW9nGFwbNgAVF3yNlu3v&index=5&pp=iAQB)
- [Enable Business Manager User Permissions for B2C Commerce](https://www.youtube.com/watch?v=yIRMhv_EevI&list=PLFNbZmUNjID7UuW9nGFwbNgAVF3yNlu3v&index=6&pp=iAQB)