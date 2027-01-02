---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb6cb1c8946a7050b7060f3aa302e849a6f081e7a6c7f40a79c7f974bcc46bba
title: Administrative views for measurement
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0faa52ce4d2288135ec22a970e5d0b49182e11c8218dd30118084d113fd578b2
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Skip to main content](#main-content)

# Administrative views for measurement

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Data from the Tableau Server repository or Tableau Cloud Admin Insights will be analysed using default administrative views and custom administrative views. Administrative views are dashboards that are included with Tableau Server or Tableau Cloud and help you understand how users are interacting with content. Site administrators have access to default [administrative views](https://help.tableau.com/current/server/en-gb/adminview.htm). You navigate to administrative views on the server or site status page as shown below.

<table style="width: 100%;"><tbody><tr><td>Server status</td><td>Site status</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/en-gb/Img/nav_status_multi_site_serveradmin.png" alt="A menu with options for Home, Explore, Favourites, Recents, Users, Groups, Schedules, Tasks, Server Status and Settings."></td><td><img src="https://help.tableau.com/current/blueprint/en-gb/Img/nav_status_multi_site_serveradmin01.png" alt="A menu with options for Home, Explore, Favourites, Recents, Users, Groups, Schedules, Tasks, Server Status and Settings."></td></tr></tbody></table>

Brief descriptions of the site default administrative views are shown below. Site administrators should view these on a weekly basis to understand users’ behaviour.

- Traffic to views – Usage and users for published views. Compare the traffic to the expected audience size. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_serveract.htm))
- Traffic to data sources – Usage and users for published data sources. Compare the traffic to the expected audience size. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_datasources.htm))
- Traffic to Bridge Connected Data Sources – ([Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_bridge_datasources.htm))
- Actions by all users – Actions for all users to see site activities. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_users_all.htm))
- Actions by specific user – Actions for a specific user, including items used. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_user.htm))
- Actions by recent users – Recent actions by users, including last action time and idle time. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_users_recent.htm))
- Background tasks for extracts – Completed, pending and failed extract task details with full details of why an error occurred. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_backgrnd.htm))
- Bridge Extracts – ([Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_bridge_extract.htm))
- Background tasks for non-extracts – Completed, pending and failed non-extract background task details with full details on why an error occurred. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_backgrnd_nonextract.htm))
- Stats for load times – View load times and performance history. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_stats_load_time.htm))
- Stats for space usage – Space used by published workbooks and data sources, including extracts and live connections. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_space.htm))
- Stale Content – ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview-stale-content.htm))

Custom administrative views are useful for deeper analysis of user behaviour and organisation-specific KPIs that are identified. The Tableau Server administrator will extract and publish the default administrative views workbook and its data sources so others can better understand data, content and user behaviour.

Users and project leaders who manage content (but are not full administrators) should be able to view and measure consumption. For Tableau Server and Site Administrators, with the default administrative views workbook published, [data-driven alerts](https://help.tableau.com/current/pro/desktop/en-gb/data_alerts.htm) can be set, such as long view load times or to identify which workbooks and data sources exceed the expected size limit. This means that if you set a standard that extract sizes should be less than 1 GB, then an alert will be triggered for anything 1 GB or larger on the Stats for space usage view. In addition, community-supported data sources, known as [Tableau Server insights](https://github.com/tableau/community-tableau-server-insights), are available for download from GitHub.

Tableau Server Insights data sources are shown below:

- TS background tasks – Primarily for analysing extract refresh and subscription tasks that are run on backgrounder processes.
- TS content – High-level, summarised data for each view, workbook and published data source on Tableau Server.
- TS data connections – Maps both workbooks and published data sources to their underlying data connections. Useful for answering questions about what workbooks connect to what data source, which then connects to what database(s)?
- TS events – Master audit data source showing events happening on Tableau Server – users signing in, accessing views, publishing content, etc.
- TS users – Aggregated information on user activity.
- TS web requests – Requests made through the Tableau Server web server component. Useful for understanding user interaction with vizzes, as well as performance monitoring.

Tableau Cloud site administrators will create the Admin Insights project and data sources. Initially, this project and content is visible to site admins only. Tableau Cloud site administrators should consider who will benefit from this data and grant permissions to it accordingly. Tableau Cloud Admin Insights data sources are shown below:

- TS Events – Master audit data source showing events – users signing in, accessing views, publishing content, etc.
- TS users – Aggregated information on user activity.