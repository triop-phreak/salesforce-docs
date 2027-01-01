---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a15e418e5aa97e3662e0bdc6747511925754fc7d65398e630df4d4721aff203d
title: Add a Range Widget to Filter Dashboard Results Based on a Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_filter_range_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_range_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05aec54a2ae265fa4691ffb802840d8d39d4bfa3db952dea30725190f9963f14
description: A range widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a range of values for a measure. For example, a range widget can show only opportunities with amounts between $100,000 and $900,000.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Range Widget to Filter Dashboard Results Based on a Measure

A range widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a range of values for a measure. For example, a range widget can show only opportunities with amounts between $100,000 and $900,000.

The range widget requires a query that has a single measure and no groupings.

![The values of the group-by dimension show up as the options in the list widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_range_step_relationship.png)

1. Drag the range widget to the dashboard canvas.
2. To open the wizard, click the button inside the widget.
    
    The Select a Field screen appears, showing a list of all measure fields in the specified dataset.
    
    ![The screen shows all dimension fields in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_selection_filter_select_a_field_measure.png)
3. To use a different dataset, click **Change Dataset**.
4. Select the date field that you want to filter on by selecting it from the field list or typing in its API name.
5. Click **Create**.
    
    Behind the scenes, CRM Analytics creates a query with the measure that you selected. CRM Analytics adds the query to the query panel, but you can’t reuse it in other widgets. CRM Analytics doesn’t apply any selections to the widget.
6. To change the widget and query properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
    
    ![Dashboard with a range widget. The widget properties show in the panel on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_range_in_dashboard2.png)
7. To customize the appearance of the widget, set the widget properties.
    
    When you set a property, the widget immediately shows the effects of your change.
8. To show and set the query properties, click **Query** in the right panel.
    
    For example, to enable this widget to filter other faceted widgets, select **Broadcast selections as facets**.
9. To preview your changes to the dashboard, click the Preview button.
    
    The default range shown is the minimum to the maximum values of the measure.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The range widget treats all numeric fields as decimal values, regardless of whether the underlying field contains integers or decimals. As a result, a whole-number field such as Age shows decimal values in the range selector (for example, a field with values 6–18 shows decimal steps such as 6.5 or 12.3). The range widget uses decimal precision by design to maintain consistency with Query Mode. The filter selects all records whose values fall within the specified range.
10. Save the dashboard.

You can set an initial selection that applies when the dashboard opens. The selected range filters other faceted widgets. While viewing the dashboard, viewers can change the selection to filter the results differently. For information about setting an initial selection, see [Set Initial Selections in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_pick.htm&release=264.0.0&type=5 "If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.").

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")
- [Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5 "Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.")
- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")