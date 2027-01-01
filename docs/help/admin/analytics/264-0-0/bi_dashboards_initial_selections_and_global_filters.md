---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74add6445ee914eeb24a1ded72275a533ffa018f82f666b8ccbe8cb6e5ca9e63
title: Set Initial Selections and Global Filters in the Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboards_initial_selections_and_global_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_initial_selections_and_global_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 296a22b9c4c7fe27aad87d6d9cdbce20a65e5427bf563a7e9df5a35055f4253a
description: Set the initial selections and global filters that appear when the dashboard first opens. To analyze the results from a different angle, the dashboard viewer can change the initial selections and, if configured, global filters while viewing the dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Initial Selections and Global Filters in the Dashboard

Set the initial selections and global filters that appear when the dashboard first opens. To analyze the results from a different angle, the dashboard viewer can change the initial selections and, if configured, global filters while viewing the dashboard.

- **[Set Initial Selections in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_pick.htm&release=264.0.0&type=5)**  
    If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.
- **[Set Initial Global Filters in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_global_filters_pick.htm&release=264.0.0&type=5)**  
    If the CRM Analytics dashboard contains global filters, you can set the initial filters that are applied when the dashboard first opens. If a global filter is unlocked, the dashboard viewer can change the filter while viewing the dashboard. Global filters apply to all queries in the dashboard unless a query is configured to ignore these filters.