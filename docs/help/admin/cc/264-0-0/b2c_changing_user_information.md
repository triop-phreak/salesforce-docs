---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4959d5409931016a71989ff908e0c5749b188360d7304c3414a5c8b4fd0f190
title: Change User Information in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_changing_user_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_changing_user_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21245d5f13c67840ca0d72dffcc6fe9fb6e0496b89ab54c3d8e598bfbead8073
description: Both users and administrators can edit user information in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Change User Information in B2C Commerce

Both users and administrators can edit user information in B2C Commerce.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

The data locales that you manage in the global preferences determine the languages available for the user interface. Also, the organization has a preferred data and user interface locale, which is the fallback for the user, if selected in the global preferences.

To manage user login and credential information, you need permissions to the Users module. To manage roles and permissions, you need permissions to the Roles & Permissions module. To assign roles to users, you need permissions to both the Users module and the Roles & Permissions module.

1. Open a user's account.
    1. For a non-administrative user, open Business Manager and click username at the top right of a Business Manager page.
    2. For an administrator, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Users** | **user**.
2. Search for the user.
3. Enable or disable the user.
4. Click **Change Password and Security Settings** (administrative user) or **Change Password and Security Question** (non-administrative user).
5. For an administrative user:
    1. Enter your password.
    2. Click **Generate**. Business Manager emails the user the new password.
6. For the non-administrative user:
    1. Click **Generate** or enter and reenter a new password.
    2. Select a new security question and enter its answer to change these settings.
7. Click **Apply**.
8. For the non-administrative user, click **<< Back to Profile**.
9. Click **Change Email**.
    1. Enter your password.
    2. Enter the new email address.
    3. Click **Apply**.
10. Change preferences:
    
    - **Preferred UI Locale**: select the locale to appear in the Business Manager user interface for this user.
    - **Preferred Data Locale**: select the locale to use for data creation and editing for this user. The storefront also uses this locale for this data.
11. Click **Apply**.
12. Select the **Roles** tab.
    
    To assign the Administrator role, use Account Manager.
    
    1. Click **Assign**.
    2. On the Select Roles page, select one or more user role IDs.
    3. Click **Assign** or **Unassign**.
13. Select the **Permissions** tab.
    1. To find a permission, use the filter.
    2. To export permissions, click **Export to CSV**.

#### See Also

- [Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5 "Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.")
- [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&release=264.0.0&type=5 "A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog.")