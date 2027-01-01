---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a9b78dcaa64bea8e5f78409cc3dad15591e224b73ced7020196f2cfe7e77a1c
title: Add Number Widgets to Include Key Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_number_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_number_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c94fdff8c074ffd7d5c0937869576b99ea4780e4a9a3bcc448c5d453e07aa840
description: Key metrics help you track critical measurements of your business. For example, you can show the total number of open cases or total opportunity amount for the last quarter or the northern region.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add Number Widgets to Include Key Metrics

Key metrics help you track critical measurements of your business. For example, you can show the total number of open cases or total opportunity amount for the last quarter or the northern region.

The number widget requires a query that has at least one measure. If the query has multiple measures, you can choose which measure to display in the widget properties—by default, the first measure shows. If you include groupings, the widget displays the measure for the first group.

1. Drag the number widget to the dashboard canvas.
2. To open the wizard, click the button inside the widget.
    
    One of the following screens appears.
    
    - The Choose Data screen appears, showing the most recently used datasets first. Select the dataset in the Create Query tab or select an existing query in the Use Existing Query tab.
        
        ![The Select a Dataset screen shows a list of all fields in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_select_a_dataset.png)
    - The lens appears, showing a bar chart with the Count of Rows measure. CRM Analytics selects the dataset that you used to create the previous query. To use a different dataset or an existing query, click **Back**.
        
        ![The explorer shows the default chart, a bar chart that displays the count of rows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_explorer_default_bar_chart.png)
3. In the lens, click **Untitled Query** and enter the query label.
    
    CRM Analytics creates the query ID from the label. After you create the query, you can’t change the query ID. CRM Analytics refers to queries by their ID so dashboards don’t break if you change the labels.
4. To add a measure, click **+** under the Bar Length field.
    
    The Count of Rows measure shows, by default. To change a measure, click the measure and then choose a new one.
5. To sort, reorder, or delete a measure, click the down arrow to the right of the measure and select the option.
    
    ![The measure options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_step_measures.png)
    
    Alternatively, to quick sort on a measure, click the measure’s field header. Quick sort isn’t available for charts with these underlying queries:
    
    - When the compact-form query has interactions present on the sort order
    - When the SAQL query contains union statements or interactions
    - When the query is in PIGQL
6. To add a filter, select **Filters**, click **+** under Filters, and then select the field to filter by.
    
    You can add multiple filters.
    
    ![When you add a filter, you must pick the field on which to filter the data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_step_filters.png)
7. To delete the filter, click ![Delete Filter button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_step_filters_delete_button.png).
8. Click **Done**.
    
    Behind the scenes, CRM Analytics created a query based on what you configured in the lens. CRM Analytics adds the query to the query panel, making it available for use by other widgets in the dashboard. In addition, the widget shows the calculated measure.
9. To change the widget and query properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
    
    ![Dashboard with a number widget. The widget properties show in the panel on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_number_in_dashboard.png)
    
    For example, to shorten the number that appears in the widget, select **Shorten number** in the widget properties. Check out the unit symbols for shortened numbers.
    
      
    | Symbol | Unit | Example |
    | --- | --- | --- |
    | K | Thousand (10^3) | 4K = 4,000 |
    | M | Million (10^6) | 4M = 4,000,000 |
    | B | Billion (10^9) | 4B = 4,000,000,000 |
    | T | Trillion (10^12) | 4T = 4,000,000,000,000 |
    | P | Quadrillion (10^15) | 4P = 4,000,000,000,000,000 |
    | X | Quintillion (10^18) | 4X= 4,000,000,000,000,000,000 |
    | Z | Sextillion (10^21) | 4Z = 4,000,000,000,000,000,000,000 |
    | Y | Septillion (10^24) | 4Y = 4,000,000,000,000,000,000,000,000 |
    | m | Thousandth (10^-3) | 4m = 0.004 |
    | μ | Millionth (10^-6) | 4μ = 0.000004 |
    | n | Billionth (10^-9) | 4n = 0.000000004 |
    | p | Trillionth (10^-12) | 4p = 0.000000000004 |
    | f | Quadrillionth (10^-15) | 4f = 0.000000000000004 |
    | a | Quintillionth (10^-18) | 4a = 0.000000000000000004 |
    | z | Sextillionth (10^-21) | 4z = 0.000000000000000000004 |
    | y | Septillionth (10^-24) | 4y = 0.000000000000000000000004 |
10. To customize the appearance of the widget, set the widget properties.
    
    When you set a property, the widget immediately shows the effects of your change.
11. To show and set the query properties, click **Query** in the right panel.
12. To preview your changes to the dashboard, click the Preview button.
13. Save the dashboard.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")
- [Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5 "Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.")
- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")