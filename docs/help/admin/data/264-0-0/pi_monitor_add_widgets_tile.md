---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0216ff620b7dab811fcc8b0965af93a9fd23f918672c510e8a4a97433116b506
title: Add a Tile Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_add_widgets_tile.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_tile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fed415cf29e074a31a417e0d1bf0d7a6a7a5da60b7a1eee98ea859f365b151ff
description: A tile widget shows a single value on a dashboard. Choose a log data to display a computed statistic from an event log, KPIs & Metrics to show a named KPI or metric, or metadata to show a workspace count.
products:
  - Data 360
release: "264"
---
# Add a Tile Widget

A tile widget shows a single value on a dashboard. Choose a log data to display a computed statistic from an event log, KPIs & Metrics to show a named KPI or metric, or metadata to show a workspace count.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30660e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30660e55 ">To add a tile widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30660e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and open it in edit mode. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

A tile shows a single value. Choose the data source that fits what you want to show.

Click **Add widget** and select **Tile**. Choose a data source type: **Log data**, **KPIs & Metrics**, or **Metadata**.

#### See Also

- [Filter a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_filter_dashboard.htm&release=264.0.0&type=5 "Focus a dashboard on the cases that matter by applying filters to its widgets or quick filters while you view it.")
- [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.")

## Add a Log Data Tile

Display a statistic computed automatically from an event log, such as case count, average duration, or rework.

A log data tile shows statistics computed from the log with a built-in function. Use it for a quick measure without defining anything in advance. Choose the statistics category that matches what you want to measure.

- **Log statistics**—measures that describe the whole log: activity instances, cases, case variants, variability ratio, and log timeframe. Choose this for overall process volume and scope.
- **Case metrics**—measures computed per case: case length, case duration, case cost, case rework, case utilization, case processing time, and case waiting time. Choose this to track how individual cases perform.
- **Handover (arc) metrics**—measures of the transfer of work between two consecutive activities, resources, or roles: frequency, duration, and rework. Choose this to measure what happens between activities rather than within them.
- **Event attribute**—the frequency, duration, rework, and cost of an event attribute in the log. Choose this to measure activity-level detail.
- **Case attribute**—the frequency and unique values of a case attribute in the log. Choose this to measure categorical case data, such as the number of cases per channel.

1. Click **Add widget**, and select **Tile** > **Log data**.
2. Select the event log.
3. On the **Data** tab, select a statistics category, then select the value in the secondary dropdown list.
4. To show a title and subtitle, select their checkboxes and edit the prefilled text.
5. To display a non-whole number, choose whether to show it as a fraction or a percentage.
6. On the **Design** tab, format the tile.
    
    - Set the **Background color**.
    - Set the **Border color**.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Enter the value for **Decimal places**.
7. On the **Description** tab, provide a description for the Log data tile.
    
    A description can be up to 1,000 characters.
    
    In the view mode, viewers can read the description by clicking the widget's **More options** and selecting **Info**. The **Info** option opens the settings panel to the **Description** tab, where the description appears.

## Add a KPIs & Metrics Tile

Display a named KPI or metric from the KPIs & Metrics page, and check it against its target.

A KPIs & Metrics tile shows a named KPI or metric that you defined in the KPIs & Metrics page. Use it to show a value your team agreed on, or to check a KPI against its target. KPIs and metrics are always named—they are not computed automatically from the log.

1. Click **Add widget**, and select **Tile** > **KPIs & Metrics**.
2. Select a KPI or metric, and click **Add**.
3. On the **Data** tab, add a title and subtitle, select their checkboxes and edit the prefilled text.
4. On the **Design** tab, format the tile.
    
    - Set the **Background color**.
    - Set the **Border color**.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Enter the value for **Decimal places**.
    - Select your **Visualization type** to show the chart on the grid.
5. On the **Description** tab, provide a description for the KPIs & Metrics tile.
    
    A description can be up to 1,000 characters.
    
    In the view mode, viewers can read the description by clicking the widget's **More options** and selecting **Info**. The **Info** option opens the settings panel to the **Description** tab, where the description appears.

![Show a Process-Level KPI and Its Target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Show a Process-Level KPI and Its Target

To track on-time delivery for a claims process, define an On-time delivery KPI in the KPIs & Metrics page with a target, and then add a tile. Click **Add widget** > **Tile** > **KPIs & Metrics**. The tile shows the KPI value and whether the target is met, so viewers can see process health at a glance rather than a number you have to interpret. For example, if the target is less than 35 and the current value is 30.4, the tile shows that the target is met. To define the KPI first, see [Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5 "Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.").

## Add a Metadata Tile

Display a single count from your workspace metadata, such as the number of process views or users.

A metadata tile uses workspace metadata instead of an event log. A metadata tile shows one of these statistics:

- The number of process views
- The total number of users
- The number of active users in the last 3 months
- The number of inactive users in the last 3 months

1. Click **Add widget** and select **Tile** > **Metadata**.
    
    By default, the tile shows the number of process views.
2. To count users, on the **Data** tab, set the **Asset** dropdown list to **Users**. Use the statistic dropdown list to show the total number of users, or the active or inactive users in the last 3 months.
3. To count certain process views, click **Filters** > **Add new** and build a filter based on workflow name, source, description, or custom properties.
    
    For example, filter the source to "Loan Management" to count only loan management process views.
4. To show a title and subtitle, select their checkboxes and edit the prefilled text.
5. On the **Design** tab, format the tile.
    
    - Set the **Background color**.
    - Set the **Border color**.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Enter the value for **Decimal places**.
6. On the **Description** tab, provide a description for the Metadata tile.
    
    A description can be up to 1,000 characters.
    
    In the view mode, viewers can read the description by clicking the widget's **More options** and selecting **Info**. The **Info** option opens the settings panel to the **Description** tab, where the description appears.