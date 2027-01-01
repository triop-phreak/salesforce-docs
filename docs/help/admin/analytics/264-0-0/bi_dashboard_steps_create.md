---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63f20b3ed9dce3efc2f3da8d7f49bd0b15f829347a2875fe148563e97a48e553
title: Manage Queries for Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_steps_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8caf94a87c41846aa4c91adbcba51dfa1110b0e62772806626c049e6e45f755d
description: Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Queries for Widgets

Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.

Watch a Demo: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/play_btn.png) Use Steps to Build Wave Dashboard Widgets (English Only)](https://salesforce.vidyard.com/watch/6aA4EKE9jbuhqC2fLoHt85)

To create a query, you can clip a lens from an exploration, use the widget wizard, or create a query manually in dashboard designer. The widget wizard creates a basic query that meets the minimum requirements for the widget. If you need a more robust query, like one that has customized SAQL, manually create your own. The method you choose depends on how much flexibility you need.

Behind the scenes, CRM Analytics assigns a unique ID to each query in the dashboard. Because query IDs, like “Amount\_1,” are not always descriptive, add a query label when you create the query. For example, to clarify the “Amount\_1” query, you can add the label “Won Opportunity Amount.” CRM Analytics generates the query ID based on the label. After creating the query, you can’t change the ID, unless you edit the JSON.

To improve dashboard performance, minimize the number of queries in a dashboard. When possible, reuse a query for multiple widgets. You can reuse any query, except a range or date widget’s query.

- **[Queries and Custom Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps.htm&release=264.0.0&type=5)**  
    Widgets that display data require queries. A widget displays the results returned by a query. For example, a query calculates the average opportunity amount, grouped by region. The widget displays the results in a bar chart format with each bar showing the average amount for a region.
- **[Create a Query with a Lens](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_build.htm&release=264.0.0&type=5)**  
    Manually create a query from the dashboard designer when you’re concerned about the results it returns and not the widget that displays those results. For example, you might build a query that calculates three measures. You can display all measures in a combo chart and display each measure in a separate number widget as well. You can reuse queries in multiple widgets.
- **[Create a Query with the Query Editor](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_saql_build.htm&release=264.0.0&type=5)**  
    Use the query editor to create or customize SAQL or SOQL queries. The query editor gives you additional flexibility over queries created by widget wizards or in the chart and table modes of the lens.
- **[Create a Custom Query with User-Defined Values](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_custom_flex.htm&release=264.0.0&type=5)**  
    Use custom queries to apply user-defined values to dimensions, measures, and limits of other queries. For example, you can create a toggle widget that filters case records based on the following user-defined values: High Priority Cases, Medium Priority Cases, and Low Priority Cases. To enable these custom values to filter your data, you map them to your data using a binding.
- **[Find a Query](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_step_find.htm&release=264.0.0&type=5)**  
    You can find all queries defined in the dashboard in the query panel. The panel organizes queries into categories and provides a search bar to help you locate your queries faster.
- **[Edit a Query](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_steps_edit.htm&release=264.0.0&type=5)**  
    When you edit a query, you can change the details, like the query label. These changes affect all widgets that use the query. You can also change the visualization properties, like chart type. Depending on the method that you use to edit the query, CRM Analytics handles visualization changes differently.
- **[Clone a Query](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_clone.htm&release=264.0.0&type=5)**  
    Clone a query to quickly create a query based on an existing one. Cloning is useful when you can reuse an existing query with just a few tweaks.
- **[Modify the Query Results Based on the Dashboard Viewer](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_query_with_user_tokens.htm&release=264.0.0&type=5)**  
    You can modify a query based on the user viewing the dashboard. For example, you can filter opportunity records to show only those opportunities owned by this user.
- **[Manage Filters from Linked or Embedded Dashboard with External Filters](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_external_filters.htm&release=264.0.0&type=5)**  
    External filters enable you to determine whether dashboard queries can be influenced by filters from linked or embedded dashboards. This means you can selectively apply external filters to specific queries while keeping others isolated.
- **[Migrate CRM Analytics Queries to Data 360 SQL (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_migrate_queries_to_data360_sql.htm&release=264.0.0&type=5)**  
    Data 360 SQL provides improved data handling, larger result sizes, and better scalability. New compact form queries and custom SQL queries now run on Data 360 SQL by default. Existing custom SQL queries continue to use legacy SQL, and can be switched manually to Data 360 SQL for improved performance.
- **[Reuse Results for Data 360 Live Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_reuse_results_for_data360_queries.htm&release=264.0.0&type=5)**  
    Balance dashboard performance and data freshness by configuring how long to reuse query results. CRM Analytics reuses results when you run the same query with the same data access. This reuse improves dashboard responsiveness and reduces repeated queries. Set how long results remain valid before retrieving fresh data.
- **[Dashboard Compatibility Considerations for External Filters](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_external_filters_considerations.htm&release=264.0.0&type=5)**  
    Dashboards created in Summer '25 or later with external filters and targeted faceting can experience errors. These issues commonly occur from inconsistencies during sandbox-to-production org migrations or discrepancies in API versions during deployment.
- **[Optimize a Query](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_optimize.htm&release=264.0.0&type=5)**  
    Queries can slow down your dashboard. Run a performance check on the queries to ensure that they’re running optimally. CRM Analytics identifies query bottlenecks and provides recommendations to improve query performance.
- **[Considerations for Queries with Multiple Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_steps_multidataset.htm&release=264.0.0&type=5)**  
    When a query has multiple datasets, the query results are formatted using the XMD of the first loaded dataset. If the query is faceted, it receives filters for all of its datasets, but broadcasts selections only from its first loaded dataset.
- **[CRM Analytics Quick Sort: Limitations and Guidance](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_quick_sort_ltd.htm&release=264.0.0&type=5)**  
    CRM Analytics offers a powerful quick sort feature, enabling users to sort data directly within table and chart widgets by clicking column headers. However, some query configurations can interfere with this functionality. This document outlines known limitations and provides best practices for effective use of the quick sort feature.
- **[Troubleshoot Unexpected Query Results](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_steps_troubleshooting.htm&release=264.0.0&type=5)**  
    If you have questions about a query’s results, review the query details to learn how CRM Analytics determines the results. Compare the original query to the final query executed by CRM Analytics. If the query is faceted or the dashboard contains global filters, CRM Analytics applies extra filters to query. If the query contains a binding, use the bindings tracer to verify the binding results.
- **[Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5)**  
    Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.

#### See Also

- [Add Chart Widgets to Visualize Data](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_chart_add_flex.htm&release=264.0.0&type=5 "Charts in a CRM Analytics dashboard allow you to visually summarize and trend your data. For example, a donut chart can show the distribution of opportunities across industry type.")
- [Add a Date Widget to Filter Dashboard Results Based on a Date](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_date_add_flex.htm&release=264.0.0&type=5 "A date filter widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a selected date range. The range can use relative dates based on UTC (like 2 years ago), absolute dates (like 1/15/2016), or presets (like Current Fiscal Year To Date). For example, you can add a date widget to filter support cases, showing only cases that closed this month or last month.")
- [Add a List Widget to Filter Dashboard Results Based on a Dimension](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_list_add_flex.htm&release=264.0.0&type=5 "A list filter widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a dimension. For example, a list widget can filter results based on a particular case status or region.")
- [Add a Range Widget to Filter Dashboard Results Based on a Measure](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_range_add_flex.htm&release=264.0.0&type=5 "A range widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a range of values for a measure. For example, a range widget can show only opportunities with amounts between $100,000 and $900,000.")
- [Add a Toggle Widget to Filter Dashboard Results Based on a Dimension](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_toggle_add_flex.htm&release=264.0.0&type=5 "A toggle widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a date or dimension. For example, a toggle widget can show results based on a specific record type.")
- [Add Number Widgets to Include Key Metrics](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_number_add_flex.htm&release=264.0.0&type=5 "Key metrics help you track critical measurements of your business. For example, you can show the total number of open cases or total opportunity amount for the last quarter or the northern region.")
- [Add a Global Filter Panel Widget to Filter Data from the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_scope_add_flex.htm&release=264.0.0&type=5 "The panel can contain single or multiple global filters. Use a global filter to apply the same filter to multiple queries in the dashboard. For example, a dashboard has two charts comparing two sales reps’ performance. To compare apples to apples, both charts must have the same filters. When possible, use a global filter instead of a selection-based filter to improve dashboard performance. If configured, users can change a global filter while viewing the dashboard.")
- [Add a Table Widget to Show Record Details and Create Calculated Columns](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_table_add_flex.htm&release=264.0.0&type=5 "You can add different types of tables to a CRM Analytics dashboard. To view record-level details, add a values table. A values table can show details like how long a case has been open and who owns it. To create custom columns in a table based on calculations from existing fields, add a compare table. If the underlying query contains at least one grouping, you can create a pivot table.")
- [Make the Dashboard Widgets Interactive](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_interactive.htm&release=264.0.0&type=5 "You can make the widgets in CRM Analytics dashboards interactive. For example, you can filter a widget to show only results for the region that’s selected in a list widget. Or, the value of a number widget can change to red when it falls below a threshold. An interaction can also provide progressive navigation and exploration, revealing detailed information with a single click action.")