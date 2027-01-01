---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13977cc74a6b9abc31676696f870cb2dd6b923d19cfd23adba2c85caf71b37bf
title: Understand Key Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_key_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_key_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69fcde985402c5fe1da7de33baeecf84fc08665342525e03fcc8e6cffb031545
description: Learn how users, roles, permissions, licenses, and groups work together in Apromore to control application-wide capabilities and asset-level access.
products:
  - Data 360
release: "264"
---
# Understand Key Concepts

Learn how users, roles, permissions, licenses, and groups work together in Apromore to control application-wide capabilities and asset-level access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

## Users

A user is an individual account authenticated through Salesforce that accesses Apromore. Users can be assigned multiple roles, belong to one or more groups, and own files and folders. You can view users who attempt to log in at least once in Apromore. However, you can create, edit, or delete user accounts only in Salesforce.

## Roles and Permission Sets

A role (also called a permission set) is a collection of permissions that determines what features a user can access in Apromore. Users can be assigned up to 1,000 roles simultaneously, with the union of all permissions determining their overall access. Standard roles are created automatically at provisioning. You can manage them from either the Apromore UI or Salesforce, except the admin role, which you can't edit or delete. To create, edit, delete, or assign any role, you must have Salesforce Admin Permission set.

## Permissions

Permissions are granular boolean capabilities that control specific operations within Apromore. There are 36 available permissions, such as Create models, Filter logs, and Access API. You select permissions when creating or editing a role based on the available permission set license. Permission selections are linked: selecting an Edit permission automatically selects the corresponding View permission, and deselecting a View permission automatically deselects the corresponding Edit permission.

## Permission Set Licenses

Apromore provides five permission set license types: Apromore Analyst, Apromore Model Designer, Apromore Model Viewer, Apromore Viewer, and Apromore Admin. Each license type is associated with a Salesforce permission set license and a standard role. Every time you assign a Apromore role to a user, it consumes one permission set license. License tracking displays the number of assigned permission set licenses against the maximum available in Salesforce.

## Groups

Groups simplify access management. With groups, you grant permissions to files, folders, KPIs and metrics, and dashboards at the group level rather than to individual users. Users assigned to groups gain access to assets only when you share the asset directly with the group. There are two types: internal groups that you create and manage within Apromore, and Salesforce groups that are synchronized from your identity provider and displayed as read-only. While roles define what operations users can perform, groups define what assets users can access, and relations for model publication.

## How Users, Groups, Roles, and Licenses Work Together

Apromore permission set licenses define the available permissions for roles. Each license type, such as Apromore Analyst, Apromore Viewer, Apromore Model Designer, Apromore Model Viewer, Apromore Free, contains a specific set of permissions that you assign through roles. You can assign your users multiple roles, and each role assignment consumes one permission set license (PSL). The union of all assigned role permissions determines the operations your users can perform. Roles control application-wide capabilities, or what your users can do. Groups control asset-level access, which determines the specific dashboards, logs, models, KPIs, metrics, and folders your users can edit, view, or own.

## Ownership vs. Permissions

As a file owner, you control access to your assets regardless of your role.

- To manage access to your own files, click **Share**.
- To manage access system-wide, you need the Manage access rights permission.

## Sharing Model

In Apromore, you manage access to folders, files, event logs, process models, and dashboards for users and groups. When you share an asset with a group, all members of the selected groups inherit the defined access.