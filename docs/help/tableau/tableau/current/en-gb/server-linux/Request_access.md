---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c7392422d0a7a476c9d43d0acc6c23ed4ec3a5ebfadafe68cc081c0c0a5b091
title: Let Users Request Access to Content and Projects
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/Request_access.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/Request_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b9b5149d36be183b85a1dbbf8359a31e69a600120c790f0f800aa8c5939c5c9
description: Let site users request access to content and projects they don't have permission for.
---
[Skip to main content](#main-content)

# Let Site Users Request Access to Content

Permissions determine whether a user has viewing access to a workbook, data source or other content inside a project. If a user clicks on content or a project they don’t have access to, they can send a request for access to the owner who controls permissions for that content.

![Request access dialog](/tableau/current/en-gb/server-linux/en-gb/Img/request_access.png)

When someone requests access, the owner who controls permissions for that content (either at the project or workbook level) receives an email with the name and email of the requester, the content or project requested, and a link to grant access to the content. In Tableau Server version 2022.3 and earlier, the owner receives a link to the content to manage permissions instead of a link to directly grant access.

1. On the email notification, select Grant Access.
2. On the dialog that appears, to grant the view permissions template, select Grant Access. To grant permissions other than the view template, select Manage Permissions.
    
    ![Grant access dialog](/tableau/current/en-gb/server-linux/en-gb/Img/grant_access.png)

If a user requests access to a workbook and content permissions are locked to the project, then the project owner receives the request. Likewise, if a user requests access to a workbook and project permissions are managed by the workbook owner, then the workbook owner receives the request.

After permission is granted, the owner can email the requester to let them know they have view capability to the project or workbook.

## Default settings

The Request Access setting is enabled by default on a new site. To enable the setting if it's been disabled:

1. Go to the General tab of the Settings page for your site.
    - If you have a single site, on the side navigation, click Settings and General.
    - If you have multiple sites, select the site you want to configure and click Settings and General.
2. On the General tab, scroll down to Request Access and select Let users request access to projects, workbooks and views.
3. Click Save.

## Configure project permissions

You can control who receives the access request by adjusting the project’s content permissions. If content permissions are:

- Locked to the project: the project owner receives the request.
- Customisable: The workbook owner receives the request.

To manage content access using projects, see [Use Projects to Manage Content Access](https://help.tableau.com/current/server-linux/en-gb/projects.htm) and [Permissions](https://help.tableau.com/current/server-linux/en-gb/permissions.htm#lock-project-permissions).

For more information about how permission rules are evaluated, see [Permissions](https://help.tableau.com/current/server-linux/en-gb/permissions.htm#evaluate-permission-rules): Evaluate permission rules.

## Change project permissions

_For administrators and project leaders_

Permissions can be set at the project level for both the project itself and for any content in the project. For example, if workbook permissions are configured at the project level, all workbooks published into that project inherit those default permissions. However, the Creator can choose to change the permissions during publishing, or certain users can change the permissions on published content. To enforce the permissions established at the project level, **Content Permissions** can be locked to the project. For more information, see [Lock asset permissions](https://help.tableau.com/current/server-linux/en-gb/permissions_projects.htm#LockProject).

To set permissions at the project level:

1. Navigate to the project
2. Open the Actions menu (...) and click **Permissions**. The permissions dialog box opens.

This dialog box has two main areas: permission rules at the top and the effective permissions grid below. Use the tabs to navigate between types of content.

![Project permissions window with the Group row highlighted.](/tableau/current/en-gb/server-linux/en-gb/Img/perms_projectwrkbkperms.png)

With a row selected at the top, the effective permissions grid populates. Use this to verify permissions. Hovering over a capability indicator provides information about why the capability is allowed or denied for that specific user.

6. To modify an existing permission rule, select the rule and click the capability boxes to toggle through allowed/denied/unspecified.
7. To create a new rule,
    1. Select \+ Add Group/User Rule.
    2. Select a group or user from the drop-down box. This creates a row where you can configure the permission rule.
8. In the row for the permission rule
    1. choose an existing permission role template from the drop-down box for each content type tab.
    
    ![Permission rules window with the Explore option selected from the Custom template menu.](/tableau/current/en-gb/server-linux/en-gb/Img/perms_projwkbk_templates.png)
    
    3. Or create a custom rule by navigating to a content type tab and clicking the capabilities. One click sets the capability to **Allowed**, two clicks sets it to **Denied** and a third click clears the selection (**Unspecified**).
9. When finished, click **Save**.

## Change content permissions

_For administrators, project leaders and content owners_

If project permissions are customisable, permissions for individual pieces of content can be modified.

> [!WARNING]
> 
> Tableau recommends locking permissions to the project. These steps are relevant only for content in projects where permissions are customisable.

### Set permissions on content

1. Navigate to the content (workbook, data source, flow, data role)
2. Open the Actions menu (...) and click **Permissions**. The permissions dialog box opens.

This dialog box has two main areas: permission rules at the top and the effective permissions grid below.

![Table of user permissions and site roles.](/tableau/current/en-gb/server-linux/en-gb/Img/perms_workbook_siteroles.png)

With a row selected at the top, the effective permissions grid populates. Use this to verify permissions. Hovering over a capability square provides information about why the capability is allowed or denied for that specific user.

6. To modify an existing permission rule, open the Actions menu (...) for that row and click **Edit**.
7. To create a new rule,
    1. Select \+ Add a user or group rule.
    2. If necessary, use the drop-down box on the right to change between groups and users.
    3. Select a group or user from the drop-down box. This creates a row where you can configure the permission rule.
8. In the row for the permission rule, choose an existing permissions role template from the drop-down box or create a custom rule by clicking the capabilities.

One click sets the capability to **Allowed**, two clicks sets it to **Denied** and a third click clears the selection (**Unspecified**).

10. When finished, click **Save**.

### Set permissions on a view

In some situations, it may be valuable to specify permissions on a view independently from the workbook that contains it. To set permissions on a published view, navigate to the view within a published workbook and follow the steps above.

> [!WARNING]
> 
>  While it is possible to set view-level permissions within a workbook, we strongly recommend managing permissions at the project (or workbook) level as much as possible. For views to inherit permissions, the project must be locked or the workbook must be published with **Show Sheets as Tabs**. See [Let Site Users Request Access to Content](#sheettabs) for more information.