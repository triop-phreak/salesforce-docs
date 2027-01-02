---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bde18213c9966aa0a7104c0b2f556f902e68245d700463f3a6c811245b3210a
title: Permissions, Site Roles, and Licenses
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/permission_license_siterole.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/permission_license_siterole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e09a9bb7ac3b69b1987cddf9630fa1b0ba6925692261e250b2e77e8a79d4b26
description: Understand how site roles, licenses, and permissions interact in Tableau.
---
[Skip to main content](#main-content)

# Permissions, Site Roles, and Licenses

Adding a user to Tableau Cloud requires an available license. (Users can also be added as unlicensed and configured so they will consume a license only when they first sign in. For more information, see [Grant License on Sign In](https://help.tableau.com/current/server-linux/en-us/grant_role.htm).) For each site the user belongs to they have exactly one site role, restricted by their license. A user has permissions for content on the site, restricted by what their site role allows.

Licenses and site roles apply to users. Permission capabilities apply to content.

**Licenses** are assigned to a user when they are created (or sign in for the first time) on the Tableau Server or Tableau Cloud site. Users are licensed as a **Creator**, **Explorer**, or **Viewer**.

- License levels are consumed based on the maximum _site role_ a user can have on that server.
    - Server Administrator, Site Administrator Creator, and Creator site roles use a Creator license.
    - Site Administrator Explorer, Explorer (can publish), and Explorer site roles use at least an Explorer license.
    - Viewer site role uses at least a Viewer license.
    - An unlicensed user can exist on the site, but they cannot sign in unless they were added with grant site role on sign in.
- For Tableau Server, a user consumes only one license per server, even if they are a member of multiple sites. If a user is a member of multiple sites, their required license level is determined by their highest site role. (For example, if a user has a Creator site role in one site and a Viewer site role in two others, they consume a Creator license.)

**Site roles** are assigned to a user for each site they are a member of.

- Site roles determine the maximum capabilities a user can have in that site. (For example, a user with a site role of Viewer will never be able to download a data source even if that capability is explicitly granted to them on a specific data source.)
- Site roles do not inherently grant any capabilities in and of themselves—with the exception of the administrator site roles. Administrators always have all capabilities applicable to their license level.

**Permissions** consist of _capabilities_, like the ability to save to a project, web edit a workbook, connect to a data source, etc. They apply to group or user on a specific piece of content (project, data source, workbook, view, or flow). For more information, see [Permission Capabilities and Templates](https://help.tableau.com/current/server-linux/en-us/permissions_capabilities.htm).

- Permission capabilities are not given to a group or user in a vacuum but rather in the context of content. A user can have different capabilities for different content assets.
- Permissions are evaluated based on the interplay of a user’s site role and the permission rules for that user or any groups they are members of.
- Some actions such as web authoring might require combinations of capabilities. For more information, see [Permission settings for specific scenarios](https://help.tableau.com/current/server-linux/en-us/permissions.htm#Permissi).

## Site roles and their maximum capabilities

These tables indicate what capabilities are available for a site role. There may be other ways for a user with a site role to perform a similar action. For example, although Viewers can't be given the Share Customized capability to make their custom views visible to others on the workbook, they can share custom views by copying the view URL. See [General capabilities allowed with each site role](https://help.tableau.com/current/server-linux/en-us/users_site_roles.htm#site-role-capabilities-summary) for more information on what each site role can do.

For more information about each capability, see [Permission Capabilities and Templates](https://help.tableau.com/current/server-linux/en-us/permissions_capabilities.htm).

### Projects

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon.">  View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon.">  Publish</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Workbooks

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon.">  View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_filter_icon.png" alt="Filter icon."> Filter</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_viewcomments_icon.png" alt="View comments icon."> View Comments</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_addcomments_icon.png" alt="Add comments icon."> Add Comments</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloadimage_icon.png" alt="Download full data icon.">  Download Image/PDF</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloadsumdata_icon.png" alt="Download sum data icon."> Download Summary Data</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_explain_data_icon.png" alt="Explain Data icon."> Run Explain Data <a href="#dagger">†</a></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_sharecustomized_icon.png" alt="Share Customized icon."> Share Customized</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloadfulldata_icon.png" alt="Download full data icon."> Download Full Data</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_webedit_icon.png" alt="Web edit icon."> Web Edit</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_full_data_query.png" alt="Full data query icon."> Full Data Query <a href="#ddagger">‡</a></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloadwkbksaveas_icon.png" alt="Download workbook and save as icon."> Download Workbook/Save a Copy</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_ai_access.png" alt=""> AI Access</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_api_access_icon.png" alt="Move icon."> API Access</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_metrics_icon.png" alt=""> Create/Refresh Metrics <a href="#section">§</a></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_move_icon.png" alt="Move icon."> Move</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_extract_refresh.jpg" alt="icon for extract refresh permission capability"> Refresh Extracts</p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

† Prior to Tableau 2021.3, the availability of Explain Data was controlled at the server level only using the tsm configuration set option ExplainDataEnabled. In 2021.3 and later, availability of Explain Data can be controlled in site settings and in a workbook using the Run Explain Data capability. The availability of Explain Data in viewing mode is controlled in a workbook in the Explain Data Settings dialog box.

‡ Full Data Query (FDQ) can be granted to all site roles. It works together with API or AI Access to grant those tools the ability to query the full data. FDQ is not the same as Download Full Data.

§ Prior to Tableau 2021.3, the Create/Refresh Metrics capability was controlled by the Download Full Data capability.

### Data Sources

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon.">  View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_connect_icon.png" alt="Connect icon."> Connect</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloaddatasource_icon.png" alt="Download data source icon."> Download Data Source</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_pulse_metric_icon.png" alt="Create Metric Definitions icon"> Create Metric Definitions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_extract_refresh.jpg" alt="icon for extract refresh permission capability"> Refresh Extracts</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Data Roles

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon."> View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_move_icon.png" alt="Move icon."> Move</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Flows

To run flows on a schedule, you must have a Data Management license. For information about configuring flow settings, see [Create and Interact with Flows on the Web](https://help.tableau.com/current/server/en-us/web_author_flows.htm). Explorer (can publish) license users can run flows on Tableau Server and Tableau Cloud. Starting in version 2020.4 Explorer license users cannot run flows, even if the administrator grants them the Run Flow permissions.

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon."> View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_downloaddatasource_icon.png" alt="Download data source icon."> Download Flow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_webedit_icon.png" alt="Web edit icon."> Web Edit</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_connect_icon.png" alt="Connect icon."> Run Flow</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_move_icon.png" alt="Move icon."> Move</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Ask Data Lenses

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon."> View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_move_icon.png" alt="Move icon."> Move</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Metrics (retired 2024.2)

> [!TIP]
> 
>  The information in this section is for the legacy metrics feature, which was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. For information about permissions for Tableau Pulse metrics, see [Set Up Your Site for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#permissions).

**Retirement of the legacy metrics feature**

Tableau's legacy metrics feature was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. In October 2023, Tableau retired the ability to embed legacy metrics in Tableau Cloud and in Tableau Server version 2023.3. With Tableau Pulse, we've developed an improved experience to track metrics and ask questions of your data. For more information, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm) to learn about the new experience and [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm) for the retired feature.

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon."> View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_move_icon.png" alt="Move icon."> Move</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Collections

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon."> View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Virtual Connections

Virtual connections require a Data Management license. See [About Data Management](https://help.tableau.com/current/server-linux/en-us/dm_overview.htm) for details.

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Capability</td>
                            <td>Creator</td>
                            <td>Explorer (can publish)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_view_icon.png" alt="View icon."> View</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_connect_icon.png" alt="Connect icon."> Connect</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#dasterisk">**</a>
                            </td>
                            <td><a href="#dasterisk">**</a>
                            </td>
                            <td><a href="#dasterisk">**</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_save_icon.png" alt="Save icon."> Overwrite</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_move_icon.png" alt="Move icon."> Move</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_delete_icon.png" alt="Delete icon."> Delete</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/perms_setperms_icon.png" alt="Set Permissions icon."> Set Permissions</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_allow_icon.png" alt="Permissions allowed icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/permissions_deny_icon.png" alt="Permissions denied icon.">
                            </td>
                        </tr>
                    </tbody>
                </table>

\* Although the Explorer role can be given the Move capability, they can’t have the Publish capability on a project and therefore there is no place for them to move content to. The Move capability should therefore be considered not possible for Explorer site roles.

\*\* Although the Explorer (can publish) role can be given the **Connect** capability for Virtual Connections, the ability to create a new data source of any kind, including Virtual Connections, is only available for users with a Creator site role. Similarly, Explorer and Viewer role users can't access the UI to connect to new or existing data sources. The **Connect** capability should be considered not possible for any role but Creator.