---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6165cbac7aa178c56d56ce073e031a874a3665dd05d09e844e4439a33e607e1
title: Administrative views for monitoring
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_administrative_views.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_administrative_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a9fda51b4d22cb37cee83cdd7241404b673a057b382d8fa580efccbf71331f7
description: Blueprint guidance on monitoring Tableau with default and custom administrative views and Accelerators.
---
[Skip to main content](#main-content)

# Administrative views for monitoring

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Data from Tableau Server or Tableau Cloud can be analysed using default administrative views ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview.htm)[| Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview.htm)), custom administrative views and [Tableau Accelerators](https://help.tableau.com/current/pro/desktop/en-gb/accelerators.htm).

Administrative views are dashboards that are included with Tableau Server or Tableau Cloud and help you understand system utilisation and how users are interacting with content so that you can proactively monitor system activity and other scheduled tasks.

To access administrative views in Tableau Server or Tableau Cloud, your [site role](https://help.tableau.com/current/server/en-gb/users_site_roles.htm) must be set to either Server Administrator or Site Administrator. Tableau Server administrators can view administrative views for all server activity; Tableau site administrators have access to Tableau Server’s default administrative views limited to their respective site. For Tableau Cloud, site administrators have access to default administrative views for their respective site as well as Tableau Cloud, including a starter workbook and curated data sources.

Navigate to Administrative views on the server or site status page as shown below.

<table style="width: 100%;"><tbody><tr><td>Server status</td><td>Site status</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/en-gb/Img/nav_status_multi_site_serveradmin.png" alt="A menu with options for Home, Explore, Favourites, Recents, Users, Groups, Schedules, Tasks, Server Status and Settings."></td><td><img src="https://help.tableau.com/current/blueprint/en-gb/Img/nav_status_multi_site_serveradmin01.png" alt="A menu with options for Home, Explore, Favourites, Recents, Users, Groups, Schedules, Tasks, Server Status and Settings."></td></tr></tbody></table>

  

BEST PRACTICE RECOMMENDATION:

Regularly spend time understanding the Tableau usage patterns and system utilisation.

- Tableau Server: Understand how the application is performing throughout the day. Keep a close watch on background tasks, such as extract refreshes and subscriptions, to make sure they are executing on time and during off-peak hours/periods as much as possible. For heavy extract workloads, it is recommended to isolate the backgrounder processes to their own node.
- Tableau Cloud: Understand the success/failure of scheduled tasks and Bridge resource utilisation.

## Default administrative views

Brief descriptions of the default administrative views that are most applicable to Tableau Server administrators and Tableau Cloud site administrators are shown below:

- Background tasks for extracts – Completed, pending and failed extract task details with full details of why an error occurred. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_backgrnd.htm))
- Traffic to Bridge Connected Data Sources – ([Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_bridge_datasources.htm))
- Bridge Extracts – ([Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_bridge_extract.htm))
- Background tasks for non-extracts – Completed, pending and failed non-extract background task details with full details on why an error occurred. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_backgrnd_nonextract.htm))
- Background task delay – Difference between scheduled and actual start times of background tasks. Use the view to help you identify places where you can improve server performance by redistributing task schedules and optimising tasks. Background task delays are an important metric to determine whether you should isolate backgrounder processes and scale out to add additional capacity for data refreshes. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_background_task_delay.htm))
- Stats for load times – View load times and performance history. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_stats_load_time.htm))
- Performance of views – Overall distribution of view load times and slowest views in a given time period. Compare spikes in the number of sessions with spikes in slow load times to identify the times of day when high user traffic is slowing down the server. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_performance_views.htm))
- Performance of flow runs – View to see the performance history for all the flows on a site. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_performance_flows.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/prep_conductor_admin_views.htm#performance-of-flow-runs))
- Stats for space usage – Space used by published workbooks and data sources, including extracts and live connections. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview_space.htm)).
- Server disk space – Current and historical disk space usage, by server node. Use the server disk space view to see how much disk space is in use on the server(s) that run Tableau Server, where disk space refers only to the partition where Tableau Server is installed. You can also use this view to identify sudden changes in disk space usage. ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview_space_all_nodes.htm))
- Stale Content – ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview-stale-content.htm))
- [Tableau Desktop Licence Usage](https://help.tableau.com/current/server/en-gb/adminview_desktop_license_usage.htm) – Summary of usage for Tableau Desktop licences. Manage licences efficiently and determine if you need more or fewer licences. This view is only available to server administrators.
- [Tableau Desktop Licence Expirations](https://help.tableau.com/current/server/en-gb/adminview_desktop_license_expiration.htm) – Expiration information for Tableau Desktop licences. This view is only available to server administrators.

The following default administrative views will be monitored primarily by site administrators and project leaders, which are covered in [Measurement of Tableau user engagement and adoption](https://help.tableau.com/current/blueprint/en-gb/bp_measure_user_engagement.htm)

- [Traffic to views](https://help.tableau.com/current/server/en-gb/adminview_serveract.htm) – Usage and users for published views. Compare the traffic to the expected audience size.
- [Traffic to data sources](https://help.tableau.com/current/server/en-gb/adminview_datasources.htm) – Usage and users for published data sources. Compare the traffic to the expected audience size.
- [Actions by all users](https://help.tableau.com/current/server/en-gb/adminview_users_all.htm) – Actions for all users to see site activities.
- [Actions by specific user](https://help.tableau.com/current/server/en-gb/adminview_user.htm) – Actions for a specific user, including items used.
- [Actions by recent users](https://help.tableau.com/current/server/en-gb/adminview_users_recent.htm) – Recent actions by users, including last action time and idle time.

BEST PRACTICE RECOMMENDATION:

Publish the Tableau admin workbooks for creating data-driven alerts aligned with your thresholds.

- Tableau Server: You should publish and extract the default administrative views workbook and set your alerts. After opening the administrative views in Tableau Server, you can copy the temporary workbook to your computer, open it in Tableau Desktop and publish it to Tableau Server for others to view. In Tableau Server 10.x to 2018.1, the location is “Tableau Server\\data\\tabsvc\\temp”. In 2018.2 and later, it can be under any VizQL server process. For example: Tableau Server\\data\\tabsvc\\temp\\vizqlserver\_1.20182.18.0627.2230.  
      
    In the published admin views workbook, set [data-driven alerts](https://help.tableau.com/current/pro/desktop/en-gb/data_alerts.htm) on the Stats for space usage and Stats for load times views to identify which workbooks and data sources exceed the expected size limit or load time according to your governing standards. For example, if you have a < 10 second load time standard, the data-driven alert will notify you of load times > 10 seconds. Similarly, if you have a 1 GB standard for workbook or data source size, the data-driven alert will notify you of workbooks or data sources > 1 GB.
- Tableau Cloud: Copy the Admin Insights starter workbook to a new project and set your alerts. Some examples include login activity to see if your user base falls below a certain threshold and publishing activity.

## Custom administrative views

Custom administrative views are useful for deeper analysis of user behaviour and organisation-specific KPIs that are identified. For Tableau Server, you can start with the default administrative views, connect to the Tableau Server Repository to create your own connections or use [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights), which are curated data sources to perform deeper analysis on your deployment.

BEST PRACTICE RECOMMENDATION:

Grant permission to Tableau Server Insights or Tableau Cloud Admin Insights data sources as a starting point for further analysis by others in custom administrative views. For more information on managing Tableau Cloud Admin Insights, see [Tips for managing Admin Insights](https://help.tableau.com/current/online/en-gb/adminview_insights_manage.htm#tips-for-managing-admin-insights).

Available for download from GitHub, [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights) data sources are shown below:

- TS background tasks – Primarily for analysing extract refresh and subscription tasks that are run on backgrounder processes.
- TS content – High-level, summarised data for each view, workbook and published data source on Tableau Server.
- TS data connections – Maps both workbooks and published data sources to their underlying data connections. Useful for answering questions about what workbooks connect to what data source, which then connects to what database(s)?
- TS events – Master audit data source showing events happening on Tableau Server – users signing in, accessing views, publishing content, etc.
- TS users – Aggregated information on user activity.
- TS web requests – Requests made through the Tableau Server web server component. Useful for understanding user interaction with vizzes, as well as performance monitoring.

Tableau Cloud site administrators will create the Admin Insights project and data sources. Initially, this project and content is visible to site admins only. Tableau Cloud site administrators should consider who will benefit from this data and grant permissions to it accordingly. Tableau Cloud Admin Insights data sources are shown below:

- TS Events – Master audit data source showing events – users signing in, accessing views, publishing content, etc.
- TS users – Aggregated information on user activity.

## Tableau Accelerators

[Tableau Accelerators](https://help.tableau.com/current/pro/desktop/en-gb/accelerators.htm) are pre-built dashboards designed to help you get a jump-start on your data analysis. Our collection of Accelerators includes two dashboards that administrators can use to improve dashboard load times at scale; read [more on the Tableau blog](https://www.tableau.com/en-gb/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Access the complete set of Accelerators on the [Tableau Exchange](https://exchange.tableau.com/) and in Tableau Desktop. Additionally, selected Accelerators are available to use when you create a workbook in Tableau Cloud.

## Secure on-premises servers

To prevent users with publish/explore permissions from connecting to Tableau Server resources that they shouldn't have access to, complete the following steps to configure and secure your on-premises servers.

1. Create a PostgreSQL user account.
2. Name it: tbladminviews
3. Select the least privileges for Admin views.
4. Change the Admin views workbook templates to use tbladminviews instead of tblwgadmin.
5. Add connection IP policy to deny private (non-routable) IP addresses:
    
    1. Change connection IP default rule to Allow
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. Deny private (non-routable) IP addresses
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255