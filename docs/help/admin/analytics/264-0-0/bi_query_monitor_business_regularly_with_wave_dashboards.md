---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7a52ffde64eb6aacc3d81033993fd89e72e1ae730c59578f30f195181ee3ef0
title: Monitor Your Business Regularly with CRM Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_query_monitor_business_regularly_with_wave_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_query_monitor_business_regularly_with_wave_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c39f907961d125a85e78325b8cdd500020655ada327811ae53ca390de323ecbc
description: CRM Analytics dashboards are populated with your data based on queries that you define. To continually get answers to common questions, save and organize your queries in interactive CRM Analytics dashboards. Each time you open the dashboard, the queries get the latest results based on the available data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Monitor Your Business Regularly with CRM Analytics Dashboards

CRM Analytics dashboards are populated with your data based on queries that you define. To continually get answers to common questions, save and organize your queries in interactive CRM Analytics dashboards. Each time you open the dashboard, the queries get the latest results based on the available data.

As the sales executive, the start of your day might include a cup of coffee and the following sales leader dashboard. Each component is based on a query. For example, the timeline chart component shows the cumulative opportunity amount for each week of this quarter. The leaderboard in the left column ranks reps by sales (closed won opportunities).

![The dashboard compares the pipeline, sales, and service performance of this quarter against the previous quarter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_query_dashboard_example.png)

Because of built-in dashboard interactivity, you don’t have to add more queries to ask follow-up questions. For example, to focus on an individual’s performance, select the rep’s donut chart in the leader panel on the left. CRM Analytics filters the dashboard results based on the selected rep. Behind the scenes, CRM Analytics modifies the underlying queries, filtering the results to get the specific rep’s opportunities.

If the dashboard can’t be used to answer a question, hover over a dashboard component and click **Explore** to create a new query based on the same dataset.

![The Explore option appears for the pipeline for the last quarter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_query_dashboard_results_explore.png)

#### See Also

- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")