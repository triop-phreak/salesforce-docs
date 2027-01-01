---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c1278c777e94b5bf6ebeeccff6243dbb252a92ef89fec2410bb5368f69262b
title: Permissions, Users, and Roles in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97aed542c9744b5b29383d3af45e6dcc85fcf3c0077e67135e384d2317471a79
description: To keep B2C Commerce secure and efficient, assign and restrict access based on the roles you define. Users with write access to the Users and Roles & Permissions Business Manager modules (the Administrator role has these by default) can manage users and permissions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Permissions, Users, and Roles in B2C Commerce

To keep B2C Commerce secure and efficient, assign and restrict access based on the roles you define. Users with write access to the **Users** and **Roles & Permissions** Business Manager modules (the Administrator role has these by default) can manage users and permissions.

## How B2C Commerce Users, Roles, and Permissions Work

In B2C Commerce, you control access by assigning roles to users. A role is a named group of permissions. When you assign roles that match each user's job, users see only the Business Manager modules they need. This approach limits confusion and increases security.

A role can include permissions for Business Manager modules, functional areas, locales, WebDAV access, and price adjustment limits. The Administrator role includes write access to the Users and Roles & Permissions modules by default.

## Where to Manage B2C Commerce Users and Roles

In Business Manager, open the App Launcher, and then select **Administration** | **Organization**. Define your organization profile first, including the default UI language and default data language, and then add users. Manage users under Users and manage roles under Roles & Permissions. When you add a user, assign roles that give access to only the modules that the user needs.

## Restrict Access to a B2C Commerce Storefront

To restrict access to your B2C Commerce storefront during testing and development, configure password protection for the storefront.

- **[Define Your Organization Profile](https://help.salesforce.com/s/articleView?id=cc.b2c_organization_profile.htm&release=264.0.0&type=5)**  
    Before adding users to B2C Commerce, define your organization at the highest level, including setting the Default UI Language and Default Data Language for Business Manager. Storefront languages are set through site locales.
- **[Manage Salesforce B2C Commerce Users](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_demandware_platform_users.htm&release=264.0.0&type=5)**  
    When you add new B2C Commerce users (for example, Business Manager users), assign roles that restrict access to only the modules they need. Administrators who view the list of users can see when each user last logged in and the number of days since then. This information appears in the instance's time zone.
- **[Roles and Permissions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_roles_and_permissions.htm&release=264.0.0&type=5)**  
    We recommend limiting access to modules to only users who use the module. To restrict and grant access to modules, use roles and permissions. When you configure roles and permissions properly, a user who logs in to B2C Commerce sees only the modules that their job requires. This approach eliminates confusion and increases security.
- **[Import and Export Roles and Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_importing_and_exporting_roles_and_permissions.htm&release=264.0.0&type=5)**  
    Import and export access roles and users through the Site Import & Export module in B2C Commerce Business Manager.
- **[Storefront Password Protection and Login](https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_password_protection.htm&release=264.0.0&type=5)**  
    To prevent shoppers from finding your B2C Commerce storefront during development and testing, restrict access. Limit storefront access to merchants and other people involved in the project. This limit prevents crawlers and search engine robots from indexing your storefront and making it available to search engines. Password protection applies to dynamic pages only, not to static content such as images.