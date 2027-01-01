---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bfae5e23ece88efeea8b7fd3d8c89deea271cd30f5fbee088e4f8d64dca1049
title: Add a Chart Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_add_widgets_chart.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_chart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3468a28f37c92fb6008973f2456c25cd4a39701f3356eefd8e2c28f0b95d0c46
description: A chart widget visualizes trends and distributions. Choose Log data to chart statistics from an event log, or choose KPIs & Metrics to chart named KPIs or metrics.
products:
  - Data 360
release: "264"
---
# Add a Chart Widget

A chart widget visualizes trends and distributions. Choose Log data to chart statistics from an event log, or choose KPIs & Metrics to chart named KPIs or metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10666e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10666e55 ">To add a chart widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10666e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and open it in edit mode. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

Click **Add widget** and select **Chart**. Then choose a data source type: **Log data** or **KPIs & Metrics**.

#### See Also

- [Filter a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_filter_dashboard.htm&release=264.0.0&type=5 "Focus a dashboard on the cases that matter by applying filters to its widgets or quick filters while you view it.")
- [Manage Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_widgets.htm&release=264.0.0&type=5 "Adjust the widgets on a dashboard that you've built—rearrange and resize them on the grid, and duplicate, move, or delete individual widgets.")

## Add a Log Data Chart

Chart statistics computed from an event log, such as performance trends, case analysis, or work in progress.

The analysis type determines what the chart measures. Choose the analysis type that matches the question you want to answer.

- **Performance trend**—track a metric over time. Choose this to identify process trends, rework, and bottlenecks as they develop.
- **Case analysis**—compare case variants, case length, case utilization, case duration, case processing time, and case waiting time. Choose this to analyze how cases perform.
- **Work in progress**—track activity instances, active cases, cases in queue, and queuing time. Choose this to monitor the current workload in the process.
- **Case attribute** or **Event attribute**— break a measure down by an attribute's values. Choose this to compare a measure across the values of a case or event attribute.
- **3D chart**—compare two attributes against an aggregated value. Choose this to understand how two attributes interact and how that relationship affects performance.

The visualization type controls how the chart displays the data. A 2D chart uses one of these types:

- **Column**
- **Area**
- **Line**
- **Spline**
- **Donut**—shows the proportion of an attribute's values within the process. Choose this to see how a total breaks down across the values of a case or event attribute. Donut charts aren't available for charts that use multiple data sources, and they show a maximum of 15 values—the top 14 plus an **Others** category.

A 3D chart uses one of these types:

- **Heat map**—shows the aggregated value for each pair of attribute values as a colored grid. Choose this to compare process behavior across two attributes.
- **Bubble**—shows the same two-attribute comparison as a heat map, with the aggregated value represented by the size of each bubble.

1. Click **Add widget**, select **Chart**, and choose **Log data**.
    
    Apromore generates a performance trend chart by default.
2. In the **Analysis type** dropdown list, select the analysis type.
3. In the **Visualization type** dropdown list, select the chart type.
4. For a 2D chart, configure the X-axis attribute and the Y-axis metric and aggregation.
    
    Set the aggregation to **Total**, **Min**, **Median**, **Average**, or **Max**.
    
    To change how the Y-axis represents values, select a scale. To combine both scales, select both.
    
    - **Logarithmic**—plot the Y-axis on a logarithmic scale, which is useful when the values span a wide range.
    - **Relative**—show each value as a proportion of the total instead of as an absolute number.
    
    For a donut chart, set the Y-axis to one of these aggregations:
    
    - **Case frequency**—the number of cases for each value on the X-axis.
    - **Case duration**—the total, minimum, median, average, or maximum duration for each value.
    - **Case cost**—the total, minimum, median, average, or maximum cost for each value. Available only after you assign a cost per hour to each role in the cost center.
    - **Case attribute** or **Event attribute**—break each X-axis value down by a second attribute's values.
5. To compare metrics in a performance trend chart, click **Add Y-axis** and set its metric, unit, visualization type, and scale. Add up to three Y-axes.
6. For a 3D chart, set the X-axis and Y-axis attributes and the Z-axis aggregation.
    
    The X-axis and Y-axis each take a case attribute or an event attribute. For an event attribute, use the **Data set** dropdown list to count **All event values**, **First event values**, or **Last event values**. Set the Z-axis to an aggregation, or select **Percentage** to show relative values. By default, the chart shows the top five most frequent values. To choose specific values, select **Custom values** and click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note 3D charts are interactive. Hover over a data point to see the intersecting X-axis and Y-axis values along with the aggregated Z-axis value.
7. On the **Design** tab, format the chart.
    
    - Set the **Background color**.
    - Set the **Border color**.
    - Turn on **Legend** to display the legend on the chart.
    - Turn on **Datapoint labels** to mark the key points on the chart.
    - Turn on **Gridlines** to show gridlines on the chart.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Enter the value for **Decimal places**.
8. On the **Description** tab, provide a description for the Log data chart.
    
    A description can be up to 1,000 characters.
    
    In the view mode, viewers can read the description by clicking the widget's **More options** and selecting **Info**. The **Info** option opens the settings panel to the **Description** tab, where the description appears.

![Chart Examples](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Chart Examples

**Compare several metrics over time with multiple Y-axes.** To see how case volume, duration, and waiting time move together each quarter, use a **Performance trend** chart with three Y-axes:

1. Set the X-axis to the quarter, and set the first Y-axis metric to the number of cases per quarter.
2. Click **Add Y-axis** to add a second Y-axis. Set its metric to average case duration, set the unit to **Day**, and set its visualization type to **Line**.
3. Click **Add Y-axis** again to add a third Y-axis. Set its metric to average waiting time and its visualization type to **Area**.

**Show a proportion with a donut chart.** To see the number of cases per country, select **Case attribute** as the analysis type and **Donut** as the visualization type, set the X-axis to **Country**, and set the Y-axis to **Case frequency**.

**Compare two attributes with a 3D chart.** To see how frequently each activity occurs in each country, select **3D chart** as the analysis type and **Heat map** as the visualization type. Set the X-axis to the **Activity** event attribute and the Y-axis to the **Country** case attribute, and set the Z-axis to an aggregation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Case cost is available only after you assign a cost per hour to each role in the cost center.

## Add a KPIs & Metrics Chart

Chart named KPIs or metrics from the KPIs & Metrics tab to visualize performance trends over time.

A KPIs & Metrics chart visualizes named KPIs or metrics that you define in the KPIs & Metrics tab. Use it to track how KPI performance changes over time or compare multiple KPIs in a single chart.

1. Click **Add widget**, select **Chart**, and then select **KPIs & Metrics**.
2. Select a KPI or Metric.
3. On the **Data** tab, configure the chart.
    
    In the **Visualization type** dropdown list, select the chart type. Configure the X-axis unit and the Y-axis aggregation.
4. On the **Design** tab, format the chart.
    
    - Set the **Background color**.
    - Set the **Border color**.
    - Turn on **Legend** to display the legend on the chart.
    - Turn on **Datapoint labels** to mark the key points on the chart.
    - Turn on **Gridlines** to show gridlines on the chart.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Enter the value for **Decimal places**.
5. On the **Description** tab, provide a description for the KPIs & Metrics chart.
    
    A description can be up to 1,000 characters.
    
    In the view mode, viewers can read the description by clicking the widget's **More options** and selecting **Info**. The **Info** option opens the settings panel to the **Description** tab, where the description appears.