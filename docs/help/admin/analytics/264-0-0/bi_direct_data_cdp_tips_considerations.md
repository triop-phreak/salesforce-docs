---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa725ee9cae3000f92167d44b6bbeade48254bbffc3e11af3ae55dc3974c5b9
title: CRM Analytics Direct Data for Data 360 Tips and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_direct_data_cdp_tips_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_direct_data_cdp_tips_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a3be8a1a32bea5a5eaadf43a4c6dde71b4573c692a497d8cd716c1d0fcad5e9
description: It helps to be familiar with these tips and limitations when working with Direct Data for Data 360.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics Direct Data for Data 360 Tips and Limitations

It helps to be familiar with these tips and limitations when working with Direct Data for Data 360.

## Tips for Working with Direct Data for Data 360

To improve the performance of dashboards based on Data 360 queries, apply these design principles:

- When possible, create a Data 360 Calculated Insight for complex metrics before using them in Direct Data for Data 360. To avoid additional query times processing joins, include all columns you plan to use in dashboard visualizations or tables.
- Limit the number of queries on a single dashboard page. Instead, spread queries across multiple pages.
- Avoid complex queries that can increase query times. You can also run the dashboard inspector to monitor and track query times.

## Direct Data for Data 360 Limitations

These features aren’t available with Direct Data for Data 360.

- Security predicates and inherited sharing rules
- Export data to CSV or Excel files
- Filter data by fiscal calendar
- Notifications and CRM Analytics Watchlists
- Dataset actions
- Search insights on data
- Einstein Discovery
- Compact Form v1.0
- Migration via change sets

Keep these limitations in mind when working with CRM Analytics Direct Data for Data 360.

- Experience Cloud supports widgets that use Data 360 live connectors, and does not support Snowflake and BigQuery live connectors.
- Not all dataset functions are available in Data 360 direct data compared to CRM Analytics datasets. Specifically, the `Percentage of Group`, `Rank Within Group`, and `Running Total` functions and all of the time series functions aren’t available.
- The dashboard repeater widget doesn’t support dashboard filters. This widget displays date values with both date and time, instead of just the date.
- Bar charts don’t support conditional formatting.
- Advanced custom SQL queries containing subqueries or Common Table Expressions (CTE) don’t work as expected.
- Data updates from Data 360 batch transforms can only be scheduled for hourly and daily updates, where CRM Analytics recipe schedules can refresh data every 5 minutes.