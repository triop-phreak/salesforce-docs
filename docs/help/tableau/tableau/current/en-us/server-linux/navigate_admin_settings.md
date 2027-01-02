---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbdb9cb81895d5c653729a0a84ee75deb12b1aad7c807e992ed5f3ed51dede6b
title: Navigate the Admin Areas of the Tableau Web Environment
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e33c3721d8182cd2fc78fd22d91a871875b1dbf3190820c8b9587847696f42a6
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Skip to main content](#main-content)

# Navigate the Admin Areas of the Tableau Web Environment

As an administrator on Tableau Server or Tableau Cloud, you can access admin settings that aren’t available to other users to configure sites, users, projects, and to do other content-related tasks.

The settings in this article refer to the Tableau web environment. Tableau Server administrators with appropriate credentials can also change server settings such as processor, caching, authentication, distributed deployment, and related configurations using the TSM web environment. For information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/en-us/sign_in_tsm.htm).

If you’re looking for settings for managing published content, see [Navigate Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/navigating.htm) and [Manage Web Content](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm) in Tableau User Help.

## Access based on site role and number of sites

The menus you get when you sign in to Tableau Server or Tableau Cloud depend on the following conditions:

- Whether you’re a site or server administrator.
    
    Site administrator access is available on Tableau Cloud and Tableau Server. Server administrator access is only on Tableau Server.
- Whether you have access to only one site or to multiple sites.

### Server administrator

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>On a <strong>single-site</strong> server, the site selector does not appear, and all other menus are the same.</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/gs_ms_serveradmin_default.png" alt="">
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>In a <strong>multi-site</strong> environment, menus along the left enable you to modify a specific site or all sites, and to configure users, groups, schedules, tasks, and server settings. </p>
                                <p>To access server administrator settings that affect all sites, open the site menu by clicking the arrow next to the current site name, and then select <span class="uicontrol">Manage all sites</span>.</p>
                                <p>The <span class="uicontrol">Content</span> and <span class="uicontrol">Group</span> tabs go away, and the site menu text changes to <span class="uicontrol">All Sites</span> to let you know you are managing server-wide settings, and options like <span class="uicontrol">Server Status</span> reflect the server-wide view.</p>
                                <p>To return to the site administration menus, select <span class="uicontrol">All Sites</span>, and the select the site you want to manage.</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/gs_ms_serveradmin_site.png" alt="Single-site server menu with no site selector."> <img src="https://help.tableau.com/current/server-linux/en-us/Img/gs_ms_srvadmin_manage.png" alt="Site menu showing the selected option for Manage all sites."> <img alt="" src="https://help.tableau.com/current/server-linux/en-us/Img/gs_ms_serveradmin_allsites.png"></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Site administrator

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>If you are a site administrator for Tableau Cloud or Tableau Server, and you have access to multiple sites, you’ll get menus for selecting which site to manage, and for managing that site’s content, users, groups, schedules, and tasks, and for monitoring its status.</p>
                                <p>The site selector displays the name of the current site. To go to another site, select the site menu, and then select the site name.</p>
                                <p>If you have access to only one site, the site selector does not appear, but all other menus are the same.</p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/gs_ms_siteadmin_contentpage.png" alt="Multiple-site menu with site selector for accessible sites.">
                                
                            </td>
                        </tr>
                    </tbody>
                </table>

## Server administrator tasks

Server administrators (available with Tableau Server Enterprise only) can do the following:

- Monitor server status and activity.
- Generate log files.
- Add sites and edit site settings. Only server administrators can add sites to the server.
- Add users to the server, and assign users to sites.
- Add and manage site groups.
- Add users to or remove users from [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_pools.htm).

To manage settings only for a specific site, you must first navigate to the site. Within each site, you can do the following:

- Administer content: Create projects, move content from one project to another, assign permissions, change ownership of a content resource, and so on.
- Manage schedules for extract refreshes and subscriptions.
- Monitor site activity and record workbook performance metrics.
- Manage storage space limits for content published by users.
- Allow web authoring.
- Enable revision history.
- Allow site administrators to add and remove users.
- Set the maximum number of licenses that site can consume for each license type (Creator, Explorer, Viewer).
- Allow users to subscribe to workbooks and views, and allow content owners to subscribe others to workbooks and views.
- Enable offline snapshots for favorites (iOS only).

## Site administrator tasks

A site administrator on Tableau Cloud or Tableau Server can do the following tasks:

- Administer content: Create projects, move content from one project to another, assign permissions, change ownership of a content resource, and so on.
- View, manage, and manually run schedules for extract refreshes and subscriptions.
- Add and manage site users (if allowed by the server administrator; see [Site Settings Reference](https://help.tableau.com/current/server-linux/en-us/sites_add.htm)).
- Add and manage site groups.
- Monitor site activity.