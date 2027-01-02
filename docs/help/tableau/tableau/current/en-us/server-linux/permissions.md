---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3b9fd5edb5924f16cd94761c9a453d5eac78709e192b780a0700858cdad2878
title: Permissions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/permissions.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aeb83d1f61212acb15c9fe6a0dbcf8c9b34f9bbfccf51d6a787322b7eb86427
description: Set permissions that determine how users interact with content in Tableau.
---
[Skip to main content](#main-content)

# Permissions

Permissions determine how users can interact with content such as workbooks and data sources. Permissions are set in the permission dialog or via the [REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_permissions.htm). At the top of the dialog, permission rules configure capabilities for groups or users. Below, the permissions grid displays the effective permissions for users.

![Project permissions dialog showing the workbook tab](/tableau/current/en-us/server-linux/en-us/Img/perms_projectwrkbkperms.png "Project permissions dialog showing the workbook tab")

There are several interrelated topics that discuss how to think about, set, and manage permissions. The main topics are:

- This topic, which covers the fundamentals, how to set permission rules for projects and other content, and permission considerations for specific scenarios.
- [Permission Capabilities and Templates](https://help.tableau.com/current/server-linux/en-us/permissions_capabilities.htm), which covers in detail the various capabilities that are used to build permission rules.
- [Manage Permissions with Projects](https://help.tableau.com/current/server-linux/en-us/permissions_projects.htm), which covers using projects to manage permissions and how nested and locked projects impact permissions.
- [Effective permissions](https://help.tableau.com/current/server-linux/en-us/permission_effective.htm), which covers how permission rules are evaluated and how final permissions are determined.
- [Permissions, Site Roles, and Licenses](https://help.tableau.com/current/server-linux/en-us/permission_license_siterole.htm), which covers how permissions interact with site roles and licenses to determine what a user can do on a site.

Additionally, if Data Management is licensed, permissions for external assets have additional considerations. For more information, see [Manage Permissions for External Assets](https://help.tableau.com/current/server-linux/en-us/dm_perms_assets.htm).

## Permissions fundamentals

**Projects and groups**

Tableau sites use _projects_ to organize content and _groups_ to organize users. Managing permissions is easier when permission rules are:

- Set at the project level instead of on individual pieces of content.
- Established for groups instead of individuals.

Permissions can only be established for users, groups, projects, or assets that already exist. For more information about creating users and groups, creating projects, and publishing content, see [Manage Users and Groups](https://help.tableau.com/current/server-linux/en-us/users.htm), [Use Projects to Manage Content Access](https://help.tableau.com/current/server-linux/en-us/projects.htm) , and [Publish Data Sources and Workbooks](https://help.tableau.com/current/pro/desktop/en-us/publish_overview.htm).

**Capabilities and permission rules** 

Permissions are made up of _capabilities_—the ability to perform actions like view content, web edit, download data sources, or delete content. _Permission rules_ establish what capabilities are allowed or denied for a user or group on an asset.

For more information about capabilities and permission rule templates, see [Permission Capabilities and Templates](https://help.tableau.com/current/server-linux/en-us/permissions_capabilities.htm).

**Note:** When talking about permissions in general, it’s common to see a phrase like "a user must have the delete _permission_." This is easy to understand in a broad context. However, when working with permissions at a technical level like in this article, it’s more accurate to say "the delete _capability._" In this topic we’ll use the more precise term _capability_, but you should be aware that you might see _permission_ in other places.

![The permission dialog showing several permission rules with some capabilities allowed, denied, or left unspecified](/tableau/current/en-us/server-linux/en-us/Img/perms_permissionrules.png)

For a breakdown of the capability icons and their meanings, see [Permission Capabilities and Templates](https://help.tableau.com/current/server-linux/en-us/permissions_capabilities.htm).

The interplay between license level, site role, and potentially multiple permission rules factor into the final determination of what a user can or can’t do. For each user this becomes their _effective permissions_. For more information, see [Effective permissions](https://help.tableau.com/current/server-linux/en-us/permission_effective.htm).Some tasks such as creating new workbooks from a browser (web authoring) or moving content might require specific configurations of several capabilities rather than being captured in a single capability. For more information, see [Permission settings for specific scenarios](#Permissi).

## Set permissions

Permission rules are set differently at the project level, at the content level, or when publishing content from Tableau Desktop.

**Note**: The phrase "project permissions" can have two meanings. There are the permission capabilities for a project itself—View and Publish—that control how a user can interact with a project. There is also the concept of project-level permission rules for other content types. In this article “project-level permissions” means permission rules for workbooks, data sources, and the other assets that are configured in the permission dialog for a project. This is in contrast to “content-level” permission rules that can be set on a specific workbook, data source, etc.

_For administrators, project owners, and project leaders_

To set permissions at the project level:

1. Navigate to the project
2. Open the Actions menu (...) and click **Permissions**.
    
    ![Actions menu](/tableau/current/en-us/server-linux/en-us/Img/perms_actions_menu.png)
    
    The permissions dialog opens. This dialog has two main areas: permission rules at the top and the effective permissions grid below. Each content type has a tab. The image below shows the Data Sources tab.
    
    ![Project permissions dialog showing the data sources tab](/tableau/current/en-us/server-linux/en-us/Img/perms_project_ds_perms.png "Project permissions dialog showing the data sources tab")
    
    With a row selected at the top, the effective permissions grid populates. Use this to verify permissions. Hovering provides information about why the capability is allowed or denied for that specific user.
3. To modify an existing permission rule, select the appropriate tab for that content type and click a capability.
4. To create a rule, click + Add Group/User Rule and start typing to search for a group or user. For each tab, choose an existing template from the dropdown box or create a custom rule by clicking the capabilities.

One click sets the capability to **Allowed**, two clicks sets it to **Denied**, and a third click clears the selection (**Unspecified**).

6. When finished, click **Save**.
    - If the "None" template is selected, the button will say "Delete Rule".

### Set project permissions for all content types

Remember that the permissions dialog for a project contains tabs for each type of content. **You must set permissions for each type of content at the project level or users will be denied access to that content type**. A capability is only granted to a user if they’re expressly allowed it. Leaving a capability as Unspecified will result in it being denied.

> [!TIP]
> 
> Every time you create a permission rule at the project level, make sure you look through all the content type tabs.

### Configure the asset permissions setting

Permission rules set at the project level act as a default for content saved in that project and any nested projects it contains. Whether those project-level default rules are kept uniform or are able to be edited depends on the Asset permissions setting. This setting can be configured in two ways, either Locked or Customizable. For more information, see [Lock asset permissions](https://help.tableau.com/current/server-linux/en-us/permissions_projects.htm#LockProject).

_For administrators, project leaders, and content owners_

If project Asset permissions are Customizable, permissions for individual assets can be modified. The information below isn’t relevant to assets in locked projects. For more information, see [Lock asset permissions](https://help.tableau.com/current/server-linux/en-us/permissions_projects.htm#LockProject).

> [!TIP]
> 
> While it is possible to set permissions on individual assets in Customizable projects, we recommend managing permissions at the project level.

### Set permissions on assets

1. Navigate to the asset (such as a workbook, data source, or flow)
2. Open the Actions menu (...) and click **Permissions**.
    
    ![Actions menu](/tableau/current/en-us/server-linux/en-us/Img/project_permissions_actionmenu.png)
    
    The permissions dialog opens. This dialog has two main areas: permission rules at the top and the effective permissions grid below. (Note the lack of tabs across the top—an asset-level permissions dialog has no tabs.)
    
    ![Workbook-level permissions dialog showing permission rules and effective permissions](/tableau/current/en-us/server-linux/en-us/Img/perms_workbookperms.png)
    
    With a row selected at the top, the effective permissions grid populates. Use this to verify permissions. Hovering over a capability square provides information about why the capability is allowed or denied for that specific user.
3. To modify an existing permission rule, click a capability.
4. To create a rule, click + Add Group/User Rule and start typing to search for a group or user. Choose an existing template from the dropdown or create a custom rule by clicking the capabilities.

One click sets the capability to **Allowed**, two clicks sets it to **Denied**, and a third click clears the selection (**Unspecified**).

6. When finished, click **Save**.
    - If the "None" template is selected, the button will say "Delete Rule".

### Set permissions on a view

> [!TIP]
> 
> While it’s possible to set view-level permissions within a workbook, we strongly recommend managing permissions at the project (or, if necessary, workbook) level.

If a workbook is published with **Show Sheets as Tabs** checked, the views in that workbook will inherit all permissions set for the workbook. The permission dialog for a view will be read-only.

In some situations, it may be valuable to specify permissions on a view independently from the workbook that contains it. If the workbook is published with **Show Sheets as Tabs** unchecked (sheet tabs hidden), the views will start with the workbook permissions but will be independent thereafter and can be set independently. Note that this means if the permission rules are modified for the workbook, those changes won’t be applied to the views—each view’s permissions will need to be managed individually.

See [Show or Hide Sheet Tabs](#sheettabs) for more information.

_For content publishers_

If project Asset permissions are Customizable, permissions for individual assets can be set when publishing from Tableau Desktop. The information below isn’t relevant for content in locked projects. For more information, see [Lock asset permissions](https://help.tableau.com/current/server-linux/en-us/permissions_projects.htm#LockProject).

> [!TIP]
> 
> While it’s possible to set permissions on individual assets in Customizable projects, we recommend managing permissions at the project level.

1. From the publishing dialog , click the Edit link for **Permissions**.  
    If the Edit link is unavailable, permissions are locked to the project and can’t be modified except by the project owner, project leader, or an administrator.
2. The Add/Edit Permissions dialog shows any existing permission rules. Click Add to add a permission rule or Edit to modify an existing permission rule
    
    1. Select the group or user from the left pane. You can expand a group to see which users it contains.
    2. Use the selector at the top of the right pane to choose an existing template, or use the radio buttons to create a custom rule.
    
    Note that effective permissions can’t be inspected from the publishing dialog.
3. When finished, click **OK** and resume publishing.

**Note**: Permissions can’t be set while publishing flows from Tableau Prep Builder. To set permissions on a flow, refer to the steps for Project-level permissions or Content-level permissions.

### Clean up the All Users group

By default, all users are added to an "All Users" group that has basic permissions for content. To start with a clean slate when building your own permission rules, we recommend that you delete the rule entirely or edit the rule for All Users to remove any permissions (set the permission role template to None). This helps prevent any ambiguity down the road by reducing the number of rules that applies to any given user and therefore making effective permissions easier to understand.

## Permission settings for specific scenarios

Certain actions require combinations of permission capabilities and possibly site roles. The following are some common scenarios and their necessary permission configurations

### Saving, publishing, and overwriting

In the context of permissions, saving is essentially publishing. As such, the Overwrite and Save a Copy capabilities can only be given to users with a site role that allows publishing: Administrator, Creator, or Explorer (can publish). Explorer or Viewer site roles can’t publish, overwrite, or save a copy.

- The Publish capability for a project allows a user to publish content into that project.
- The Overwrite capability for content allows a user to save over an existing piece of content. By saving over the content, the user becomes the owner of that content. The Overwrite capability also allows users to edit minor aspects of existing pieces of content, such as the description for a metric or the synonyms for a data role. Editing the existing content in this way doesn't change the owner of the content.
- The Download / Save a Copy or Save a Copy capability for content allows a user to use the Publish As... menu option to save a new copy of the content. This is usually done in conjunction with web authoring and means the user can save their modifications.
    - Saving a copy of a workbook is distinct from [autosave](https://help.tableau.com/current/online/en-us/autosave.htm), which maintains any changes as a draft.

#### A place to publish

It’s important to note that users aren’t able to Publish or Publish As a piece of content unless they have the Publish capability for at least one project, because all content must be published into a project. Without the Publish capability at the project level, the content can’t be published.

#### Overwrite and claim ownership

In web editing, the **Publish** option in the File menu only appears to the content owner. If a user who isn’t the owner has the Overwrite capability (allowing them to save the content), they must use **File > Publish As...** and name the workbook the exact same name. This prompts a warning that they’re about to overwrite the existing content, which they can do. Conversely, a user with only the Save a Copy capability trying to use the same name gets an error stating they don’t have permission to overwrite the existing content.

If a user who isn’t the content owner overwrites content, they become the owner, with all the permissions that entails. The original owner’s access to the content is then determined by their permissions as a user rather than the owner.

**Note**: Download/Save a Copy is a joint capability for workbooks. Explorers can be given this capability but they’re only able to download the workbook, not save a copy using Publish As. Giving the capability to Explorer (can publish), Creator, or Administrator site roles gives them both the ability to download workbooks _and_ save a copy using the publishing options in the File menu.

### Web Editing and Web Authoring

Web editing and web authoring allows users to edit or create workbooks directly in the browser.

The permission capability is called _Web Edit_ and the site setting is called _Web Authoring_. This section refers to any web-based editing or publishing action as _web authoring_.

To enable this functionality, there are several requirements.

- **Site setting**: Web authoring must be turned on for the entire Tableau site. See [Set a Site's Web Authoring Access](https://help.tableau.com/current/server/en-us/web_author_enable.htm). Without this setting enabled, no users can create workbooks or edit existing workbooks from the browser, _even if they have the web edit capability_.
- **User site role**: The user must have the appropriate site role.
    - Viewers can never web edit.
    - Explorers can be given the web edit capability but can’t publish. Essentially, they can use web editing to answer deeper questions based on existing content on the fly, but can’t save their edits.
    - Explorers (can publish) or Site Administrator Explorers can publish, but they can only use data that is already published to the site.
    - Creators, Site Administrator Creators, and Server Administrators can publish and create data sources.
- **Permission capabilities**: The user must have the necessary permission capabilities based on the desired functionality.

#### Required Permission Capability Settings

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col style="width: 15%;">
                    <col style="width: 12%;">
                    <col style="width: 12%;">
                    <col style="width: 12%;">
                    <col style="width: 12%;">
                    <col style="width: 12%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Desired functionality</td>
                            <td>Minimum Site Role</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_webedit_icon.png" alt="Web edit icon."> Web Edit</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloadwkbksaveas_icon.png" alt="Download workbook and save as icon."> Download/ Save a Copy</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite <i>(workbook)</i></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Publish <i>(project)</i></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_connect_icon.png" alt="Connect icon."> Connect (<i>data source</i>)</td>
                        </tr>
                        <tr>
                            <td>Web author without being able to save</td>
                            <td style="font-style: italic;">Explorer</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon."> Deny</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon."> Deny</td>
                            <td>Optional</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                        </tr>
                        <tr>
                            <td>Web author and save as new content</td>
                            <td style="font-style: italic;">Explorer (can publish)</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon."> Deny</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                        </tr>
                        <tr>
                            <td>Web author and save (overwrite) content</td>
                            <td style="font-style: italic;">Explorer (can publish)</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                        </tr>
                        <tr>
                            <td>Web author with new data and save new content</td>
                            <td style="font-style: italic;">Creator</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>Optional</td>
                            <td>Optional</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon."> Allow</td>
                            <td>Optional</td>
                        </tr>
                    </tbody>
                </table>

Optional indicates this capability isn’t involved in the desired functionality

### Tableau Agent in Dashboards

Tableau Agent in Dashboards allows users to leverage AI to understand a published dashboard and ask deeper questions using natural language.

To enable this functionality, there are several requirements.

**Note**: Tableau Agent in Dashboards in Tableau Server is currently in beta. A site administrator must opt into the Beta before proceeding with setup.

- **Edition requirements**: To use Tableau Agent in Dashboards, you must be signed into a Tableau Cloud+ site with Tableau Cloud+ or Tableau+, or a Tableau Server site with Tableau Server+.
- **Site setting**: AI in Tableau must be turned on for the entire Tableau site. See [Turn On AI in Your Tableau Cloud Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm). Without this setting enabled, no users can use Tableau Agent, _even if they have the AI Access capability_.
- **User site role**: Any licensed site role can be granted the necessary permissions to use Tableau Agent in Dashboards.
- **Permission capabilities**: Each user must have **AI Access** and **Full Data Query** allowed on every workbook they want to use with Tableau Agent.
    - Note: Full Data Query does not grant the same access as Download Full Data and is only for the context of an agent or API.
- **Enable Request Access for AI Features** (optional): In Tableau Cloud(version 2026.3.1 and later) and Tableau Server (version 2026.3.1 and later), Site Administrators can allow users without AI Access or Full Data Query permissions to request them directly when opening Tableau Agent in a dashboard view. The request is then emailed to the content or project owner. To enable this setting for your site, see [Configure AI in Tableau](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#configure-ai-in-tableau) or [Turn On AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

### Data access for published Tableau data sources

Data sources published to a Tableau site can have native authentication as well as permissions within the Tableau environment.

When the data source is published to the Tableau site, the publisher can choose how to [Set Credentials for Accessing Your Published Data](https://help.tableau.com/current/pro/desktop/en-gb/publishing_sharing_authentication.htm#workbook-connections-to-tableau-data-sources), which addresses how data source credentials are handled (such as requiring users to log into a database or enter their credentials for Google Sheets). This authentication is controlled by whatever technology holds the data. This can be embedded when the data source is published, or the data source publisher can choose to prompt the user for their credentials to the data source. For more information, see [Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources.htm#publishing-steps).

There are also data source capabilities that allow or deny users the ability to see (View) and connect to the published data source (Connect) in the context of Tableau. These capabilities are set like any other permissions in Tableau.

When a workbook is published that uses a published data source, the author can control how the Tableau authentication behaves for someone consuming the workbook. The author sets the workbook’s access to the published data source, either as Embed password (using the author’s Connect access to the data source) or Prompt users (using the Connect access of the person viewing the workbook), which may require data source authentication as well.

- When the workbook is set to **Embed password**, anyone who looks at the workbook sees the data based on the author’s access to the data source.
- If the workbook is set to **Prompt users**, the Tableau-controlled access is checked for the data source. The person consuming the workbook must have the Connect capability for the published data source to see the data. If the published data source is also set to Prompt user, the viewer must also enter their credentials for the data source itself.

<table class="table--plain"><colgroup><col> <col> <col></colgroup><tbody><tr><td>Workbook authentication to the data source</td><td>Data source authentication to the data</td><td>How data access is evaluated for someone consuming the workbook</td></tr><tr><td>Embed password</td><td>Embed password</td><td>User sees the data as if they were the workbook author</td></tr><tr><td>Embed password</td><td>Prompt user</td><td>User sees the data as if they were the workbook author.&nbsp;(The author is prompted for data source authentication, not the user.)</td></tr><tr><td>Prompt user</td><td>Embed password</td><td>User must have their own <b>Connect</b> capability to the published data source</td></tr><tr><td>Prompt user</td><td>Prompt user</td><td>User must have their own <b>Connect</b> capability to the published data source and are prompted for their credentials to the underlying data</td></tr></tbody></table>

Note that this applies to consuming a workbook, not web editing. To web edit, the user must have their own Connect capability.

For information on embedding passwords when you publish Tableau content such as a data source or workbook that uses a virtual connection, see [Virtual connections](https://help.tableau.com/current/server/en-us/publishing_sharing_authentication.htm#virtual-connection-embedded-password) in the Tableau Server help.

### Allow other users to refresh extracts

Users with the Explorer (can publish) site role or higher can be granted the Extract Refresh capability on workbooks or data sources. This capability provides users with the same interface as the asset owner for triggering an extract refresh. The extract must either be a published data source or, if it's local to a workbook, have embedded credentials.

Because extract refreshes can be resource intensive and may already be scheduled, consider the following best practices when assigning the Extract Refresh capability:

- **Infrequently used extracts**: Grant users the ability to refresh extracts on demand and consider turning off redundant or unneeded scheduled refreshes.
- **Regularly used extracts**: Consider scheduling extract refreshes and limiting the Extract Refresh capability for on-demand refreshes.
    - Assign the extract refresh capability as a backup to prevent bottlenecks dependent on the asset owner or administrators, rather than granting these permissions broadly.

### Move content

To move an item, open its Action menu (...) and click Move. Select the new project for the item, then click Move Assets. If Move is unavailable or there are no available destination projects, verify the appropriate conditions are met:

- Administrators can always move assets and projects to any location.
- Project leaders and project owners can move assets and nested projects among their projects.
    - Note that non-administrators can’t move projects to become top-level projects
- Other users can move assets only if all three of the following requirements are met:
    - Creator or Explorer (Can Publish) site role.
    - Publishing rights (View and Publish capabilities) for the destination project
    - Owner of the content, or—for workbooks and flows—having the Move capability.

When moving a database with its tables, the user must have the Move capability for both the database _and_ its tables.

For information about how permissions are handled when moving content and projects, see [Move projects and content](https://help.tableau.com/current/server-linux/en-us/permissions_projects.htm#moveproject).

### Metrics (retired 2024.2)

> [!TIP]
> 
>  The information in this section is for the legacy metrics feature, which was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. For information about permissions for Tableau Pulse metrics, see [Set Up Your Site for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#permissions).

**Retirement of the legacy metrics feature**

Tableau's legacy metrics feature was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. In October 2023, Tableau retired the ability to embed legacy metrics in Tableau Cloud and in Tableau Server version 2023.3. With Tableau Pulse, we've developed an improved experience to track metrics and ask questions of your data. For more information, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm) to learn about the new experience and [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm) for the retired feature.

Metrics are created from views in published workbooks. Users can create metrics if they:

- Are a Creator or Explorer (can publish) site role
- Have the **Publish** capability on a project
- Have the **Create/Refresh Metric** capability for the relevant workbook

For more information, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/server-linux/en-us/metrics_create.htm) and [Set Up for Metrics](https://help.tableau.com/current/server-linux/en-us/metrics_admin.htm).

Because metrics are independent assets, it’s important to note that the permissions for metrics are managed independently from the view they were created from. (This is unlike data-driven alerts and subscriptions, where the content of the alert or subscription can only be seen if the user has the correct permissions for the view itself.)

Although the capabilities for metrics are straightforward, the **View** capability should be considered carefully. It may be possible for a workbook with restricted permissions to be the basis for a metric with more open permissions. To protect sensitive data, you might want to deny metric creation for specific workbooks.

#### Metrics display data from their owner’s perspective

When you create a metric, you capture your perspective of the data from that view. This means that any users who can access your metric will see the data as it appears to you. If the data in the view is filtered based on your credentials, the data you see might be different from what other users see when they access the same view. Limit the View capability for your metric if you're concerned about exposing your perspective of the data.

### Explain Data

When Explain Data is available, a user can select a mark in a view and click Run Explain Data in the mark’s Tooltip menu. A combination of settings must be enabled to make Explain Data available in editing mode and viewing mode.

Requirements for authors to run Explain Data or edit Explain Data settings in editing mode:

- Site setting: Availability of Explain Data set to Enable. Enabled by default.
- Site role: Creator, Explorer (can publish)
- Permissions: Run Explain Data capability set to Allowed. Unspecified by default. If you open a workbook (Tableau version 2022.1 or earlier) that used this permission in Tableau version 2022.2 or later, you must reset the Run Explain Data capability to Allowed.

**Note:** The Download Full Data capability for a Creator or Explorer (can publish) controls whether they see the View Full Data option in Extreme Values explanations. Viewers are always denied the Download Full Data capability. However, all users can see record-level details when the Extreme Values explanation type is enabled in Explain Data settings.

Requirements for all users to run Explain Data in viewing mode:

- Site setting: Availability of Explain Data set to Enable. Enabled by default.
- Site role: Creator, Explorer, or Viewer
- Permissions: Run Explain Data capability set to Allowed. Unspecified by default. If you open a workbook (Tableau version 2022.1 or earlier) that used this permission in Tableau version 2022.2 or later, you’ll need to reset the Run Explain Data capability to Allowed.

### Show or Hide Sheet Tabs

In the context of published content, sheet tabs (also referred to as tabbed views) is a distinct concept from sheet tabs in Tableau Desktop. Showing and hiding sheet tabs in Tableau Desktop refers to hiding sheets in the authoring environment. For more information, see [Manage Sheets in Dashboards and Stories](https://help.tableau.com/current/pro/desktop/en-us/environ_workbooksandsheets_sheets_hideshow.htm).

Showing and hiding sheet tabs (turning tabbed views on or off) for published content refers to navigation in a published workbook. When sheet tabs are shown, published content has navigational sheet tabs along the top of each view.

![comparison of view navigation with tabbed views on and off](/tableau/current/en-us/server-linux/en-us/Img/tabbedviews.png)

This setting also impacts how permissions function and may have security implications (see note).

**Note:** It’s possible to have the View capability for a view without the View capability for the workbook or project that contain it. Normally if a user lacks the View capability for a project and workbook, they wouldn’t know those assets exist. If they have the View capability for a view, however, a user may be able to see the project and workbook name when looking at the view, such as in the navigational breadcrumb. This is expected and accepted behavior.

#### Turn off tabbed views to allow independent view permissions

Although it isn’t recommended as a general practice, there are times when it can be useful to set permissions on views independently of the workbook that contains them. To do so, three conditions must be met:

1. The workbook must be published—there’s no way to set view permissions during publishing.
2. The workbook must be in a customizable project.
3. The workbook can’t show sheets as tabs (tabbed views must be hidden).

When a workbook shows sheets as tabs, all views inherit the workbook permissions and any changes to the workbook permissions affect all of its views. **When a workbook in a customizable project doesn’t show tabbed views, all views assume the workbook permissions upon publication, but any subsequent changes to the workbook’s permission rules** _won’t be inherited by the views_**.**

Changing the configuration of sheets as tabs on a published workbook will also impact the permission model. Show Tabs overrides any existing view-level permissions and reinstate the workbook-level permissions for all views. Hide Tabs breaks the relationship between the workbook and its views.

- To configure sheets as tabs on a published workbook, open the Actions menu (...) for the workbook and select **Tabbed Views**. Choose **Show Tabs** or **Hide Tabs** as desired.
- To configure sheets as tabs during publishing, refer to [Show sheets as tabs](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_howto.htm#show-sheets-as-tabs).
- To set view-level permissions, see [Set permissions on assets](#contentpermissions).

> [!IMPORTANT]
> 
>  In a customizable project, any modifications to the workbook-level permissions won’t be applied if navigational sheet tabs are hidden (aka tabbed views are off). Changes to permissions must be made on individual views.

### Collections

For information on managing permissions in Collections, refer to [Collections](https://help.tableau.com/current/server-linux/en-us/permissions_projects.htm#collections).

## Other articles in this section