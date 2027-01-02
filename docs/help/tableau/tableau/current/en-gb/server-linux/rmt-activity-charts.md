---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21ee237056927b22399fe0550be087cd633126c5cd484643a513887a0fce2fa7
title: Tableau Resource Monitoring Tool Activity Pages
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2b4d1ed3472f6dc871c164d007a581deeb0bffb38e34de7ebad5549d9f9e8f8
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Resource Monitoring Tool Activity Pages

The Tableau Resource Monitoring Tool includes dashboards that help you monitor and analyse various performance metrics like hardware resource usage, user activity and the status of Tableau Server processes. They can be useful in identifying performance bottlenecks and the overall health of your Tableau Server.

This topic describes the information on the **Activity** page. The activity page provides the next level of detail to what is seen on the charts on the **Performance** page. The filter selections on either of these dashboards are carried over to the other so you can see corresponding information as you are trying to identify any performance issues.

The activity page includes detailed information about the following:

- VizQL Sessions
- Background Tasks
- Data Queries
- View Loads
- Slowest Views

![Tableau Resource Monitoring Tool activity tab.](/tableau/current/en-gb/server-linux/en-gb/Img/rmt-activity-tabs.png)

## VizQL Sessions

Shows you a list of all the VizQL sessions in the selected time range. A VizQL session is a set of interactions that a user has with a workbook on Tableau Server.

Click on a session ID to see a summary chart and more details such as the requests made during the session, request duration and related workbook sessions. You can also see any related data queries, incidents that have been reported and the environment activity filtered to the same time period as the VizQL session’s time frame.

## Background Tasks

Shows you a list of all the background tasks in the selected time range.

Click on the start time of the task to see more details about the background task including a summary that shows you a comparison of the time it took to complete the task versus the average duration of time taken to complete similar tasks. You can also see any related incidents that have been reported and the overall environment activity during the time this task was run.

Click on the site name to see more information about the site including the number of workbooks, views and VizQL sessions for each project on that site.

## Data Queries

Shows you a list of all the data queries during the selected time range.

Click on a query to see query performance details, the full query text and the connection details.

## View Loads

Shows you the list of rendered views in the selected time range.

The **Load Time Severity Category** filter allows you to filter views are taking much more time to load than is normally expected. This uses the same baseline concept and comparisons used on the **Slow View Load Request** Chart. The baseline is established by calculating the median value of the first 10 times a specific workbook is rendered. Once the baseline is established, every time that same workbook is rendered in the future, the time taken for a workbook to load is then compared to its own baseline.

The categories for the load time severity are as follows:

- **Normal:** <=2x baseline
- **Long:** >=2x baseline
- **Very Long:** >=4x baseline
- **Failed:** Failed to load or resulted in an error
- **Processing:** The baseline calculation is in process and is not yet established.

## Slow Views

Shows you the list of all views that have taken the longest time in descending order. This list is based on average load duration time rather than a comparison against a baseline. You can narrow this list by filtering by duration, publisher, site or a specific view.

- Click on the view to see more details about the load times. You can also see any related incidents that have been reported and the overall environment activity during the time this task was run.
- Click on the workbook to see more details about a specific workbook.

## Who can do this

Any Resource Monitoring Tool user can view the charts.

## Related Topics

- [Monitor Tableau Server Performance with Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/en-gb/rmt-charts.htm)
- [Tableau Resource Monitoring Tool Performance Charts](https://help.tableau.com/current/server-linux/en-gb/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool Content Pages](https://help.tableau.com/current/server-linux/en-gb/rmt-content-pages.htm)