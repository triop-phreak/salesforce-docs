---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6aacd1d4c1f7d6d12d5615689c4308d2f5b563d8fc1f0c2f86606fd14bb39ba
title: Manage Salesforce B2C Commerce Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_demandware_platform_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_demandware_platform_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c561fe6853240230b1d31fb04563bdb749f3a97f36bc234f1bdcc4e4fee5a1db
description: When you add new B2C Commerce users (for example, Business Manager users), assign roles that restrict access to only the modules they need. Administrators who view the list of users can see when each user last logged in and the number of days since then. This information appears in the instance's time zone.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Salesforce B2C Commerce Users

When you add new B2C Commerce users (for example, Business Manager users), assign roles that restrict access to only the modules they need. Administrators who view the list of users can see when each user last logged in and the number of days since then. This information appears in the instance's time zone.

## How B2C Commerce User Management Works

When you add a user in B2C Commerce, such as a Business Manager user, assign roles that give access to only the modules that the user needs. Both users and administrators can edit user information.

The permissions you need depend on the task. To manage login and credential information, you need permissions to the Users module. To manage roles and permissions, you need permissions to the Roles & Permissions module. To assign roles to users, you need permissions to both modules.

## Where to Manage B2C Commerce Users

In Business Manager, open the App Launcher, and then select **Administration** | **Organization** | **Users**. The list of users shows when each user last logged in and the number of days since then, in the instance's time zone. The languages available for a user's interface come from the data locales you manage in global preferences. If a user has no preferred locale, B2C Commerce uses the organization's preferred data and interface locales.

- **[Change User Information in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_changing_user_information.htm&release=264.0.0&type=5)**  
    Both users and administrators can edit user information in B2C Commerce.