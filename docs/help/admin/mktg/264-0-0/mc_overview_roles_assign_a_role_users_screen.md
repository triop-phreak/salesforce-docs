---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 310065d88246ce315fa7b55d71f84981362cf503e9f49a76c5b46dd2c23071fb
title: Assign a Role and Permissions from the Users Screen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_roles_assign_a_role_users_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_roles_assign_a_role_users_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a4c040ec6deabadc5ce733c341de9cc23012aaf93846d99efcb680bfbca71aa
description: Assign your users a role and specific permissions from the Users screen in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Assign a Role and Permissions from the Users Screen

Assign your users a role and specific permissions from the Users screen in Marketing Cloud Engagement.

To assign a role to a user, you must meet one of these conditions.

- Administrator role
- Manage Roles permission enabled in Email permissions
- Core, Advanced, or Enterprise 1.0 user with the Add Users to Account permission

1. In the app switcher, hover over your name and click **Setup**.
2. Click **Users**.
3. Find the user and select the checkbox next to the name. Use the search field or page through the available options.
4. Click **Manage Roles**.
5. Select whether you assign the role directly to the user or in the context of a specific business unit in the **Business Unit** dropdown.
    
    This step applies only to Enterprise accounts. Roles assigned directly to users retain that role for all business units.
6. Click **Edit Roles**. Select the checkbox next to the appropriate roles to assign.
7. Click **Save**.
8. To edit specific permissions for that user, click **Edit Permissions** and select the checkboxes next to permissions to assign.
9. Click **Save**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_warning.png)

Warning Don’t assign all permissions to a user. All permissions assignment creates conflicts and makes features inaccessible.