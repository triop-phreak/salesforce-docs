---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf2fbf7ca0605232cebbf198500b2e05a6ec40d472b0330129bf0b8fffc9f7c2
title: Use the Sales Performance Dashboard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_use_einstein_financial_services_dashboard_sales_perf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_use_einstein_financial_services_dashboard_sales_perf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 060f924fb6e3043ed518dab34931e48e96b6294943c934ba3f04d4a4ab21253b
description: Visualize progress toward sales goals over time. Start by learning which opportunities could use your attention to move them along the sales process. Then get insight into whether you’re going to be able to make your quota and evaluate your pipeline to learn about opportunities you can accelerate. Finally evaluate ways to turn more opportunities into wins.
products:
  - Financial Services
release: "264"
---
# Use the Sales Performance Dashboard (Managed Package)

Visualize progress toward sales goals over time. Start by learning which opportunities could use your attention to move them along the sales process. Then get insight into whether you’re going to be able to make your quota and evaluate your pipeline to learn about opportunities you can accelerate. Finally evaluate ways to turn more opportunities into wins.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note For metrics definitions for this and other Analytics for Wealth Management dashboards, see the [Analytics for Wealth Management Dashboard Glossary (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_use_einstein_financial_services_dashboard_glossary.htm&release=264.0.0&type=5 "Learn the contents and use of metrics, filters, and other common dashboard elements. Keep this glossary open in a separate window as you use the dashboards."). The glossary also defines the contents and use of global filters that appear along the top of dashboards, most of which appear in multiple dashboards.

![Sales Performance dashboard opened to What's in my pipeline? page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/einstein_analytics/fsc_fin_serv_analytics_sales_perf_dashboard.png)

To view the performance of individual advisors, select a team member from the **Advisor Name** global filter at the top. You can also view performance by stage, opportunity type and age, opportunity amount, and time period. Global filter selections persist across all the dashboard’s pages.

## What Needs My Attention? Page

The dashboard opens to the What Needs My Attention? Page, which highlights high-value opportunities that require immediate action from the team. Shows opportunities that have stayed in a stage longer than the average for the stage, and ones where there's no recent activity. Click an element of one of the top two charts to get the specifics about opportunities in that category in the Opportunities Details table at the bottom.

## Will I Make My Number? Page

Shows your team's progress toward quota, including your target and the number of business days left in the period. View quarter-over-quarter and year-over-year historic comparisons. Roll cursor over a chart element for details for that date, and scroll down to Opportunities Detail chart to see specifics for all open opportunities.

## What's in My Pipeline? Page

Shown previously. To help you zero in on high-opportunity segments of the pipeline, shows open pipe by stage, market segment, and opportunity type. Also shows total open pipe and open deals. Click an element in a chart at the top to see details about opportunities in the following table.

## How Has My Pipeline Changed? Page

Trends your pipeline, showing how it has changed between two dates (for example, quarter to date) for opportunities forecast to close within a specific time period. Change the **Pipeline Start and End Date** filter to view deals for a preset period (year, quarter, month, and so on), or select a custom period.

_Metrics for Waterfall Chart_

- Start. Value ($) of opportunities open at the start of selected period.
- New. Value ($) of opportunities created during selected period.
- Reopen. Value ($) of opportunities reopened during selected period.
- Expanded. Total increase in value ($) of open opportunities whose value has increased and are scheduled to close during selected period.
- Moved In. Value ($) of opportunities with close dates that shifted to close during selected period.
- Moved Out. Value ($) of opportunities with close dates originally within the selected period that shifted out of selected period.
- Reduce. Total decrease in value ($) of open opportunities whose value has decreased and are scheduled to close during selected period.
- Closed Won. Value ($) of opportunities that are closed and won during selected period.
- Closed Lost. Value ($) of opportunities that are closed and lost during selected period.
- Today. Value ($) of opportunities open today or at the end of selected period.

## How Can I Win More Deals? Page

Visualizations help you understand how to win more deals. Top charts compare won and lost opportunities and show your team’s win rate over time. Use the following **Understanding Win Rate** chart to help understand what drives your win rate. Change the two selections in the chart to see what factors combine to increase or decrease win rate. Click a bubble in **Win Rate Mix** and view results for that combination in **Deals Won/Lost**. For example, the combination of a specific market segment (millennials, retirees, high net worth, and so on) and an opportunity type (such as simple or complex) can result in a higher win rate. Look for opportunities with that combination to increase your win rate.