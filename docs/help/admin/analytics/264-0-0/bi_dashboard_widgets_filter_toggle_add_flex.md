---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba4d68790decea3cd78c5108eff03df7b545f839e78c1662dd630744c375bf7c
title: Add a Toggle Widget to Filter Dashboard Results Based on a Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_filter_toggle_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_toggle_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c3b7b9c9ebf915b3225b523f75891ebb1f665b325313267b3a783ff8188ef6d
description: A toggle widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a date or dimension. For example, a toggle widget can show results based on a specific record type.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Toggle Widget to Filter Dashboard Results Based on a Dimension

A toggle widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a date or dimension. For example, a toggle widget can show results based on a specific record type.

The toggle widget requires a query that has a single grouping based on a dimension. The values of the grouping appear as the toggle options.

![The values of the group-by dimension show up as the options in the list widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_toggle_step_relationship.png)

You can also create a custom query to specify a user-defined list of values for the toggle widget.

1. Drag the toggle widget to the dashboard canvas.
2. To open the wizard, click the button inside the widget.
    
    The Select a Field screen appears, showing a list of all dimension fields in the specified dataset.
    
    ![The screen shows all dimension fields in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_selection_filter_select_a_field_dim.png)
3. To use a different dataset, click **Change Dataset**.
4. Select the dimension field to show each of its values as a toggle option. Field can be selected from the list or by typing in its API name.
5. Click **Create**.
    
    Behind the scenes, CRM Analytics creates a query grouped by the field that you selected. CRM Analytics adds the query to the query panel, making it available for use by other widgets in the dashboard. CRM Analytics doesn’t apply any selections to the widget.
    
    ![The toggle widget doesn't apply any selections, by default.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_toggle_in_dashboard.png)
6. If needed, increase the size of the widget to show the display names of all toggle options.
    
    ![The resized widget shows all toggle options, including the measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_toggle_in_dashboard_resized.png)
7. To change the widget and query properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
8. To customize the appearance of the widget, set the widget properties.
    
    For example, you can set the styling properties for all toggle options in the “General” section, except the selected option, which you set under the “Selected Tab Style” section. You might choose different styling for the selected toggle option to indicate which option is selected while viewing the dashboard.
    
    ![The styling properties, like Text Color and Display Value and Format, appear under the General section of the widget properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_dashboard_toggle_widget_properties_styling.png)
9. To add an interaction, select **Create Interaction | +Add Action**.
    
    ![Creating an interaction for a list widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_dashboard_widgets_filter_toggle_add_flex_2.png)
    
    1. Use the menu to set up an action.
        
        ![Selecting action settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_dashboard_widgets_filter_toggle_add_flex_3.png)
10. To show and set the query properties, click **Query** in the right panel.
    
    For example, to enable this widget to filter other faceted widgets, select **Broadcast selections as facets**.
    
    While viewing the dashboard, a user can select a toggle option in this widget to filter other faceted widgets. To allow the viewer to make single or multiple selections, configure this widget’s query properties. You can specify whether selections are optional or required. You can also set an initial selection that applies when the dashboard opens. While viewing the dashboard, viewers can undo the selection or change the selection to filter the results differently. For information about setting an initial selection, see [Set Initial Selections in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_pick.htm&release=264.0.0&type=5 "If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.").
11. To preview your changes to the dashboard, click the Preview button.
12. Save the dashboard.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")
- [Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5 "Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.")
- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")