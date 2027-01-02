---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b6fc45ee0bf3c7efd6be722f165126b67a0d8ecfa1056e3b7e6f6fef6a37a74
title: Set a Site's Web Authoring Access
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/en-us/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98c9c56fb39e2aca6712458fe0af32075f10d8687f23e459e7b773a0d47f5bda
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Set a Site’s Web Authoring Access and Functions

Tableau Server administrators can specify at the site level whether to allow users to edit published views in the web environment and configure other web authoring functionality.

By default web authoring functionality is enabled for all sites. Users with the Web Edit capability can create and edit workbooks directly on the server. Turn off web authoring if you want users to be able to view and interact with published workbooks but not make any changes to the core information.

The steps below describe how to set web authoring and other associated functionality for an entire site. For more granular control over which users can use web editing, you can use projects, groups, and permissions. See [Set Web Edit, Save, and Download Access on Content](https://help.tableau.com/current/server/en-us/web_author_who.htm).

For information about how to enable authoring for flows on the web, see [Create and Interact with Flows on the Web](https://help.tableau.com/current/server/en-us/web_author_flows.htm).

## Turn web authoring on or off for a site

**Note:** This setting is only available for Tableau Server. Web authoring is enabled for Tableau Cloud and cannot be turned off.

1. In a web browser, sign in to the server as an administrator and go to the site in which you want web authoring to be enabled. In that site, click Settings.
2. In the **Web Authoring** section, select Workbooks. Let users edit workbooks in their browser. to enable the functionality.
    
    Clear the check box to turn off web authoring for that site.
    
    ![Make views on your site uneditable](/tableau/current/en-us/online/en-us/Img/web_author_disable4.png)
3. If your site is already in production, and you want the change to take effect immediately, restart the server.
    
    Otherwise, the change takes effect after server session caching expires or the next time users sign in after signing out.

### Notes

- When you enable web authoring, make sure that, on the appropriate workbooks or views, the permission rule for a user or group allows the **Web Edit** capability.
- If you turn off web authoring on a production site and do not complete the last step to restart the server, users might continue to have authoring access until their session caches expire or they sign out.

## See which sites allow web authoring

To confirm which sites allow web authoring, on the site-selection menu at the top, select Manage All Sites, and then go to the Sites page.

![The Sites page showing which sites allow web authoring.](/tableau/current/en-us/online/en-us/Img/web_author_disable3.png)

## About cross-database joins

To improve performance for cross-database joins, Tableau will now default to deciding whether it should perform joins within Tableau using Hyper, or move data into the connected live database as a temporary table and perform joins there.

The option in Settings for each site to configure cross-database joins is still visible, but it can no longer be changed from the default.

![Cross-Database Joins setting with options to always perform joins in the database or let Tableau decide where to join.](/tableau/current/en-us/online/en-us/Img/cross_database_join_web_setting.png)

For more information, see [Improve performance for cross-database joins](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm#cross_dbase_joins_perf).