---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96a77992173968521ad0c755941175d94e4df32c0a1501aec0b3ef5803e015c1
title: Add Projects and Move Content Into Them
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deaca7da5e9b2416cbed24034ea97e89dfb60513311231f53f32bc860894a2c8
description: Add top-level and nested projects and move content between them.
---
[Skip to main content](#main-content)

# Add Projects and Move Content Into Them

Tableau content (such as workbooks or data sources) must be in a project. Starting in Tableau Server 2022.3 and Tableau Cloud October 2022, if Data Management is licensed and Catalog is enabled, external assets (such as databases and tables) can also be in projects. Server and site administrators can add or remove top-level projects on a site, and move published content from one project to another. Project leaders with appropriate site roles can add or remove child projects and move content between projects on which they have Project Leader access.

This article contains the steps for creating and moving projects. We recommend becoming familiar with the following related content as well:

- To learn about projects and when or why to use them, see [Use Projects to Manage Content Access](https://help.tableau.com/current/server-linux/en-us/projects.htm).
- Before you create project hierarchies, become familiar with [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm#projectpermissions).
- To see the specific site roles that allow full Project Leader access, see [Project-level administration](https://help.tableau.com/current/server-linux/en-us/projects.htm#project-admin).

## Add a top-level or child (nested) project

1. While you’re signed in to Tableau Server as an administrator or project leader, select Explore, and then do one of the following:
    
    - Select New > Project to create a new top-level project (only administrators can do this).
    - Navigate to and open the project in which you want to create a sub-project, and then select New > Project. If you’re not sure where to find the child project, select All Projects from the drop-down menu next to Explore, or use the filters in the upper right.
2. Enter a name and description for the project, and then click Create.
    
    ![New project dialog with fields for a project name and description.](/tableau/current/en-us/server-linux/en-us/Img/projects_new1.png)
    
    You can include formatting and hyperlinks in the project description. Select **Show formatting hints** for syntax. You can also [Add a Project Image](https://help.tableau.com/current/server-linux/en-us/custom_projectimage.htm).
    
    When entering a project description, include a space between capital letters and parentheses to display content inside them, such as "PROJECT (a)". Omitting this space will cause display issues in the project description.
    
    **Note:** To edit a project description later, select it to open it, select the information icon next to its name, and then click **Edit**.

## Use the project tree to navigate projects

By default, the Explore pane displays a project tree to help you easily navigate your projects. You can use the project tree to find sub-projects within a project folder. You can also use the project tree to search for projects.  

![The project tree on the explore pane in Tableau Cloud.](/tableau/current/en-us/server-linux/en-us/Img/Cloud_ProjectTree.png)  

You can hide and unhide the project tree by clicking the project tree icon located on the Explore pane.  
  
![The project tree icon on the explore pane in Tableau Cloud.](/tableau/current/en-us/server-linux/en-us/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Note:** To ensure the project tree is visible, maintain a browser window width of at least 1441px on the Explore page. A narrower window (1440px or less) or a lower-resolution display will hide the project tree.

## Move an asset to another project

1. In the Explore section, find the asset you want to move. You can use the filters in the upper right to search, or you can navigate through the project hierarchy.
2. On the workbook’s Actions(…) menu, select Move.
3. Select the new project for the workbook, and then click Move Content.
    
    ![](/tableau/current/en-us/server-linux/en-us/Img/projects_move_project.png)
    
    Moving a project includes moving everything in it, including child projects and their assets.

### How moving projects affect permissions

When you move a project, Project Leader permissions adapt to the new project environment.

- When the target project hierarchy is **Locked**, previous Project Leader permissions are removed, and new Project Leader permissions are granted according to those set at the top-level of the target hierarchy.
- When the target project hierarchy is **Customizable**, previous implicitly granted Project Leader permissions are removed, explicitly set Project Leader permissions are retained, and new Project Leader permissions are granted according to those set at the top-level of the target hierarchy.

When you move a project and assets, permissions may be impacted. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm#moveproject).

## Delete a project

When you delete a project, all of the Tableau content in the project is also deleted. If you want to delete a project but not its content, move the content to another project, and then delete the project.

External assets, such as databases and tables, are not deleted, but are moved to the External Assets Default Project. (In Tableau Server 2022.3 and earlier, the assets can be found in External Assets.)

**Important**

- You cannot undo deleting a project.
- Deleting a project deletes all Tableau content in it, including child projects and their content, but not external assets.
- You cannot delete the Default project or the External Assets Default Project.

To delete a project:

1. In the Explore section, find the project you want to remove. If you’re not sure where to find the project, select All Projects from the drop-down menu next to Explore, or use the filters in the upper right.
2. On the project’s Actions (…) menu, select Delete.
3. Confirm that you want to delete the project.

## Requirements for moving assets

Moving an asset is effectively like removing it from one project and publishing it to another. For non-administrators, the permissions needed on the source project are different from those needed on the destination project.

### Required site role

To move assets, users must have one of the following site roles:

- Server Administrator (Tableau Server only)
- Site Administrator Creator or Site Administrator Explorer
- Creator or Explorer (can publish)

Users with a Server Administrator or Site Administrator site role do not need any additional capabilities.

### Required permissions for the project that users move content _to_

Non-administrators must have the Publish permission capability for the destination project.

### Required permissions for the project that users move content _from_

Non-administrator users must

- Be the project owner, project leader, or content owner for the original project
    
    OR
- Have the Move permission capability for the content (or, for data sources, be the data source owner). When moving a database with its tables, the user must have the Move capability for both the database _and_ its tables.

For more information on moving assets, see [Move content](https://help.tableau.com/current/server-linux/en-us/permissions.htm#MoveContent).