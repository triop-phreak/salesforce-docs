---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dd917a4867dc2484779333c958f62286a2b8c945e927e877c88d956520c4092
title: Add a Date Widget to Filter Dashboard Results Based on a Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_filter_date_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_filter_date_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa3d2606b0c1f8227209eadd709aa8699b784f6ea08010b7c712942b734d897e
description: A date filter widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a selected date range. The range can use relative dates based on UTC (like 2 years ago), absolute dates (like 1/15/2016), or presets (like Current Fiscal Year To Date). For example, you can add a date widget to filter support cases, showing only cases that closed this month or last month.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Date Widget to Filter Dashboard Results Based on a Date

A date filter widget allows dashboard viewers to filter the CRM Analytics dashboard results based on a selected date range. The range can use relative dates based on UTC (like 2 years ago), absolute dates (like 1/15/2016), or presets (like Current Fiscal Year To Date). For example, you can add a date widget to filter support cases, showing only cases that closed this month or last month.

The date widget requires a query that has a single grouping based on a date field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note When filtering by date, avoid mixing Standard Units (year/month/day) with Week-Based Units (weekYear/weekNumber). This is because week numbers can sometimes fall into a different calendar year, potentially leading to errors. Always use matching pairs, such as weekYear with weekNumber, or simply year, month, and day.

1. Drag the date widget to the dashboard canvas.
2. To open the wizard, click the button inside the widget.
    
    The Select a Field screen appears, showing a list of all date fields in the specified dataset.
    
    ![The modal shows all date fields in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_selection_filter_select_a_field_modal.png)
3. To use a different dataset, click **Change Dataset**.
4. Select the date field that you want to filter on by selecting it from the field list or typing in its API name.
5. Click **Create**.
    
    Behind the scenes, CRM Analytics creates a query grouped by the field that you selected. CRM Analytics adds the query to the query panel, but you can’t reuse it in other widgets. CRM Analytics doesn’t apply any selections to the widget, by default.
6. To change the widget and query properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
7. In the widget properties, specify whether to show absolute, relative, or preset dates, select the default calendar type.
8. Use a List of presets for a fixed interval.
9. Specify whether users can switch calendar types while viewing the dashboard in Default Calendar Type.
    
    ![You can specify which types of dates to show in a date widget: absolute, relative, and presets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_date_widget_configure.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you enable absolute and relative dates, absolute dates show by default. To show relative dates, by default, set an initial selection based on a relative date.
10. To show and set the query properties, click **Query** in the right panel.
    
    For example, to enable this widget to filter other faceted widgets, select **Broadcast selections as facets**.
11. To preview your changes to the dashboard, click the Preview button.
12. Select applicable intervals. Use the Custom interval to switch calendar type or apply custom intervals, such as 60 days ago.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note By default, Custom interval converts selected presets, such as Previous Fiscal Year, to a standard calendar date range in the Absolute tab, which may not match your org’s fiscal year setting. To customize a fiscal preset, manually adjust the absolute start and end dates in the Absolute tab or use settings in the Relative tab.
13. Save the dashboard.

You can set an initial selection that applies when the dashboard opens. The selected range filters other faceted widgets. While viewing the dashboard, viewers can change the selection to filter the results differently. For information about setting an initial selection, see [Set Initial Selections in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_initial_filters_pick.htm&release=264.0.0&type=5 "If the CRM Analytics dashboard contains selection-based widgets (chart, date, list, range, or toggle), you can set initial selections that are applied when the dashboard first opens. For example, you can select a bar in a bar chart and set that as the initial selection. If the underlying query for the bar chart is faceted, other widgets with faceted queries are filtered based on this initial selection. While viewing the dashboard, a user can change the selection in the chart to filter the results differently or remove the selection and filters altogether.").

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")
- [Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5 "Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.")
- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")