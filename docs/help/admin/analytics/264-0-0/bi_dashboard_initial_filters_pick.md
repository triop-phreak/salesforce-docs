---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf0cf72b6c580af99b29f8f4a5261a11f74afd09815c65a01f60219ba724e17b
title: Set Initial Selections in the Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_initial_filters_pick.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_pick.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7661722bf4ec96381cc1e0b4d86b23841686df792958965a8139cdd33cba294b
description: If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Initial Selections in the Dashboard

If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.

If a widget’s query is configured to require a selection, set the initial selection. If you don’t, CRM Analytics selects the first value when the dashboard opens.

CRM Analytics selects the value if it’s present in the results, otherwise, it attempts to search the data for the result by name. If the value is still not found, it’s unselected. Keep in mind, for any custom query like `SAQL`, `SOQL`, or `SQL`, the system assumes the results are complete and doesn't attempt to remotely search for additional values. For more information about query limits for a `SAQL` query type, see [saql Step Type Properties](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-saql.html).

1. While editing the dashboard, click ![More button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_more_icon.png) and then select **Pick Initial Selections**.
    
    CRM Analytics previews the dashboard.
2. Make selections in chart, date, list, range, or toggle widgets.
    
    You can also select a row in a compare table.
3. Click **Done**.
    
    CRM Analytics saves the selections as start values for the widget queries. You can view the initial selections in the query properties.
    
    ![The Initial Filters step property shows the initial value for a step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_step_initial_filter_selection.png)

- **[Dynamically Set Initial Selections Based on the Dashboard Viewer](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_user_tokens.htm&release=264.0.0&type=5)**  
    You can set initial filter selections to show information that’s relevant to the logged in user. For example, you can filter a sales dashboard such that each sales rep views only their sales opportunities and performance. You can set initial filter selections based on the user ID, user name, role ID, or role name of the logged in user.

#### See Also

- [Add Selection-Based Filter Widgets to Enable Users to Filter the Results](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_add_flex.htm&release=264.0.0&type=5 "Users viewing the dashboard can make selections in these types of widgets, which filter the results of other faceted widgets. Selection-based filter widgets give users the ability to slice and dice the data to view results from different angles. For example, the dashboard viewer can select a region in a list widget to focus the dashboard results on a specific sales location. Unlike with a filter defined by a query, the viewer can filter the results differently (by making another selection) or remove the filter altogether.")
- [Modify the Query Results Based on the Dashboard Viewer](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_query_with_user_tokens.htm&release=264.0.0&type=5 "You can modify a query based on the user viewing the dashboard. For example, you can filter opportunity records to show only those opportunities owned by this user.")