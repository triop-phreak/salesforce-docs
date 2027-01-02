---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7725930dfc054333bbab29e51bfdb8ba316b7fb5cb8eacd485f15b2d810b1b9f
title: Administrative Views for Measurement
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b7f4e4a50535c2fe545f408076d02d97e8807fda3e5d2c8e906787c6ee15493
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Skip to main content](#main-content)

# Administrative Views for Measurement

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Data from the Tableau Server repository or Tableau Cloud Admin Insights will be analyzed using default administrative views and custom administrative views. Administrative views are dashboards that are included with Tableau Server or Tableau Cloud and help you understand how users are interacting with content. Site Administrators have access to default [administrative views](https://help.tableau.com/current/server/en-us/adminview.htm). You navigate to Administrative Views on the Server or Site Status Page as shown below.

<table style="width: 100%;">
                    <tbody>
                        <tr>
                            <td>Server Status</td>
                            <td>Site Status</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/blueprint/en-us/Img/nav_status_multi_site_serveradmin.png" alt="A menu with options for Home, Explore, Favorites, Recents, Users, Groups, Schedules, Tasks, Server Status, and Settings.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/blueprint/en-us/Img/nav_status_multi_site_serveradmin01.png" alt="A menu with options for Home, Explore, Favorites, Recents, Users, Groups, Schedules, Tasks, Server Status, and Settings.">
                            </td>
                        </tr>
                    </tbody>
                </table>

Brief descriptions of the site default administrative views are shown below. Site Administrators should view these on a weekly basis to understand the users' behavior.

- Traffic to Views — Usage and users for published views. Compare the traffic to the expected audience size. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_serveract.htm))
- Traffic to Data Sources — Usage and users for published data sources. Compare the traffic to the expected audience size. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_datasources.htm))
- Traffic to Bridge Connected Data Sources — ([Tableau Cloud](https://help.tableau.com/current/online/en-us/adminview_bridge_datasources.htm))
- Actions by All Users — Actions for all users to see site activities. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_users_all.htm))
- Actions by Specific User — Actions for a specific user, including items used. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_user.htm))
- Actions by Recent Users — Recent actions by users, including last action time and idle time. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_users_recent.htm))
- Background Tasks for Extracts — Completed, pending, and failed extract task details with full details of why an error occurred. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/adminview_backgrnd.htm))
- Bridge Extracts — ([Tableau Cloud](https://help.tableau.com/current/online/en-us/adminview_bridge_extract.htm))
- Background Tasks for Non Extracts — Completed, pending, and failed non-extract background task details with full details on why an error occurred. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/adminview_backgrnd_nonextract.htm))
- Stats for Load Times — View load times and performance history. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_stats_load_time.htm))
- Stats for Space Usage — Space used by published workbooks and data sources, including extracts and live connections. ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/adminview_space.htm))
- Stale Content — ([Tableau Server](https://help.tableau.com/current/server/en-us/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/adminview-stale-content.htm))

Custom administrative views are useful for deeper analysis of user behaviors and organization-specific KPIs that are identified. The Tableau Server Administrator will extract and publish the default administrative views workbook and its data sources so others can better understand data, content, and user behavior.

Users and project leaders who manage content (but are not full administrators) should be able to view and measure consumption. For Tableau Server and Site Administrators, with the default administrative views workbook published, [data-driven alerts](https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm) can be set, such as long view load times or to identify which workbooks and data sources exceed the expected size limit. This means that if you set a standard that extract sizes should be less than 1 GB, then alert for anything 1GB or larger on the Stats for Space Usage View. In addition, community-supported data sources, known as [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights), are available for download from GitHub.

Tableau Server Insights data sources are shown below:

- TS Background Tasks — Primarily for analyzing Extract Refresh and Subscription tasks that are run on Backgrounder processes.
- TS Content — High-level, summarized data for each view, workbook, and Published Data Source on Tableau Server.
- TS Data Connections — Maps both workbooks and published data sources to their underlying data connections. Useful for answering questions about what workbooks connect to what data source, which then connects to what database(s)?
- TS Events — Master audit data source showing events happening on Tableau Server—users signing in, accessing views, publishing content, etc.
- TS Users — Aggregated information on user activity.
- TS Web Requests —Requests made through the Tableau Server web server component. Useful for understanding user interaction with vizzes, as well as performance monitoring.

Tableau Cloud Site Administrators will create the Admin Insights project and data sources. Initially, this project and content is visible to site admins only. Tableau Cloud Site Administrators should consider who will benefit from this data and grant permissions to it accordingly. Tableau Cloud Admin Insights data sources are shown below:

- TS Events — Master audit data source showing events—users signing in, accessing views, publishing content, etc.
- TS Users — Aggregated information on user activity.