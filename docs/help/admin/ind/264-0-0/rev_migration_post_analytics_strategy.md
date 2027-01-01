---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f3ea99963f5a2b4037224f0fa0cc27c4948832706c79a790156faa8843018ac
title: Reporting Strategy Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_post_analytics_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7390f0d1031ece08eee33079a6e4bca65415a0ab01b3901c6e39eb223a33561
description: Preserve reporting continuity during your CPQ-to-Revenue Cloud migration by covering baseline extraction, report prioritization, and unified executive reporting with Data 360 or Tableau.
products:
  - Revenue Cloud
release: "264"
---
# Reporting Strategy Recommendations

Preserve reporting continuity during your CPQ-to-Revenue Cloud migration by covering baseline extraction, report prioritization, and unified executive reporting with Data 360 or Tableau.

## Establish a Reporting Baseline Before Go-Live

Before cutover, extract and archive your current CPQ reporting baselines. Include metrics such as quota attainment, pipeline, Annual Recurring Revenue (ARR), Monthly Recurring Revenue (MRR), renewal rates, churn, and average deal size. These baselines support post-migration performance comparisons and help track outcomes over time.

## Rebuild Reports in Revenue Cloud

Start by exploring the [prebuilt Revenue Cloud Intelligence dashboards](https://help.salesforce.com/s/articleView?id=ind.revenue_management_intelligence_for_revenue_cloud.htm&release=264.0.0&type=5 "Revenue Management Intelligence offers a comprehensive suite of Tableau Einstein dashboards to assess revenue strategies and achieve cost-effective results. Integrated with Data 360, the dashboards feature detailed data visualizations and analysis of key performance indicators, enhancing the efficiency of revenue strategies. Revenue Cloud uses analytics across all functional areas of Revenue Cloud to create a smarter, more efficient product-to-cash solution."), which cover many common reporting needs.

Use the migration as an opportunity to simplify your reporting by removing unused or redundant reports. Avoid recreating every CPQ report one-for-one in Revenue Cloud. Instead, identify the reports that are genuinely decision-critical, typically 10–15, and rebuild those reports first. Here are some of the key reports to rebuild early.

- Pipeline and Forecast: Quote-to-opportunity linkage, pipeline by stage
- ARR/MRR Dashboard: Active subscription ARR, new ARR, expansion ARR, churn
- Renewal Dashboard: Upcoming renewals by date, value, and sales owner
- Quote Cycle Time: Time from quote creation to closure, approval bottleneck analysis
- Billing and Invoice Status: Outstanding invoices, collections aging, payment status

## Use Data 360 or Tableau for Executive Reporting

For companies that must report across CPQ historical data and Revenue Cloud current data at the same time, Data 360 is the recommended approach. Data 360 can ingest data from both environments and create a unified reporting layer for executive dashboards.

#### See Also

- [Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US)
- [Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&language=en_US)