---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10ba9a6e533d43bddd610e37945c36f07678296115b0f54d6add88858894b56c
title: Sales Analytics Executive Overview – Pipeline Performance Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_exec_pipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_exec_pipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f113dd15857ba423360ff48ca32b3d22791e91d9fa82ec8f15f5d2bae2b65e9
description: Sales executives get instant pipeline status. You can view the current amount in the pipe, comparison to the previous period, projected closing, and top deals by lead source, product, account, and region. Also get top-level views of sales and service performance.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Executive Overview – Pipeline Performance Dashboard

Sales executives get instant pipeline status. You can view the current amount in the pipe, comparison to the previous period, projected closing, and top deals by lead source, product, account, and region. Also get top-level views of sales and service performance.

![Sales Analytics executive overview pipeline dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_exec_pipe.png)

## Default Behavior and Recommended Options

Pipeline Performance chart (1) shows results for the current quarter. View results from a different period by changing the selection in the filter at top (2). Also shows pipeline coverage for the period, assuming you track quotas for your team. And shows average deal size for open opportunities set to close that period.

Top deals widget (3) defaults to deals set to close during selected period (**Open Pipeline**). Switch toggle to **Pipeline Generated** to see deals generated during the period.

To view sales and service performance overviews, click **View Details** buttons in Sales Performance (4) and Service Performance (5) charts.

## Wizard and Other Setup Options

- Products. Only included if you add Products to your app on the wizard page that lets you add objects.
- Services data. Only included if you add Cases to your app on the wizard page that lets you add objects.

## Datasets Used

- Opportunities
- Opportunity Products (if you add Products to the app)
- User Allocation
- Pipeline Trending
- Cases (if you add Cases to the app)

## KPI Calculations

Pipeline Performance

![Sales Analytics exec pipe overview detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_exec_pipe_detail1.png)

- (1) Pipeline Performance. Total amount open opportunities for selected period.
- (2) Comparison to prior period (quarter, year, month, and so on, depending on selected period). (Total amount open opportunities to date in selected period - Total amount open opportunities in prior period) / Total amount open opportunities in prior period. Prior period uses historical open pipeline amount.
- (3) Pipe coverage. Total open quota / Remaining quota for selected period. Remaining quota equals Sum of total sales rep quota - Closed won.
- (4) Avg Deal Size. Average Amount for open opportunities in selected period.

Top Deals

![Sales Analytics exec pipe dashboard top deals chart detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_exec_pipe_detail_top_deals.png)

- (1) This period (quarter, year, month, and so on, depending on selected period). Either total open set to close this quarter or total created this quarter (open or closed) depending on whether you select Open Pipe or Pipe Generated (a).
- (2) Last period (quarter, year, month, and so on, depending on selected period). Either historical amount open at the same time last period or total pipeline generated last period.
- (3) Change. This Period - Last Period.

Product Name widget appears only if you add Products to your app.

Sales Performance

![Sales Analytics exec performanc dashboard sales summary](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_exec_sales_details.png)

- (1) Sales performance. Total closed won in selected period.
- (2) Comparison to prior period (quarter, year, month, and so on, depending on selected period). (Total closed won in current period - total closed won prior period) / Total closed won prior period.
- (3) Total closed over time. Total closed won by week.

Service Performance

![Sales Analytics exec dashboard service performance detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_exec_service_details.png)

- (1) Service performance. Average days to close cases during selected period.
- (2) Comparison to prior period (quarter, year, month, and so on, depending on selected period). (Average time to close in selected period - Average time to close in prior time period) / Average time to close in prior time period.
- (3) Timeline. Average time to close cases by week.