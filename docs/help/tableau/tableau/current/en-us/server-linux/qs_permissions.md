---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 360aa740c0b69cef681507a3d52471683fbac4c4e805e97a7d9dc3c83fdc82a9
title: "Quick Start: Permissions"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/qs_permissions.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/qs_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e65cf1f907f446f087a5126ba27da9b3f521c363f393e57b912df89d5fbe31c
description: "Quick start: create group permission rules for projects."
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Quick Start: Permissions

A permission rule is a set of capabilities that defines what access a group or user has to a piece of content, such as a workbook, project, or data source.

To efficiently manage permissions:

- Remove permissions from the All Users group before creating more groups
- Configure template permissions on the **Default** project before creating more projects
- Manage permissions for groups, not users
- Manage permissions for projects, not content

## Create group permission rules for projects

For details on the following steps, see the [main article on permissions](https://help.tableau.com/current/server/en-us/permissions.htm). This Quick Start guide is an overview and doesn't capture many important details about permissions and permission management.

### 1\. Add users to groups

A common way to manage permissions is to use groups for users who should have the same permissions.

1. If necessary, add users to the site.
2. Within a site, select **Groups**.
3. If necessary, create a group using the **Add Group** option.
4. Click a group name to open it, then use the **Add Users** button to add existing users to the group.

### 2\. Access project-level permissions settings

The Explore page displays the content on the site. Use the dropdown to display Top-Level Projects or All Projects (to see nested projects as well).

Navigate to the project you want to update, open the Actions (…) menu, then select Permissions.

![A dropdown menu with options to share, add to collections, rename, move, change permissions, change owner, and delete the project.](/tableau/current/en-us/server-linux/en-us/Img/project_permissions_actionmenu.png)

### 3\. Create a permissions rule

Select **\+ Add Group/User Rule** to create a new permission rule.

The template drop-down offers a shortcut to apply an initial set of capabilities for the group.

If desired, customize the permission rule by clicking a capability to set it to **Allowed** or **Denied**, or leave it **Unspecified**.

![Permission levels for project.](/tableau/current/en-us/server-linux/en-us/Img/permissionrule.jpg)

Whether a user can set permissions is based on their site role, content ownership, and how their Set Permissions capability is set.

### 4\. View a user’s effective permissions

After you save the permissions rule for the group, you can view the effective permissions for each user. Click a group name to see the group's users and their permissions. Hover over a capability box to see a tooltip with details on whether a capability is allowed or denied.

#### Site roles

A user’s site role determines the maximum permissions allowed for that user.

- Server and site administrators can access all site content and take actions on it.
- Owners always get full access to the content they’ve published. When the parent project permissions aren’t locked, owners can change permissions for their published content.

For more information, see [Set Users’ Site Roles](https://help.tableau.com/current/server-linux/en-us/users_site_roles.htm) and [Use Projects to Manage Content Access](https://help.tableau.com/current/server-linux/en-us/projects.htm).

#### Permission logic

- **Denied** takes precedence over **Allowed**.
- **Unspecified** results in **Denied** if no other permissions are specified.
- Specific user permissions on content take precedence over group permissions on content. In other words, user permissions trump group permissions.

For more information, see [Effective permissions](https://help.tableau.com/current/server-linux/en-us/permission_effective.htm).