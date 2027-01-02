---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60df0b12d1362f5052a55dac742c59a9fbc4b8ad38f2701bb7025267756f22cc
title: Administrative Views
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/adminview.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/adminview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7069ed403d8c50704ef5f300def2e43fd2857c89262367237f1a73928841bf17
description: Find and navigate to pre-built admin views and Admin Insights to monitor Tableau Cloud site activity.
---
[Skip to main content](#main-content)

# Administrative Views

The Status page contains an embedded Tableau workbook with various administrative views. These views help you to monitor different types of server or site activity.

**Important:** Beginning with version 2023.1.0 you must install the PostgreSQL driver if you want to use the built-in administrative views. You can find the driver and installation instructions on the [Driver Download page](https://www.tableau.com/support/drivers).  
  
**Upgrading:** If you are upgrading in place, your existing driver will continue to work and you do not need to install the new driver, but downloading and installing the driver will provide the most up-to-date version. If you are upgrading by installing a fresh instance of Tableau Server, you need to download the driver.

## Navigating to administrative views

To see administrative views, click Status. Site administrators can see administrative views for their site. Administrators of multiple sites can see views for the current site.

On a multi-site server, server administrators can see views for the entire server. Click the site menu, and then click Manage All Sites to access the server menus.

![A menu with options for Home, Explore, Favorites, Recents, Users, Groups, Schedules, Tasks, Server Status, and Settings.](/tableau/next/en-us/server/en-us/Img/nav_status_multi_site_serveradmin.png)

To see views for individual sites on a multi-site server, click the site menu, select the site name, and then click Site Status.

![A menu with options for Home, Explore, Favorites, Recents, Users, Groups, Schedules, Tasks, Server Status, and Settings.](/tableau/next/en-us/server/en-us/Img/nav_status_multi_site_serveradmin01.png)

## Other articles in this section