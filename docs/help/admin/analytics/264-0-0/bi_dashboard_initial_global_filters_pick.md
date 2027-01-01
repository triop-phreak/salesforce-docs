---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 224f2d249471de3129c24d1c0989836b8bffb3e3eea14bf1c4a20e26fee71e69
title: Set Initial Global Filters in the Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_initial_global_filters_pick.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_global_filters_pick.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 803d7e16312c378c30a50e42f7de6304baeb279f9852788d2a891bca9eaef968
description: If the CRM Analytics dashboard contains global filters, you can set the initial filters that are applied when the dashboard first opens. If a global filter is unlocked, the dashboard viewer can change the filter while viewing the dashboard. Global filters apply to all queries in the dashboard unless a query is configured to ignore these filters.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Initial Global Filters in the Dashboard

If the CRM Analytics dashboard contains global filters, you can set the initial filters that are applied when the dashboard first opens. If a global filter is unlocked, the dashboard viewer can change the filter while viewing the dashboard. Global filters apply to all queries in the dashboard unless a query is configured to ignore these filters.

1. While editing a dashboard, select a global filter, and then click **Pick Initial Values** (1).
    
    ![Pick Initial Values menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_initial_global_filter_pick.png)
2. Choose the initial filter value for each global filter, then click **Apply**.
3. Click **Done**, and save the dashboard.

#### See Also

- [Add a Global Filter Panel Widget to Filter Data from the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_scope_add_flex.htm&release=264.0.0&type=5 "The panel can contain single or multiple global filters. Use a global filter to apply the same filter to multiple queries in the dashboard. For example, a dashboard has two charts comparing two sales reps’ performance. To compare apples to apples, both charts must have the same filters. When possible, use a global filter instead of a selection-based filter to improve dashboard performance. If configured, users can change a global filter while viewing the dashboard.")
- [Control How Filtering Works in Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_faceting_filtering.htm&release=264.0.0&type=5 "Use query faceting settings to control whether filters get applied to embedded dashboards. For example, to apply filters to a dashboard when it’s opened from a link widget, enable faceting in the underlying query.")