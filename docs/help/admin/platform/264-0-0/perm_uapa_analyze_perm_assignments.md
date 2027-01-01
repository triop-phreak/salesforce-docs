---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ff46c908753e911e8e81ca5164ecb17b0be4e263258fc0814003e1d67830f4f
title: Analyze Your Permission Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_analyze_perm_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_analyze_perm_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0973709d5367d0f105ab9c6892cd944c16f9212acfe3d4f39f64b282605ab9f8
description: Review your org’s permission assignments using the to quickly determine the permissions that a user has and the configuration that grants a specific permission.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Analyze Your Permission Assignments

Review your org’s permission assignments using the to quickly determine the permissions that a user has and the configuration that grants a specific permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

## Analyze Permissions Assigned to a User

For example, you want to see all the permissions a specific user has. Use the Analyze by User feature to review all the profiles and permission sets assigned to that user. You can also see the source of specific user permissions by clicking ![Information icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/uapa-info-icon.png). The window that appears shows the profile or permission sets, or both, that grant access.

User permissions display in categories by standard object, custom object, setup entity access, and user permission.

## Analyze by Assigned Permissions

The User Access and Permissions Assistant provides a variety of filters to help you view all users who are assigned the permission that you select. Information that shows for each permission includes the full name, username, alias, profile, active status, and last login for each user assigned that permission.

![Analysis of user object permissions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/uapa-analyze-perms-object.png)

For example, you want to find a list of all staff with the Manage Users permission. Use Analyze by Permission to filter by the Manage Users permission and review the information on each user with that permission.

## Analyze Permission Set Group Details

These details include combined user, standard object, custom object, and setup entity access permissions. You can also view the permission sets in each permission set group and the users the group is assigned to.

![Analysis of a permission set group details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/uapa-analyze-permission-set-group.png)

For example, you want to see what permissions are enabled as part of a specific permission set group. Use Analyze by Permission Set Group to view all combined permissions included in the permission set group and the users who are assigned the permissions.

- **[Analyze User Permissions](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_analyze_user_perms.htm&release=264.0.0&type=5)**  
    Find the permissions assigned to the selected user using the User Access and Permissions Assistant app.
- **[Analyze Object Permissions](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_analyze_object_perms.htm&release=264.0.0&type=5)**  
    Find the permission types that are assigned to your selected object using the User Access and Permissions Assistant app.
- **[Analyze Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_analyze_permset_groups.htm&release=264.0.0&type=5)**  
    Find details about permission set groups using the User Access and Permissions Assistant app.