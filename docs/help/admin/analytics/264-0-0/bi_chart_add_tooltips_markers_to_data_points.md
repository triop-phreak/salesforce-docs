---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7220a46dda10861b96d38250349a037fdf9f75d36dcf16879665595c51f79fc
title: Annotate Data Points with Tooltips and Markers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_add_tooltips_markers_to_data_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_add_tooltips_markers_to_data_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc3b16d4c3adee6fd59e3db1804b5a7e3a2cd8734e3fcedb9a57e990d9ea19d7
description: Create your own tooltips and markers in charts to show details about data points. Create a tooltip to specify which details appear when you hover over any data point. To annotate a specific data point, add a marker and, to draw more attention, make it blink.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Annotate Data Points with Tooltips and Markers

Create your own tooltips and markers in charts to show details about data points. Create a tooltip to specify which details appear when you hover over any data point. To annotate a specific data point, add a marker and, to draw more attention, make it blink.

The tooltips and markers appear when you hover over the data point.

![The animated chart shows two tooltips and a marker.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_tooltips_and_markers.gif)

1. Edit the dashboard and select the chart widget.
2. To make it easier for users to locate data points on the line, select **Show points** in the chart’s section of the widget properties.
    
    ![The "Show points" chart property appears in the Chart section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_Show_Points_widget_property.png)
3. To configure the tooltip text, data point details, and visualizations, expand the Tooltip section of the widget properties.
    
    ![The tooltip properties appear under the Tooltip section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_tooltip_properties.png)
4. Specify these tooltip details.
    
     
    | Property | Description |
    | --- | --- |
    | Add custom text | Specify your own text. To insert the value of a field in the text, click **Add field**. If manually entering a field, reference the field by its alias (not label) and enclose the alias in square brackets. |
    | Customize data point details | To show measures or dimensions in the tooltip, enable this option. |
    | Show dimensions | Show the values of all selected dimensions. |
    | Show measures | Show the values of all selected measures. |
    | Show percentage | If you show measures, enable this option to show each measure’s percentage of the total. When calculating the total, CRM Analytics uses the absolute value of each measure. Any negative value is added to the total as a positive value. |
    | Show null values | Show null values in the tooltips. |
    | Show title tooltip | Show or hide tooltip for the number widget. |
    | Add visualization | To add a chart, table, or a component that houses multiple widgets to the tooltip, enable this option. For a chart or table visualization, update its query to create the tooltip you want. Alternatively, to include a component visualization, select an existing dashboard component or create one, and then select it as your tooltip visualization. By default, for chart and table tooltip visualization types, the initial selections and filters on the visualization match the ones in the associated chart widget. And, when you hover over a chart’s grouping, that grouping is applied as a filter on the tooltip. |
    | Visualization size | Set the width and height of the tooltip visualization in pixels. |
5. To add a marker for a data point, expand the Chart Markers section in the widget properties, and then click **Edit Chart Markers**.
6. Select a data point in the chart where you want to add a marker.
    
    ![The marker properties appear under the Marker Properties section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_marker_properties.png)
7. Enter the following marker details.
    
     
    | Property | Description |
    | --- | --- |
    | Show dimensions | Show the values of all selected dimensions. |
    | Show measures | Show the values of all selected measures. |
    | Add custom text | Specify your own text. To insert the value of a field in the text, click **Add field**. If manually entering a field, reference the field by its alias (not label) and enclose the alias in square brackets. |
    | Open by default | Opens the marker and shows its text, by default. Otherwise, the dashboard viewer must click the marker to view the text. |
    | Blink when closed | Makes the marker blink when it’s closed. |
    | Background | Background color of the marker. |
    | Border | Border color of the marker. |
8. Preview the changes.
9. Save the dashboard.

- **[Highlight Focus in Custom Tooltips](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_tooltips_visualization.htm&release=264.0.0&type=5)**  
    When using custom tooltips that incorporate charts, it can be difficult to identify which element has focus. Implementing a clear visual indicator for focus within these chart-inclusive tooltips is essential to improve user experience, ensure accessibility, and facilitate seamless data exploration.

#### See Also

- [Highlight Focus in Custom Tooltips](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_tooltips_visualization.htm&release=264.0.0&type=5 "When using custom tooltips that incorporate charts, it can be difficult to identify which element has focus. Implementing a clear visual indicator for focus within these chart-inclusive tooltips is essential to improve user experience, ensure accessibility, and facilitate seamless data exploration.")