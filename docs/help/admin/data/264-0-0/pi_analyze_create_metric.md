---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1dd57694d143e115558351744af742776ddb8012719b352f113bf58ee637705
title: Create a Metric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_create_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d13c5db33a09db519b090696a394e6a4961412d0da507b393d4ca71eb0ef6cbc
description: Measure a specific aspect of process performance, such as the average case duration or the number of unique resources per case. Build the metric from a formula, and then reference it in a KPI or show it in a dashboard.
products:
  - Data 360
release: "264"
---
# Create a Metric

Measure a specific aspect of process performance, such as the average case duration or the number of unique resources per case. Build the metric from a formula, and then reference it in a KPI or show it in a dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26089e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26089e55 ">To create metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26089e55 ">Edit KPIs</td>

          </tr>
        </tbody>
      </table>

A metric is a named calculation applied to your event log data, such as the number of unique resources per case or the average case duration. For an overview of metrics and KPIs, see [Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5 "Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.").

1. Open the KPIs & Metrics Center.
    - In the Apromore Portal, click **KPIs & Metrics**.
    - From an event log, right-click the log and select **KPIs**.
2. Select **Add new**\> **Metric**.
3. Select the log to apply the metric to and click **Select log**.
4. Enter a name for the metric. Optionally, add a description.
5. Set the population to **Entire log**, or select **Filter** to calculate the metric on a filtered subset of cases.
    
    If you select **Filter**, click **Edit filter** to define the filter.
6. Build the metric from blocks.
    
    Drag blocks into the formula and combine them with operators. The Attribute, Metric, and Value blocks are the main blocks that supply the values in your formula. Operators combine or transform the main blocks.
    
    Attribute
    
    Builds the value from a case attribute, such as region or customer segment, or an event attribute, such as activity, role, resource, or end time.
    
    Metric
    
    Uses a predefined metric: Activity instances, Case cost, Case duration, Case length, Cases, Case processing time, Case utilization, Case waiting time, Processing time, Waiting time, Cost, or Case variants. For a metric that supports aggregation, such as Case duration or Case cost, select an aggregation function from the block.
    
    Value
    
    Enters a fixed number to use in the formula, such as 12 to divide an annual value by the number of months in a year.
    
    Mathematical operator
    
    The gray, oval-shaped block that combines blocks with +, −, x, or ÷.
    
    Advanced operator
    
    Applies one of these operators alongside a main block: **Power**, **Sq root**, **Abs**, **Min**, or **Max**. Power takes a numeric exponent, and Min and Max take a number of arguments.
    
    Variable
    
    Defines a reusable sub-metric to simplify a complex formula. After you create a variable, its name is available in the main block.
    
    When you select a text or timestamp attribute, how you count its values depends on the attribute type.
    
    - For a case attribute, select **Total unique values** to count the unique values in the event log. This is the only option, because a case attribute holds a single value per case. No aggregation function is required.
    - For an event attribute, choose how to count its values.
        - Select **Unique values per case** and select an aggregation function—**Min**, **Med**, **Avg**, or **Max**.
        - Select **Total unique values** to count the unique values in the event log. No aggregation function is required.
    
    For example, this formula calculates claims per resource by dividing **Cases** by **Resource** with the **Total unique values** option.
    
    ![Formula for the Claims per resource metric. The Cases attribute block is divided by the Resource attribute block, which is set to Total unique values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/metric_formula_cases_per_resource.png)
    
    This formula calculates idle time per case by subtracting the average case process time from the average case duration.
    
    ![Formula for the Idle time per case metric. The Case process block, set to Avg, is subtracted from the Case duration block, set to Avg.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/metric_formula_idle_time_per_case.png)
7. Save the metric.
    
    The metric appears in the KPIs & Metrics page.

#### See Also

- [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.")