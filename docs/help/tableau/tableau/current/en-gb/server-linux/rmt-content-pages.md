---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 780e61812545488ce62911314e10d6de6822f25ae4fd27536143c61bdab0f16e
title: Tableau Resource Monitoring Tool Content Pages
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-content-pages.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-content-pages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2b86810e0e1a1e6c2f47b523b3a00d92b8a531509094bfa1247c67836a4c6a7
description: Understand the Resource Monitoring Tool content pages for sites and workbooks.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Resource Monitoring Tool Content Pages

The Tableau Resource Monitoring Tool includes dashboards that help you monitor and analyse various performance metrics like hardware resource usage, user activity and the status of Tableau Server processes. They can be useful in identifying performance bottlenecks and the overall health of your Tableau Server.

This topic describes the information on the charts on the **Content** page. This page is the main way to look at the details for a specific content item. It is a useful place to start when you need to investigate performance for a specific workbook or a view.

The content page includes detailed information about the following:

- Tableau Sites
- Projects in each Tableau Site
- Workbooks
- Views

You can see performance metrics for the VizQL sessions and data queries related to a project, workbook or a view. You can also see any related incidents specific to workbooks or views.

![Tableau Resource Monitoring Tool content menu.](/tableau/current/en-gb/server-linux/en-gb/Img/rmt-content-page-tabs.png)

## Sites

Shows you a list of sites on your Tableau Server environment including the total number of projects, workbooks and VizQL sessions.

## Projects

Shows you a list of all the projects on a site. Click on the project to see a list of all the workbooks, views and related VizQL sessions, and data queries.

## Workbooks

Shows you a list of all the workbooks on a site. Click on a workbook to see the load times, VizQL session information, related data queries and any reported incidents specific to this workbook.

## Views

Shows you a list of all the Views on a site. Click on view to see the load times for the view, VizQL session information, related data queries and any reported incidents specific to the view.

## Who can do this

Any Resource Monitoring Tool user can view the charts.

## Related Topics

- [Monitor Tableau Server Performance with Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/en-gb/rmt-charts.htm)
- [Tableau Resource Monitoring Tool Performance Charts](https://help.tableau.com/current/server-linux/en-gb/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool Activity Pages](https://help.tableau.com/current/server-linux/en-gb/rmt-activity-charts.htm)