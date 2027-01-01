---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3509690a0200813c0e2b890fb63e635d7846eee2d17bc15508adf9d4fe1c4dd6
title: Sales Analytics Sales Overview Home (Embedded)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_overview_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_overview_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e4c0b3d03d7e0cc0e7abd6e7a84f21d1204b983c56896906e996f9470962904
description: Designed to be embedded in the Lightning Home page, the dashboard lets sales reps see their KPIs the second they log into Salesforce. They can also quickly access the Sales Analytics dashboards that matter most to them.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Sales Overview Home (Embedded)

Designed to be embedded in the Lightning Home page, the dashboard lets sales reps see their KPIs the second they log into Salesforce. They can also quickly access the Sales Analytics dashboards that matter most to them.

![Sales Analytics Rep Home dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_rep_overview_home.png)

## Default Behavior and Recommended Options

Embed the dashboard in the Lightning Home page using the Lightning App Builder without using any filter syntax. By default, data is filtered to show data for the rep viewing the dashboard. You see only opportunities and activities that you own.

Edit the dashboard to set target lines and the upper bounds for gauges. With the dashboard open in Analytics Studio, click the edit icon ![The dashboard editing icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_edit_icon.png) to open the designer, then click the widget you want to edit. Look for the value you want to change in the properties panel on the right and change it there. When you’re done, save the dashboard.

Click **View Sales Rep Overview**, **View Product Whitespace**, and **View Activity Overview** to open other dashboards.

## Wizard and Other Setup Options

The **View Product Whitespace** button appears and links to the Whitespace dashboard only if you select Products on the wizard page that lets you choose to add objects. Otherwise, you see a **View Pipeline Trending** button, which links to the Trending dashboard.

## Datasets Used

- Opportunities
- Opportunity Splits (if you add Opportunity Splits to the app on the wizard page that lets you add objects)
- Pipeline Trending
- Activities

## KPI Calculations

- Closed Won (1). Total amount closed won opportunities in the selected period.
- Closed Won comparison (2). (Total amount closed won opportunities in the selected period - Total closed won opportunities in the previous period) / Total closed won opportunities in the previous period.
- Open Pipe (3). Total number of open opportunities with close dates within the selected period.
- Open Pipe comparison (4). (Total open pipe in the selected period - Total open pipe in the previous period) / Total open pipe in the previous period. The amount of open pipe in the previous period is based on data from the same day of the previous period. For example, if the period is _this month_, the amount is for the same day for the previous period minus 1 month.
- Activities Completed (5). Total number of activities completed in the selected period.
- Activities Completed comparison (6). (Total number of activities completed in the selected period - Total number of activities completed in the previous period) / Total number of activities completed in the previous period.