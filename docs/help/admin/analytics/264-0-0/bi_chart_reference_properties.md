---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6f3fd72c2ccfb830a9c6f7e86cccbaf8b675f367517bc3941d6b4b2d837842
title: Customize Charts with Chart Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_reference_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_reference_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82a8f900029a3e07c3b4af2225c4829bb3b9a712b9ee12c82f744dd42cf3cf12
description: To create the best visualizations for presenting your data, use chart properties to configure Analytics charts.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Customize Charts with Chart Properties

To create the best visualizations for presenting your data, use chart properties to configure Analytics charts.

To display the chart properties in the lens, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png). The chart properties appear in the right panel and are grouped into sections. The properties differ based on the chart type. Properties that are unique to a chart type are grouped in their own section. For example, the map chart has the “Map” section.

![Analytics map chart properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_edit_properties_in_lens.png)

If you add a chart to a dashboard, edit the dashboard and select the chart widget in the dashboard designer to change the chart properties for the widget.

![Dashboard with a chart widget. The widget properties show in the right pane.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_chart_in_dashboard.png)

Or, to change the chart properties at the query level, double-click the widget in the dashboard designer (which opens the query in lens mode) and click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png). If the query powers multiple charts in the dashboard, changes to the chart properties at the query level only affect chart that you double-clicked.

- **[Use a Suggested Chart to Display Results](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_suggest.htm&release=264.0.0&type=5)**  
    Using a sophisticated algorithm that analyzes your lens's composition, CRM Analytics suggests chart types that can better communicate the essential message your data is communicating.
- **[Format Numbers in Charts to Your Liking](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_customize_numbers.htm&release=264.0.0&type=5)**  
    Take advantage of formatting options for chart numbers in lenses and dashboards. Display the entire number value when precision is important, or the compact version for improved readability, or a percentage relative to the total value represented in the chart for easier comparisons.
- **[Segment Gap and Segment Border](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_segment_gap_border.htm&release=264.0.0&type=5)**  
    Add visual separation between adjacent chart segments to improve readability and help your charts meet accessibility contrast standards.
- **[Show Each Measure on a Separate Set of Axes](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_small_multiples.htm&release=264.0.0&type=5)**  
    Charts that display multiple measures are sometimes hard to read. To fix that, display each measure separately.
- **[Automatically Highlight Data with Conditional Formatting](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_conditional_formatting.htm&release=264.0.0&type=5)**  
    Don’t delay important decisions because you miss critical changes in your data. With clicks, not code, add rules to automatically format results to quickly catch changes and take immediate action. For example, highlight accounts in red in a bar chart when their CSAT score drops below 80% so that you can get on the phone with those customers.
- **[Set a Custom Domain to Focus the Results](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_custom_domain.htm&release=264.0.0&type=5)**  
    If the domain on the chart is too large, chart elements can be difficult to view, like the bars in this chart.
- **[Fill the Area Between Lines](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_shade_area_between_lines.htm&release=264.0.0&type=5)**  
    You can shade the area between lines in line and timeline charts to accentuate the spread between two measures.
- **[Use Dashed Lines for Effect](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_dashed_lines.htm&release=264.0.0&type=5)**  
    To differentiate a measure in a line or timeline chart, use a dashed line.
- **[Handle Missing Values in Line Charts](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_cumulative.htm&release=264.0.0&type=5)**  
    Charts can display gaps to highlight missing data. Or charts can ignore the missing data and show a continuous line that connects the data points. For periods of missing data in timeline charts, you can make cumulative lines horizontal to indicate that no change occurs.
- **[Add Multiple Reference Lines to Charts](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_reference_lines_multiple.htm&release=264.0.0&type=5)**  
    You can use any number of static or dynamic reference lines to mark up a chart, such as when you indicate points of reference on a timeline before and after a predictive line. Dynamic reference lines are powered by existing queries in the dashboard.
- **[Annotate Data Points with Tooltips and Markers](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_add_tooltips_markers_to_data_points.htm&release=264.0.0&type=5)**  
    Create your own tooltips and markers in charts to show details about data points. Create a tooltip to specify which details appear when you hover over any data point. To annotate a specific data point, add a marker and, to draw more attention, make it blink.
- **[Compare Results for Different Groups with Trellis](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_reference_trellis.htm&release=264.0.0&type=5)**  
    Enable trellis on a chart to display a separate chart for each group. Because the charts in a trellis have the same scale, you can quickly compare results across all groups.
- **[Add Icons to CRM Analytics Charts](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_icons_add.htm&release=264.0.0&type=5)**  
    Bar charts (but not stacked bars), dot-plot charts, and line charts can have icons along with dimension values as labels. Polar gauge charts can include icons in their centers.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&type=5&language=en_US)