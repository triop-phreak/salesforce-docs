---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2276912c4ab37beb2b6328b56eef5bbbbe468283e0dfc53d95991345403f0f49
title: CRM Analytics Direct Data for Snowflake Tips and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_direct_data_snowflake_tips_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_direct_data_snowflake_tips_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 251d505c30e6b978916c365bdedd8e2a2b7f9fe391ff10df73d6819ad223d5b0
description: It helps to be familiar with these tips and considerations when working with Direct Data for Snowflake.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics Direct Data for Snowflake Tips and Considerations

It helps to be familiar with these tips and considerations when working with Direct Data for Snowflake.

## Tips for Working with Direct Data for Snowflake

To improve the performance of dashboards based on Snowflake queries, it’s important to optimize their query times. Queries that run faster reduce the possibility of reaching query concurrency limits. Applying sound dashboard design principles is also helpful in ensuring that Snowflake-related dashboards run smoothly.

For optimized query times, keep these tips in mind.

- Work with your Snowflake administrator to optimize Snowflake warehouse and data for analytic queries.
- To make it easier for users to creating queries, consider creating SQL views of the Snowflake data for your users.
- Consider creating materialized views in Snowflake for most frequently run queries.
- For larger tables, create filtered views that focus on subsets of data.
- Run the dashboard inspector to monitor and track query times.
- To optimize query times:
    - Select only the columns needed for your visualization.
    - Apply filters to limit the number of rows.
    - Avoid grouping on high-cardinality fields.
    - Avoid using the contains operator. Instead, use the equals operator.

Apply these design principles to dashboards based on Snowflake queries.

- Limit the number of queries on a single dashboard page. Instead, spread queries across multiple pages.
- To minimize the number of queries being executed, reuse the same query in multiple widgets whenever possible.

## Direct Data for Snowflake Considerations

Keep these behaviors in mind when working with CRM Analytics Direct Data for Snowflake.

- Row-level security isn’t applied on Snowflake data. So, users with access to a live dataset can view and explore all data rows in the associated Snowflake table or view.
- Dashboard widgets based on a live dataset appear blank to users without access to that dataset.
- The following features aren’t available with Direct Data for Snowflake:
    - Drill, Focus, and View Data Table actions on lenses. As a workaround, add filters manually.
    - Data-blended queries
    - Downloads as CSV or Excel files
    - Dataset actions. As a workaround, define actions directly on the chart or table.
    - Notifications, subscriptions, and CRM Analytics Watchlists
    - Search insights on data
    - Compact Form v1.0
    - Security predicates and inherited sharing rules
    - Migration via change sets
- You can’t use live datasets as sources in dataflows or recipes.
- You can’t run join operations on live datasets.

Keep these limitations in mind when working with CRM Analytics Direct Data for Snowflake.

- Experience Cloud does not support widgets that use live connectors, such as Snowflake, BigQuery, or Data 360.
- Not all dataset functions are available in direct data compared to CRM Analytics datasets. Specifically, the `Percentage of Group`, `Rank Within Group`, and `Running Total` functions and all of the time series functions aren’t available.
- The dashboard repeater widget doesn’t support dashboard filters. This widget displays date values with both date and time, instead of just the date.
- Bar charts don’t support conditional formatting.
- Because there isn’t a stored dataset for direct data, users can’t change labels in the **Show Fields** modal.
- Advanced custom SQL queries containing subqueries or Common Table Expressions (CTE) don’t work as expected.

For query limits, see [CRM Analytics Direct Data Query Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&release=264.0.0&type=5 "When using CRM Analytics, keep these limits in mind.").

#### See Also

- [Perform Actions on a Salesforce Record from CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_actions_configure.htm&release=264.0.0&type=5 "As you gain insights into your business from CRM Analytics, you sometimes perform actions on an underlying Salesforce record. No need to exit CRM Analytics. You can invoke a Salesforce action on the record directly from CRM Analytics. You can also open web pages, such as search the web for the company name listed in a CRM Analytics lens or dashboard.")