---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e45a8aff18e35e94c738d0cfb65aaab554f1b5f2ebaa0a5916d6964ad6bbbb
title: Add a List Widget to Filter Dashboard Results Based on a Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_filter_list_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_list_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82971e484186e8acc137f07f17b0540f951526f331fcc71c839699f9a015826d
description: A list filter widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a dimension. For example, a list widget can filter results based on a particular case status or region.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a List Widget to Filter Dashboard Results Based on a Dimension

A list filter widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a dimension. For example, a list widget can filter results based on a particular case status or region.

The list widget requires a query that has a single grouping based on a dimension. The values of the grouping appear as the values in the list.

![The values of the group-by dimension show up as the options in the list widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_list_step_relationship.png)

You can also create a custom query to specify a user-defined list of values for the list widget.

1. Drag the list widget to the dashboard canvas.
2. To open the wizard, click the button inside the widget.
    
    The Select a Field screen appears, showing a list of all dimension fields in the specified dataset. Select the desired field from the list or locate a field by typing in its API name.
    
    ![The screen shows all dimension fields in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_selection_filter_select_a_field_dim.png)
3. To use a different dataset, click **Change Dataset**.
4. Select the date field that you want to filter on.
5. Click **Create**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)
    
    Tip To create a user-defined list of values instead of using values from a dataset, click **Customize**.
    
    Behind the scenes, CRM Analytics creates a query grouped by the field that you selected. CRM Analytics adds the query to the query panel, making it available for use by other widgets in the dashboard. In addition, by default, the list widget is collapsed and CRM Analytics doesn’t apply any selections to the widget.
    
    ![List widget is collapsed, only showing the selected value.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_list_collapsed.png)
6. To add an interaction, select **Create Interaction | +Add Action**.
    
    ![Creating an interaction for a list widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_dashboard_widgets_filter_list_add_flex_2.png)
    
    1. Use the menu to set up an action.
        
        ![Selecting action settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_dashboard_widgets_filter_toggle_add_flex_3.png)
7. To expand the list and show more values, increase the size of the widget.
    
    ![List widget is expanded, showing multiple values in the list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_list_expanded.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you don’t expand the list, when a user views the dashboard, they can select the dropdown arrow to see the values in the list. To navigate list filters with a keyboard, use the tab key to select a list filter then press the space bar to expand it. Use the tab key to maneuver around the widget. To view and navigate the list values, press the up and down arrows.
8. To change the widget and query properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
    
    ![Dashboard with a list widget. The widget properties show in the panel on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_list_in_dashboard2.png)
9. To customize the appearance of the widget, set the widget properties.
    
    When you set a property, the widget immediately shows the effects of your change.
10. To show and set the query properties, click **Query** in the right panel.
    
    For example, to enable this widget to filter other faceted widgets, select **Broadcast selections as facets**.
    
    While viewing the dashboard, a user can select a dimension in this widget to filter other faceted widgets. To allow the viewer to make single or multiple selections, configure this widget’s query properties. You can specify whether selections are optional or required. You can also set an initial selection that applies when the dashboard opens. While viewing the dashboard, viewers can undo the selection or change the selection to filter the results differently. For information about setting an initial selection, see [Set Initial Selections in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_pick.htm&release=264.0.0&type=5 "If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.").
11. To preview your changes to the dashboard, click the Preview button.
12. Save the dashboard.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")
- [Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5 "Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.")
- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")