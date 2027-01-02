---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1f508bec6b883541b59e840cd13a516819edd09d90207b691d6344972bbf193
title: Permissions Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35dde36ada283447c1932cd9881e2475057afbffe884d2d9a90c83d5dc2e892b
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Skip to main content](#main-content)

# Permissions Data Source

Permissions contains the explicit permissions for all users and content on the site. Administrators can use the data source to identify gaps in permissions security and ensure that only the appropriate users can access content items.

**Note:** Site roles determine the maximum capabilities a user can have. For example, a Viewer can't web edit, even if they're allowed in a user or group rule. Based on the order that permissions are evaluated, users may have different capabilities than listed in the data source. For more information, see [Effective permissions](https://help.tableau.com/current/online/en-us/permission_effective.htm).

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: Which users and groups have access to content?

Use these steps to create a view that displays which users and groups have access to content.

1. Connect to the Permissions data source.
2. From the Data pane, drag Item Type, Item Name, Item Parent Project Name, and Controlling Permissions Project Name to the Rows shelf. This creates a hierarchical view of your site content and shows how permissions are determined, for example, if permissions are set at the project level or on individual content items.
3. From the Data pane, drag Grantee Name and Grantee Type to the Rows shelf. Adding these dimensions shows the users and groups with access to the content.
4. From the Data pane, drag Capability Type to the Rows shelf. The capabilities for users and groups are displayed.

## Locked projects and inherited permissions

When a project is locked, the content items it contains inherit their permissions from that project. These items include workbooks, data sources, and prep flows. They don't have their own explicit permission rules.

In the Permissions data source, content items in a locked project appear as a single row where Grantee Name and Capability Type are null. The null values mean the item inherits its permissions from the controlling project, which the Controlling Permissions Project Name field identifies. They don't indicate a gap in the data or that access is missing.

To find the permissions that apply to a content item, use these steps:

1. Connect to the Permissions data source.
2. From the Data pane, drag Item Name, Item Type, Controlling Permissions Project Name, Grantee Name, and Capability Type to the Rows shelf.
3. From the Data pane, drag Item Name to the Filters shelf and select a content item from a locked project. The item appears with null Grantee Name and Capability Type values.
4. Edit the Item Name filter, and then filter by the project name from the Controlling Permissions Project Name field. The view shows the grantees and capabilities that apply to the content item.

## Do more with your data

Using Tableau Prep, you can join Permissions with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join Site Content to Permissions on "Item LUID = Item LUID" (left join)
- Join Permissions to TS Users on "User LUID = User LUID"
- Join Permissions to Groups on "Grantee LUID = Group LUID" (right join)

> [!TIP]
> 
> To streamline analysis, delete the All Users group rule or edit the rule to remove permissions.

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Permissions data source. Each row of data corresponds to a combination of user, content item, and permission capability.

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Folder</th>
                            <th>Field Name</th>
                            <th>Type</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td rowspan="3">Capabilities</td>
                            <td>Capability Type</td>
                            <td>String</td>
                            <td>The ability to perform a given action on the item. Options include view, filter, download, or delete and are unique to the item type. This value is null for content items in a locked project.</td>
                        </tr>
                        <tr>
                            <td>Permissions Description</td>
                            <td>String</td>
                            <td>A description of the permission value.</td>
                        </tr>
                        <tr>
                            <td>Permission Value</td>
                            <td>Number</td>
                            <td>A numerical representation of the explicit permissions for a content item. Lower values indicate precedence. For example, denying a capability to a group (8) is overridden by allowing that capability to a user in the group (7).</td>
                        </tr>
                        <tr>
                            <td rowspan="3">Grantees</td>
                            <td>Grantee LUID</td>
                            <td>String</td>
                            <td>The LUID of the grantee. Either the user LUID or Group LUID. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Grantee Name</td>
                            <td>String</td>
                            <td>The name of the grantee. Either the user email or group name. This value is null for content items in a locked project.</td>
                        </tr>
                        <tr>
                            <td>Grantee Type</td>
                            <td>String</td>
                            <td>The type of the grantee. Either user or group.</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Items</td>
                            <td>Controlling Permissions Project Name</td>
                            <td>String</td>
                            <td>The name of the project that controls permissions for the nested project. For content items in a locked project, this field identifies the project the item inherits its permissions from. For more information, see <a href="#locked-projects" class="xref">Locked projects and inherited permissions</a>.</td>
                        </tr>
                        <tr>
                            <td>Item Hyperlink</td>
                            <td>String</td>
                            <td>Full URL to the item on the site. Useful for creating hyperlinks on a dashboard.</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>String</td>
                            <td>The LUID of the item. The LUID is unique within each item type and site. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>String</td>
                            <td>Display name of the item.</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Name</td>
                            <td>String</td>
                            <td>The name of the item's parent project.</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>String</td>
                            <td>The type of content item. Such as a data source, prep flow, project, or workbook.</td>
                        </tr>
                        <tr>
                            <td>Top Parent Project Name</td>
                            <td>String</td>
                            <td>The name of the item's top-level project.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>String</td>
                            <td>The LUID of the Tableau Cloud site. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>String</td>
                            <td>The name of the Tableau Cloud site.</td>
                        </tr>
                        <tr>
                            <td rowspan="5">-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC.</td>
                        </tr>
                        <tr>
                            <td>User Email</td>
                            <td>String</td>
                            <td>The email address of the user with explicit permission.</td>
                        </tr>
                        <tr>
                            <td>User LUID</td>
                            <td>String</td>
                            <td>The LUID of the user with explicit permission.</td>
                        </tr>
                        <tr>
                            <td>User Site Role</td>
                            <td>String</td>
                            <td>The site role of the user.</td>
                        </tr>
                        <tr>
                            <td>Has Permission?</td>
                            <td>Calculated field</td>
                            <td>Indicates whether the grantee is allowed access to an item. Doesn't take into account the Site Administrator capability. Site Administrators have more permissions than the calculation captures.</td>
                        </tr>
                    </tbody>
                </table>