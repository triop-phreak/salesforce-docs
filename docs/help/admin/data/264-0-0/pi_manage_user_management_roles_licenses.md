---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc23c0e86ef8008e405308d0ad51c44a2cc20042abb1524cc5197664d40e9d89
title: Managing Roles and Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_roles_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b2f5694d5190953cbfa9d8de0bb7b34d7a057823101f4cc6bd4e696de350f33
description: A role is a set of application permissions that determines which features of Apromore a user can access. Each permission grants a specific capability, and when you assign a role to a user, you grant them every permission in that role.
products:
  - Data 360
release: "264"
---
# Managing Roles and Licenses

A role is a set of application permissions that determines which features of Apromore a user can access. Each permission grants a specific capability, and when you assign a role to a user, you grant them every permission in that role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

A role is a set of application permissions that determines which features of Apromore a user can access. Each permission grants a specific capability, such as creating models, filtering logs, or viewing dashboards. When you assign a role to a user, you grant them every permission in that role.

Permission selections are linked: selecting an Edit permission automatically selects the corresponding View permission, and deselecting a View permission automatically deselects the corresponding Edit permission.

For more information, see [License, Role, and Permission Matrix](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_matrix.htm&release=264.0.0&type=5 "Review which roles come with each Apromore license and which permissions each standard role includes. Use this matrix to choose the right license and role for your users and to see which permissions you add to a role manually.").

- **[Create a Role](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_create.htm&release=264.0.0&type=5)**  
    Create a role to define the exact permissions that users need to perform their jobs. Select the required permissions from a license template, and then assign the new role to users.
- **[View Role Information](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_view.htm&release=264.0.0&type=5)**  
    View a role to see its license, permissions, and assigned users. Use this information to confirm what access the role grants before you edit it or assign it to more users.
- **[Edit a Role](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_edit.htm&release=264.0.0&type=5)**  
    Adjust the permissions or name of a role to change what its users can do in Apromore. Your changes apply to every user assigned to the role, so you update access for many users at once.
- **[Delete a Role](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_delete.htm&release=264.0.0&type=5)**  
    Delete a role to remove it when it's no longer needed. Reassign its users to another role first, so they don't lose the permissions they still need.
- **[View License Information](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_license_view.htm&release=264.0.0&type=5)**  
    View license information to see each license type and how many licenses are in use. Check the Assigned and Max counts to confirm available licenses before you assign roles to users.
- **[Download License Report](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_license_report.htm&release=264.0.0&type=5)**  
    Download a license report to save a record of who uses a license as an XLSX file. Use the report for auditing, reporting, or offline review.
- **[Understand License Limits](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_limits.htm&release=264.0.0&type=5)**  
    A license is a template that defines the permissions available for a role. Every user is mapped to a license, and each role is associated with a license template. Monitor your license limits to ensure that users can log in and access the features they need.
- **[License, Role, and Permission Matrix](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_matrix.htm&release=264.0.0&type=5)**  
    Review which roles come with each Apromore license and which permissions each standard role includes. Use this matrix to choose the right license and role for your users and to see which permissions you add to a role manually.