---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b03ca0ceefc421fed20fa611dcd3b4cdf66bdb075c3839051c47541a0ce2c5e5
title: Configure Projects, Groups, Group Sets, and Permissions for Managed Self-Service
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/projects_data_gov.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/projects_data_gov.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bde0155628c9db558168e7ad1886dde44308a395b1f04a0c429bd11ee0a86f5
description: Set up permissions to limit the users and groups that can publish to specific projects.
---
[Skip to main content](#main-content)

# Configure Projects, Groups, Group Sets, and Permissions for Managed Self-Service

Publishing to Tableau Cloud and Tableau Server is easy. For some organizations, it might be a little _too_ easy. There is value in creating a controlled framework before letting creators publish their own content.

To keep things tidy and to make sure people can find and access the right content, it may be useful to configure your site for managed self-service. This means having guidelines and settings in place to ensure content is organized, discoverable, and secure without having bottlenecks in the publishing process.

This article lays out a possible path for you as a site administrator to set up your site for managed self-service:

1. Identify the types of groups and projects you’ll need
2. Create groups and group sets
3. Remove permissions that will cause ambiguities and establish default permission patterns
4. Create projects
5. Lock project permissions

**Note:** The information provided here is adapted and simplified from practices of Tableau Visionaries and customers who have shared their experiences.

## Plan your strategy

Permissions in Tableau consist of rules that are applied to content (projects, workbooks, etc.) for a group or user. These permission rules are built by allowing or denying specific capabilities.

![The permission rules interface showing various capabilties allowed and denied](/tableau/current/en-us/server-linux/en-us/Img/perms_permissionrules.png)

Having a comprehensive plan for your projects, groups, and permission rules is useful whether you’re starting new or making changes. The details are up to you, but there are two important practices that we recommend for all environments:

- Manage permissions on projects, not individual pieces of content.
- Assign permissions for groups, not individual users.

Setting permissions at the individual user level and on individual content assets becomes unmanageable quickly.

### Use a closed permissions model

General models for setting permissions are open or closed. In an open model, users get a high level of access, and you explicitly deny capabilities. In a closed model, users get only the access they need to do their jobs. This is the model security professionals advocate. The examples in this topic follow a closed model.

For more information on how Tableau permissions are evaluated, see [Effective permissions](https://help.tableau.com/current/server/en-us/permission_effective.htm).

## Identify the types of projects and groups you’ll need

Designing a structure to accommodate content (in projects) and categories of users (as groups) or categories of groups (in group sets) can be the most challenging part of setting up a site, but it makes ongoing management much easier.

**Projects**: Projects function both as a unit for managing permissions and as an organizational and navigational framework. Try to create a project structure that balances how people expect to find content and allows for logical permissioning.

**Groups or group sets**: Before you create groups it can be useful to find common themes in how people interact with content. Try to identify patterns you can use to create groups or group sets and avoid one-off permissions for individual users.

Example 1: Project and group structure

For example, let’s imagine an environment where there is company-wide content that everyone should be able to access, as well as some HR content that needs to be restricted.

Projects include:

- **Acme Corp Conference**. This will include data sources and workbooks for ticket sales, dashboards for content strategy, and project plans for the company conference.
- **Employee Success**. This will include anonymized data sources and workbooks for the internal employee survey
- **Human Resources**. This will include HR data sources and workbooks that should only be available to members of the HR team.

Then, groups should match what people need to do:

- **Core Content Creators**. This group is for users who can publish to top-level projects and have broad access to data sources, but who don’t need to be able to move or otherwise manage content.
- **HR Content Creators.** This group is for users who have access to HR data sources and can publish to the HR project.
- **Business Users.** This group is for users who should be able to access the content created by the Core Content Creators, but shouldn’t even know the HR content exists.
- **HR Users.** This group is for users who should be able to access content in the HR project but don’t have rights to create or publish content.
- **Core Project Leaders.** This group is for users who should be given project leader status on the projects that aren’t HR.

Example 2: Group and group set structure

Beginning in Tableau Server 2024.2, you can use group sets to further control the capabilities granted (or denied) to users by enabling permissions at the group set-level. When permissions are set at the group set-level, users must belong to all groups in the group sets to be evaluated.

**Note:** Group set permission rules are evaluated after user and group rules.

For example, suppose you’ve created the groups to match what people need from Example 1 above. You can create the following group set to further lock down HR access:

- **HR Leaders.** This group set consists of HR Content Creators and Core Project Leaders. Only if the users in this group set belong to both groups are they given project leader status, ability to access sensitive HR data sources, and publish to the HR project.

### Consider site roles

Remember that permissions are tied to content, not groups or users. This means that you can’t give a group **Explore** permissions in a vacuum. Rather, the group can be given **Explore** permissions for a project and its content. Site roles, however, are given to specific users and may define or limit the permissions they can have. For more information on how licenses, site roles, and permissions tie together, see [Permissions, Site Roles, and Licenses](https://help.tableau.com/current/server/en-us/permission_license_siterole.htm).

## Create the groups and group sets

While it might be tempting to create the groups and projects as soon as you identify what you need, it’s important to do things in a certain order.

**Projects**: Projects shouldn’t be created until after the Default project has been properly configured (see the next section). This is because top-level projects use the Default project as a template for their permission rules.

**Groups**: Groups need to be created before they can be used to build permission rules. Users do not need to be added to the groups yet, but they can be. For more information about creating groups and adding users to them, see [Groups](https://help.tableau.com/current/server-linux/en-us/groups.htm) and [Add Users to a Group](https://help.tableau.com/current/server-linux/en-us/users_add_group.htm).

**Group sets:** Groups need to be created before they can be used to build permission rules. Users do not need to be added to the groups yet, but they can be. For more information, see [Work with Group Sets](https://help.tableau.com/current/server-linux/en-us/group_sets.htm).

> [!TIP]
> 
> Creating multiple groups and projects and setting permissions manually can get a little tedious. To automate these processes and make them repeatable for future updates, you can perform these tasks using [REST API](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api.htm) commands. You can use [tabcmd](https://help.tableau.com/current/server-linux/en-us/tabcmd.htm) commands for tasks such as adding or deleting a single project or group and adding users, but not for setting permissions.

### Membership in multiple groups

It’s possible to include the users in the HR Content Creators and HR Users groups in the Business Users group. This would make it easy to assign permissions to Core Content Users versus Business Users for the majority of content. However, in that scenario, the Business Users group couldn’t be denied any capabilities in the Human Resources folder without denying the HR users as well. Instead, the Business Users group would have to be left as unspecified, and the specific HR Content Creators and HR Users groups would be given their applicable capabilities.

This is because Tableau permissions are restrictive. If the Business Users group was denied certain capabilities, that Deny would override the Allow of another permission rule for users in both groups.

#### Impact of group sets

If assigned permissions are enabled at the group set-level, permissions for every group in the group set must not be specified or not be denied to allow the capability.

![Flowchart of group-level permissions.](/tableau/current/en-us/server-linux/en-us/Img/perms_evalflow_basic.png "flowchart showing the evaluation flow for effective permissions")

When deciding how group membership should be assigned it’s important to understand how permission rules are evaluated. For more information, see [Effective Permissions](https://help.tableau.com/current/server/en-us/permission_effective.htm).

## Remove permissions that will cause ambiguities and establish default permission patterns

Every site has an All Users group and a Default project .

**All Users group**: Any user added to the site becomes a member of the All Users group automatically. To avoid any confusion with permission rules set on multiple groups, it’s best to remove the permissions from the All Users group.

**Default project**: The Default project works as a template for new projects in the site. All new top-level projects will take their permission rules from the Default project. Establishing baseline permission patterns on the Default project means you will have a predictable starting point for new projects. (Note that nested projects inherit the permission rules from their parent project, not the Default project. )

Remove the permission rule for the All Users group on the Default project

1. Select Explore to see the top-level projects on the site.
2. On the Default project’s Action (…) menu, select Permissions.
3. Next to the All Users group name, select **…**, and then select Delete Rule….

This lets you establish permission rules for the groups that you have full control over without any conflicting permissions assigned to All Users. For more information on how multiple rules are evaluated to determine effective permissions, see [Effective Permissions](https://help.tableau.com/current/server/en-us/permission_effective.htm).

### Create permission rules

Now you can set up the basic permission patterns for the Default project that all new top-level projects will inherit. You may choose to keep the Default project’s permission rules empty and build permissions for each new top-level project individually. However, if there are any permission rules that should apply to the majority of projects, it can be helpful to set them on the Default project.

Remember that the permissions dialog for a project contains tabs for each type of content. **You must set permissions for each type of content at the project level** or users will be denied access to that content type. (A capability is only granted to a user if they are expressly allowed it. Leaving a capability as Unspecified will result in it being denied. For more information, see [Effective Permissions](https://help.tableau.com/current/server/en-us/permission_effective.htm).)

Tip: Every time you create a permission rule at the project level, make sure you look through all the content type tabs.

Create permission rules as desired:

1. Click \+ Add Group/User Rule and start typing to search for a group name.
2. For each tab, choose an existing template from the drop-down or create a custom rule by clicking the capabilities.
3. When finished, click Save.

For more information on setting permissions, see [Set Permissions](https://help.tableau.com/current/server/en-us/permissions.htm#set-permissions).

Example: Project level permissions for each content type

For our example, the majority of projects should be available to most people. For the default project, we’ll use the [permission rules templates](https://help.tableau.com/current/server/en-us/permissions_capabilities.htm#capabilities) to give the core content creators publishing rights and everyone else the ability to interact with workbooks and not much else.

<table class="table--plain" style="width: 100%;"><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Group</td><td style="font-weight: bold;">Projects</td><td style="font-weight: bold;">Workbooks</td><td style="font-weight: bold;">Data Sources</td><td style="font-weight: bold;">(Other content)</td></tr><tr><td style="font-weight: bold;">Core Content Creators</td><td style="text-align: center;">Publish</td><td style="text-align: center;">Publish</td><td style="text-align: center;">Publish</td><td style="text-align: center;">View</td></tr><tr><td style="font-weight: bold;">HR&nbsp;Content Creators</td><td style="text-align: center;">View</td><td style="text-align: center;">Explore</td><td style="text-align: center;">View</td><td style="text-align: center;">None</td></tr><tr><td style="font-weight: bold;">Business Users</td><td style="text-align: center;">View</td><td style="text-align: center;">Explore</td><td style="text-align: center;">View</td><td style="text-align: center;">None</td></tr><tr><td style="font-weight: bold;">HR&nbsp;Users</td><td style="text-align: center;">View</td><td style="text-align: center;">Explore</td><td style="text-align: center;">View</td><td style="text-align: center;">None</td></tr><tr><td style="font-weight: bold;">Core Project Leaders</td><td style="text-align: center;"><a href="https://help.tableau.com/current/server/en-us/permissions_projects.htm#set-a-project-leader">Set as project leader</a></td><td style="text-align: center;">n/a</td><td style="text-align: center;">n/a</td><td style="text-align: center;">n/a</td></tr></tbody></table>

This pattern follows a closed model and limits permissions to basic usage for most content for most users. As new top-level projects are created, these rules are what will be inherited by default, but the permission rules can be modified per project as needed. Remember that the **Human Resources** project should have these permissions removed and its own pattern established.

## Create projects and adjust permissions

After the Default project is set with your custom permissions templates, you can create the rest of your projects. For each project, you can adjust the default permissions as appropriate.

To create a project

1. Select Explore to see the top-level projects on the site.
2. From the New dropdown, select Project.
3. Name the project and, if desired, give it a description.

It can be useful to establish a naming convention. For example, a basic structure might be <DepartmentPrefix><Team> - <ContentUse>; such as DevOps - Monitoring.

The description appears when you hover over a project thumbnail and on the Project details page. A good description can help users know they’re in the right place.

1. [Adjust permissions](https://help.tableau.com/current/server/en-us/permissions.htm#set-permissions) as necessary.
    1. Open the new project.
    2. From the Action menu (...), select Permissions
    3. Modify any permission rules as desired. _Remember to check all the content tabs_.

## Lock content permissions

In addition to permission rules, projects have a content permission setting. This setting can be configured in two ways, either **Locked** (recommended) or **Customizable**.

Locking a project is a way of maintaining consistency and ensuring that all content in the project has uniform permissions (per content type). A customizable project permits authorized users set individual permission rules on pieces of content. For more information, see [Lock content permissions](https://help.tableau.com/current/server/en-us/permissions_projects.htm#lock-content-permissions).

Regardless of the content permission setting, permissions are always enforced on content.

## Possible project structures

Some organizations find it useful to have projects that serve specific purposes. Here are some example projects and their intended uses. Note that these are example templates and you should always test the configuration in your environment.

For information about what capabilities are included with each content type’s permission rule templates, see [Permission capabilities](https://help.tableau.com/current/server/en-us/permissions_capabilities.htm).

Examples: permission settings for specific purposes

#### Workbooks shared for open collaboration on the server

Anyone in the department can publish to the open-collaboration project while their content is in development. Colleagues can collaborate using web editing on the server. Some people call this a sandbox, some call it staging, and so on. On this project you can allow web editing, saving, downloading, and so on.

Here you want not only to enable collaboration, but also to enable people who don’t have Tableau Desktop to contribute and provide feedback.

<table class="table--plain" style="width: 100%;"><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Group</td><td style="font-weight: bold;">Projects</td><td style="font-weight: bold;">Workbooks</td><td style="font-weight: bold;">Data Sources</td><td style="font-weight: bold;">(Other content)</td></tr><tr><td style="font-weight: bold;">Data Stewards</td><td>Publish</td><td>Publish</td><td>Publish</td><td><i>TBD</i></td></tr><tr><td style="font-weight: bold;">Analysts</td><td>Publish</td><td>Publish</td><td>Explore</td><td><i>TBD</i></td></tr><tr><td style="font-weight: bold;">Business Users</td><td>Publish</td><td>Publish</td><td>Explore</td><td><i>TBD</i></td></tr></tbody></table>

Remember that some capabilities in the Publish template (such as Overwrite) may be [prevented by a user’s site role](https://help.tableau.com/current/online/en-us/permission_license_siterole.htm) even if they are allowed that capability.

**Note**: "_TBD_" indicates these permission rules aren't easily determined by the scenario and can be set however makes sense for a given environment.

#### Shared reports that cannot be edited

This could be a project that people who create workbooks and data sources (Analysts and Data Stewards) could publish to when they want to make content available to business users for viewing, with confidence that their work cannot be “borrowed” or modified.

For this type of project, you would deny all capabilities that allow editing or getting the data off of the server for reuse. You would allow viewing capabilities.

<table class="table--plain" style="width: 100%;"><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Group</td><td style="font-weight: bold;">Projects</td><td style="font-weight: bold;">Workbooks</td><td style="font-weight: bold;">Data Sources</td><td style="font-weight: bold;">(Other content)</td></tr><tr><td style="font-weight: bold;">Data Stewards</td><td>Publish</td><td><i>TBD</i></td><td>Publish</td><td><i>TBD</i></td></tr><tr><td style="font-weight: bold;">Analysts</td><td>Publish</td><td>Publish</td><td>View</td><td><i>TBD</i></td></tr><tr><td style="font-weight: bold;">Business Users</td><td>View</td><td>View</td><td>None</td><td>None</td></tr></tbody></table>

#### Vetted data sources for Analysts to connect to

This would be where Data Stewards publish the data sources that meet all of your data requirements and become the “source of truth” for your organization. Project leaders on this project can certify these data sources, so that they rank higher in search results and are included in recommended data sources.

You would allow authorized Analysts to connect their workbooks to data sources in this project, but not download or edit them. You would deny the view capability to the Business Users group for this project, so those users would not even see this project.

<table class="table--plain" style="width: 100%;"><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Group</td><td style="font-weight: bold;">Projects</td><td style="font-weight: bold;">Workbooks</td><td style="font-weight: bold;">Data Sources</td><td style="font-weight: bold;">(Other content)</td></tr><tr><td style="font-weight: bold;">Data Stewards</td><td>Publish</td><td><i>TBD</i></td><td>Publish</td><td><i>TBD</i></td></tr><tr><td style="font-weight: bold;">Analysts</td><td>View</td><td>None</td><td>View</td><td>None</td></tr><tr><td style="font-weight: bold;">Business Users</td><td>None</td><td>None</td><td>None</td><td>None</td></tr></tbody></table>

#### Inactive content

Another possibility is to segregate workbooks and data sources that the site’s administrative views show haven’t been used for a period of time. You could give content owners a time limit before their content is removed from the server.

Whether you do this or delete directly from the working projects is up to your organization. In an active environment, don’t be afraid to be intentional about removing content that is not being used.

<table class="table--plain" style="width: 100%;"><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Group</td><td style="font-weight: bold;">Projects</td><td style="font-weight: bold;">Workbooks</td><td style="font-weight: bold;">Data Sources</td><td style="font-weight: bold;">(Other content)</td></tr><tr><td style="font-weight: bold;">Data Stewards</td><td>None</td><td>None</td><td>None</td><td>None</td></tr><tr><td style="font-weight: bold;">Analysts</td><td>View</td><td>View</td><td><i>TBD</i></td><td><i>TBD</i></td></tr><tr><td style="font-weight: bold;">Business Users</td><td>None</td><td>None</td><td>None</td><td>None</td></tr></tbody></table>

#### Source for workbook templates

This is a project that people can download from but not publish or save to, where authorized publishers or project leaders make template workbooks available. Templates that have your organization’s approved fonts, colors, images, and even data connections built in can save authors a lot of time and keep your reports looking consistent.

<table class="table--plain" style="width: 100%;">
                                <colgroup><col>
                                <col>
                                <col>
                                <col>
                                <col>
                                </colgroup><tbody>
                                    <tr>
                                        <td style="font-weight: bold;">Group</td>
                                        <td style="font-weight: bold;">Projects</td>
                                        <td style="font-weight: bold;">Workbooks</td>
                                        <td style="font-weight: bold;">Data Sources</td>
                                        <td style="font-weight: bold;">(Other content)</td>
                                    </tr>
                                    <tr>
                                        <td style="font-weight: bold;">Authorized Author</td>
                                        <td>Publish</td>
                                        <td>Publish</td>
                                        <td>Publish</td>
                                        <td><i>TBD</i>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="font-weight: bold;">Data Stewards</td>
                                        <td>None</td>
                                        <td>None</td>
                                        <td>None</td>
                                        <td>None</td>
                                    </tr>
                                    <tr>
                                        <td style="font-weight: bold;">Analysts</td>
                                        <td>View</td>
                                        <td>
                                            <p><i>Template</i>: Explore</p>
                                            <p>+&nbsp;</p>
                                            <p><i>Capability</i>:&nbsp;Download Workbook/Save a Copy </p>
                                        </td>
                                        <td>View</td>
                                        <td>None</td>
                                    </tr>
                                    <tr>
                                        <td style="font-weight: bold;">Business Users</td>
                                        <td>None</td>
                                        <td>None</td>
                                        <td>None</td>
                                        <td>None</td>
                                    </tr>
                                </tbody>
                            </table>

## Next steps

Besides projects, groups, and permissions, other data governance themes include:

**User education** 

Help _all_ of your Tableau users become good data stewards. The most successful Tableau organizations create Tableau user groups, have regular training sessions, and so on.

For a common approach to orienting users to the site, see [Dashboard-based Custom Portals](https://help.tableau.com/current/server-linux/en-us/portal_dashboard.htm).

For publishing and data certification tips, see the following topics:

- [Use Certification to Help Users Find Trusted Data](https://help.tableau.com/current/server-linux/en-us/datasource_certified.htm)
- [Prepare for Publishing a Workbook](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_prepare.htm "Get tips for workbook publishing") (links to Tableau Help)
- [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources_about.htm) (links to Tableau Help)

**Optimize extract refresh and subscription activity**

If you use Tableau Server, create policies for extract refresh and subscription schedules, to avoid them dominating the site’s resources. The TC customer presentations by Wells Fargo and Sprint address this subject in detail. In addition, see the topics under [Performance Tuning](https://help.tableau.com/current/server/en-us/perf_tuning.htm).

If you use Tableau Cloud, see the following topics to become familiar with the ways people can refresh extracts:

- [Keep Data Fresh](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm)
- [Use Tableau Bridge to Expand Data Freshness Options](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm)

**Monitoring**

Use administrative views to keep an eye on the site’s performance and content use.

[Administrative Views](https://help.tableau.com/current/server/en-us/adminview.htm)