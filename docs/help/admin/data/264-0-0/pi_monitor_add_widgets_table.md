---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afa2a941599a49288be3d5d6849c04b1700e9fdb61da626b1d9c0f4e0f710127
title: Add a Table Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_add_widgets_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df626947ebbe7011ac9255b02902844480da8ef4c5bc7e9cd78019ce55885384
description: A table widget displays records in tabular form. Choose Log data to list cases, variants, or attribute statistics from an event log, KPIs & Metrics to list named KPIs or metrics, or Metadata to list workspace items such as process views.
products:
  - Data 360
release: "264"
---
# Add a Table Widget

A table widget displays records in tabular form. Choose Log data to list cases, variants, or attribute statistics from an event log, KPIs & Metrics to list named KPIs or metrics, or Metadata to list workspace items such as process views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6547e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6547e55 ">To add a table widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6547e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and open it in edit mode. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

Click **Add widget** and select **Table**. Then choose a data source type: **Log data**, **KPIs & Metrics**, or **Metadata**.

#### See Also

- [Filter a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_filter_dashboard.htm&release=264.0.0&type=5 "Focus a dashboard on the cases that matter by applying filters to its widgets or quick filters while you view it.")
- [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.")

## Add a Log Data Table

List cases, case variants, or attribute statistics from an event log.

Choose the table type that shows the records you want to review.

- A **Cases** table shows the start time, end time, duration, and other performance statistics for each individual case. For example, see which individual loans took the longest to complete.
- A **Case variants** table groups cases by similar pathways and shows metrics for each variant, such as the number of activity instances, the number of cases, and the average duration. For example, review the most frequent pathways and their aggregated performance.
- A **Case attribute** table shows performance statistics for a case attribute, including the percentage of cases that each attribute value appears in. For example, see the percentage distribution of brokers across all cases.
- An **Event attribute** table shows performance statistics for an event attribute. For example, see which role performs the first activity in each case.
- A **First touch statistics** table shows process performance based on first-touch activities and first-touch resources—the first activity performed in a case and the resource that first handled it. Use it to understand how the initial handling of a case affects performance. For example, see which resource first works each case, the first-touch activities they perform, and the resulting duration and case counts. Choose whether to show statistics for each first-touch resource separated by individual first-touch activity, aggregated into a single row per resource, or both, and select up to five first-touch activities to include.

1. Click **Add widget**, select **Table**, and then select **Log data** and the event log.
2. In the **Types** dropdown list, select the table type.
3. For a **Case attribute** or **Event attribute** table, select the attribute in the **Attribute** dropdown list, such as **Broker** or **Role**.
4. For an **Event attribute** table, use the **Data set** dropdown list to compute statistics from **All event values**, the **First event value**, or the **Last event value** of each case.
    
    The data set controls which event instances in each case contribute to the statistics.
    
    - **All event values**—uses every instance of the attribute across the case.
    - **First event value**—uses only the first instance of the attribute in the case.
    - **Last event value**—uses only the last instance of the attribute in the case.
    
    For example, to see which role performs the first activity, select the attribute **Role** and the **First event value** data set.
5. For a **First touch statistics** table, configure how the table is displayed.
    
    Select **All activities** to show statistics per first-touch resource separated by individual first-touch activity, **Aggregate** to combine all first-touch activities into a single row per resource, or **Both**. In the **Activities** section, click **Add** to choose up to five first-touch activities, click **Add** to confirm, and then click **Update** to refresh the table.
6. In the **Columns** section, click **Add** to select the columns to show, and then click **Add** to confirm.
    
    Use **Sort by** to order columns—**A to Z**, **Z to A**, **Statistics first** to show statistics columns before case attribute columns, or **Case attributes first** to show case attribute columns before statistics columns—and remove a column with its **Delete** icon.
    
    To show more rows and columns at once, increase the size of the widget.
7. On the **Design** tab, apply color to the header, the border, or both.
    
    - Set the **Background color**.
    - Set the **Header color**.
    - Set the **Border color**.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Turn on **Banded rows** to alternate the row background color, making wide tables easier to read across.
    - Enter the value for **Decimal places**.
8. To rename the column, click the column name and edit the text.
9. On the **Description** tab, provide a description for the log data table.
    
    A description can be up to 1,000 characters.

In the view mode, viewers can sort the table and resize its columns. To sort by a column's values, click the column header and choose **A to Z** to sort in ascending order or **Z to A** to sort in descending order. To change a column's width, drag its edge.

## Add a KPIs & Metrics Table

List named KPIs or metrics from the KPIs & Metrics tab in a table.

A KPIs & Metrics table lists named KPIs or metrics that you defined in the KPIs & Metrics page. Use it to compare KPI values, track target attainment, or review metric performance across the process in a single view.

1. Click **Add widget**, select **Table**, and then select **KPIs & Metrics**.
2. Select KPIs and metrics to include.
3. On the **Data** tab, in the **Columns** section, click **Add** to select columns, and then click **Add** to confirm.
    
    To show more rows and columns at once, increase the size of the widget.
4. On the **Design** tab, apply color to the header, the border, or both.
    
    - Set the **Background color**.
    - Set the **Header color**.
    - Set the **Border color**.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Turn on **Banded rows** to alternate the row background color, making wide tables easier to read across.
    - Enter the value for **Decimal places**.
5. To rename the column, click the column name and edit the text.
6. On the **Description** tab, provide a description for the table.
    
    A description can be up to 1,000 characters.

## Add a Metadata Table

List your process views and their details from workspace metadata.

A metadata table uses workspace metadata instead of an event log. By default, it lists all your process views with columns for workflow, data source, and description.

1. Click **Add widget**, select **Table**, and then select **Metadata**.
    
    The table lists all your process views, with a column for each view's workflow, data source, and description.
2. To add more columns, click **Add** and specify the column, such as the creator, created date, last edited date, or a custom property defined on your process views.
3. To narrow which views appear, click **Filters** and create a filter based on view properties.
4. On the **Design** tab, apply color to the header, the border, or both.
    
    - Set the **Background color**.
    - Set the **Header color**.
    - Set the **Border color**.
    - Turn on **Rounding** to display the number to the nearest whole number.
    - Turn on **Banded rows** to alternate the row background color, making wide tables easier to read across.
    - Enter the value for **Decimal places**.
5. To rename the column, click the column name and edit the text.
6. On the **Description** tab, provide a description for the table.
    
    A description can be up to 1,000 characters.

In the view mode, click a process view to open it in Process discoverer.