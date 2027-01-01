---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa4e3cf968cc0917310280a5653514d6cc3aab5faa4f8178970556606b5aca59
title: Add Filters to a Tableau Next Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_add_viz_filter_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_add_viz_filter_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f73067b0ce106113f6db8fa57f6a4d14c69dde23e5f61c88e770789381f35be
description: Use filters to focus on a subset of your data. For example, show sales for the West region or limit the view to orders placed in the past 30 days. Use measure filters to zero in on values within a range, dimension filters to compare selected categories, and date filters to analyze a specific period. You can apply filters to measures, dimensions, and date fields.
products:
  - Tableau Next
release: "264"
---
# Add Filters to a Tableau Next Visualization

Use filters to focus on a subset of your data. For example, show sales for the West region or limit the view to orders placed in the past 30 days. Use measure filters to zero in on values within a range, dimension filters to compare selected categories, and date filters to analyze a specific period. You can apply filters to measures, dimensions, and date fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17824e60">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e60 ">To apply filters to Tableau Next visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e60 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

            </tr>
          </tbody>
        </table>

To apply a filter to a visualization, open the visualization in the workspace.

1. Drag a field from the Data pane to the **Filters** card.
    
    If the field is already on **Rows** or **Columns**, you can also open its context menu and select **Filter**.
2. Configure the filter for the type of field you’re using, then click **Apply**.
3. Save the visualization to keep your changes.

To edit or remove a filter, open its context menu on the **Filters** card.

- To change the filter, select **Edit Filter**, update the settings, and click **Apply**.
- To remove the filter, select **Remove**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note When you open a metric from a filtered visualization, any visualization filters that apply to the metric appear alongside its other filters on the metric detail page. These filters can affect the metric’s value even if those fields aren’t configured as filters on the metric.

- **[Filter a Measure in a Tableau Next Visualization](https://help.salesforce.com/s/articleView?id=analytics.tua_add_viz_filter_how_to.htm&release=264.0.0&type=5)**  
    Use a measure filter to show data that meets a numeric condition. For example, focus on sales that meet a minimum or costs within a target range.
- **[Filter a Dimension in a Tableau Next Visualization](https://help.salesforce.com/s/articleView?id=analytics.tua_add_viz_filter_how_to.htm&release=264.0.0&type=5)**  
    Use a dimension filter to narrow your analysis to selected categories. For example, focus on sales in the West region or compare the two regions with the highest total sales.
- **[Filter a Date in a Tableau Next Visualization](https://help.salesforce.com/s/articleView?id=analytics.tua_add_viz_filter_how_to.htm&release=264.0.0&type=5)**  
    Use a date filter to track recent activity or analyze a fixed period. For example, monitor sales over the last 30 days or review sales for a specific quarter.

## Filter a Measure in a Tableau Next Visualization

Use a measure filter to show data that meets a numeric condition. For example, focus on sales that meet a minimum or costs within a target range.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17824e247">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e247 ">To apply filters to Tableau Next visualizations:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e247 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

To apply a measure filter to a visualization, open the visualization in the workspace.

1. In the visualization builder, drag a measure from the Data pane to the **Filters** card.
2. In the filter dialog, select **All Values** or an aggregation such as **Sum**, then click **Next**.
3. Choose how to filter the measure.
    
    To keep null values when you set a range, minimum, or maximum, select **Include null values**.
    
    1. To set a range, select **Range of values**. Enter a minimum in **Starting** and a maximum in **Ending**.
    2. To set a minimum, select **At least** and enter the minimum in **Starting**.
        
        For example, enter 10000 to set the minimum to 10,000.
    3. To set a maximum, select **At most** and enter the maximum in **Ending**.
    4. Select **Special** to show only null values, exclude null values, or show all values.
4. Click **Apply**.
    
    ![Measure filter for Sales in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_measurefilter.png)

## Filter a Dimension in a Tableau Next Visualization

Use a dimension filter to narrow your analysis to selected categories. For example, focus on sales in the West region or compare the two regions with the highest total sales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17824e444">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e444 ">To apply filters to Tableau Next visualizations:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e444 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

To apply a dimension filter to a visualization, open it in the workspace.

1. In the visualization builder, drag a dimension from the Data pane to the **Filters** card.
2. In the filter dialog, choose how to filter the dimension.
    
    1. Filter by value.
        
        1. Select **Values**.
        2. Choose an operator.
            - Select **Equals** to include specific values.
            - Select **Does not equal** to exclude specific values.
            - Select **Contains** or **Starts with** to match text.
        3. Select the values or enter the text to match.
        
        For example, to show sales for the West region, select **Equals**, then select **West**.
    2. Filter by rank.
        
        1. Select **Top/Bottom**, then select **By Field**.
        2. Select **Top** or **Bottom** and enter the number of values to show.
        3. Select the field and aggregation to rank by.
        
        For example, to show the two regions with the highest total sales, select **Top** and enter 2. Select **Sales** as the field and **Sum** as the aggregation.
    
    ![Dimension filter for Region in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_dimensionfilter.png)

## Filter a Date in a Tableau Next Visualization

Use a date filter to track recent activity or analyze a fixed period. For example, monitor sales over the last 30 days or review sales for a specific quarter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17824e656">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e656 ">To apply filters to Tableau Next visualizations:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17824e656 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

To apply a date filter to a visualization, open the visualization in the workspace.

1. In the visualization builder, drag a date field from the Data pane to the **Filters** card.
2. In the filter dialog, select a tab.
    
    To keep records with missing dates when you use **Range**, **Starting**, or **Ending**, select **Include null values**.
    
    1. On the **Relative** tab, select a time unit and a period.
        
        For example, to show sales from the last 30 days, select **Days**, select **Last**, and set the number of days to 30.
        
        ![Date filter with Relative selected in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_datefilter.png)
    2. On the **Range** tab, enter or select a start date in **Starting** and an end date in **Ending**.
    3. On the **Starting** tab, enter or select the earliest date to include.
    4. On the **Ending** tab, enter or select the latest date to include.
    5. On the **Special** tab, choose whether to show only records with missing dates, exclude those records, or show all values.
3. Click **Apply**.