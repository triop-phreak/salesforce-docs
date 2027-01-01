---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32aaefaa0450755008cade6443d42c7758f5387689716e37f3a4fe03ccec23b
title: Add Widgets to the Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5482eabe0513732787d789a2cd9eb116633d50cdf2f397d1c8da7e21ed015d5
description: Widgets are the basic building blocks of a dashboard. In the dashboard designer, you can add different widgets to perform functions. For example, widgets can calculate key performance indicators, filter dashboard results, visualize your data using interactive charts, and show record-level details in tables.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add Widgets to the Dashboard

Widgets are the basic building blocks of a dashboard. In the dashboard designer, you can add different widgets to perform functions. For example, widgets can calculate key performance indicators, filter dashboard results, visualize your data using interactive charts, and show record-level details in tables.

Watch a Demo: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/play_btn.png) Get to Know Wave Dashboard Widgets (English Only)](https://salesforce.vidyard.com/watch/6aA4EKE9jbuhqC2fLoHt85)

Widgets that display data require a query. A widget determines how to use or display the results returned by a query. For example, a query calculates the average opportunity amount, grouped by region. A bar chart widget displays the results in a bar chart format with each bar showing the average opportunity amount for a region. If the query is faceted, when you select a bar in the chart, other widgets are filtered, showing results for only the selected region.

Most widgets have a wizard that you can use to build the widget, including the underlying query. You can also build your own custom query and apply it to a widget. Multiple widgets can use the same query, unless it's a date or range widget.

Clone widgets to create similar looking components in a CRM Analytics dashboard. For example, you can clone a chart widget and change the chart type to get a different view of the same results. When you clone a widget, you also clone its query. You can also quickly create three number widgets by cloning one of them and modifying their queries’ filters to show total open, total won, and total lost opportunity amounts. To clone widgets, remove queries, clone queries, and view query properties, select the widget while editing the dashboard, and then click the appropriate button.

![The buttons appear when you select a widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_step_action_buttons.png)

To configure how a widget appears, set the properties in the Widget tab. For example, you can show data values and the axis title for a chart widget. You can also apply default properties to ensure that widgets look consistent, like having the same border and background color.

To configure how the widget behaves, set query properties in the **Query** tab. For example, you can choose which measure to display in the widget when its query contains multiple measures. Changes to query properties impact all widgets that are built on the query.

When you save the new version of your dashboard, it’s a good idea to enter a brief description of your changes to the **Version History** field. The description can help you remember what’s unique about this version of the dashboard in case you want to restore this version after you make changes and save a new version. For example, enter Added Number Widget.

- **[Add Number Widgets to Include Key Metrics](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_number_add_flex.htm&release=264.0.0&type=5)**  
    Key metrics help you track critical measurements of your business. For example, you can show the total number of open cases or total opportunity amount for the last quarter or the northern region.
- **[Add Chart Widgets to Visualize Data](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_chart_add_flex.htm&release=264.0.0&type=5)**  
    Charts in a CRM Analytics dashboard allow you to visually summarize and trend your data. For example, a donut chart can show the distribution of opportunities across industry type.
- **[Add a Global Filter Panel Widget to Filter Data from the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_scope_add_flex.htm&release=264.0.0&type=5)**  
    The panel can contain single or multiple global filters. Use a global filter to apply the same filter to multiple queries in the dashboard. For example, a dashboard has two charts comparing two sales reps’ performance. To compare apples to apples, both charts must have the same filters. When possible, use a global filter instead of a selection-based filter to improve dashboard performance. If configured, users can change a global filter while viewing the dashboard.
- **[Add Selection-Based Filter Widgets to Enable Users to Filter the Results](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_add_flex.htm&release=264.0.0&type=5)**  
    Users viewing the dashboard can make selections in these types of widgets, which filter the results of other faceted widgets. Selection-based filter widgets give users the ability to slice and dice the data to view results from different angles. For example, the dashboard viewer can select a region in a list widget to focus the dashboard results on a specific sales location. Unlike with a filter defined by a query, the viewer can filter the results differently (by making another selection) or remove the filter altogether.
- **[Add a Table Widget to Show Record Details and Create Calculated Columns](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_table_add_flex.htm&release=264.0.0&type=5)**  
    You can add different types of tables to a CRM Analytics dashboard. To view record-level details, add a values table. A values table can show details like how long a case has been open and who owns it. To create custom columns in a table based on calculations from existing fields, add a compare table. If the underlying query contains at least one grouping, you can create a pivot table.
- **[Add a Container Widget to Create Sections in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_container_add_flex.htm&release=264.0.0&type=5)**  
    Use a container in a CRM Analytics dashboard to group related widgets. For example, you can use a container widget to create a filter panel on the left side of the dashboard to store all selection-based filter widgets. To distinguish the filter panel from the rest of the dashboard, you can apply a background color and border to the container. When you move this widget, the contained widgets also move while maintaining their spacing and alignment.
- **[Add an Image Widget to Display Graphics in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_image_add_flex.htm&release=264.0.0&type=5)**  
    You can include company logos to brand the CRM Analytics dashboard, icons to categorize results, or graphics to animate the dashboard.
- **[Enrich Your Data with Dashboard Text](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_text_add_flex.htm&release=264.0.0&type=5)**  
    Use text widgets to emphasize important data, make your dashboards more scannable, and tell a more compelling data story.
- **[Add a Navigation Widget to Access Dashboard Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_navigation_add_flex.htm&release=264.0.0&type=5)**  
    Give dashboard viewers an easy way to navigate dashboard pages with a navigation widget. Reuse your navigation widget for a consistent look across dashboard pages.
- **[Add a Link Widget to Link to Other Assets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_link_add_flex.htm&release=264.0.0&type=5)**  
    Take dashboard viewers straight to where they need to go with links to specific assets, like dashboards, pages, queries, lenses, and even web pages. You can also use links to create analysis paths for users to follow, helping them navigate your analytics app, or to perform mass quick actions on record lists.
- **[Recycle and Restore CRM Analytics Dashboards and Lenses](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_recycle_bin.htm&release=264.0.0&type=5)**  
    When you delete a dashboard or lens, it moves to the Recycle Bin instead of disappearing for good. You have 30 days to restore it to its original state before it's permanently gone.
- **[Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5)**  
    Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.