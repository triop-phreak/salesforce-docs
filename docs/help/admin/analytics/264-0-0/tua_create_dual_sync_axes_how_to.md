---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bbe41e072018be8545d3bc382c025b2521d46c82857ba65603d72b46673803a
title: Analyze Comparable Measures with Dual and Synchronized Axes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dual_sync_axes_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dual_sync_axes_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acd7073275eb0fd2538b201d3b91b16f57e3ce522c8fb953dfbfcdc5c1244c7c
description: Use dual axes in Tableau Next to compare two measures on separate axes in the same chart across a shared dimension. Because each measure retains its own scale, you can highlight patterns and trends side by side while keeping the chart easy to interpret. To surface differences between measure values more clearly, synchronize the axes to align them to a common scale. For example, in a chart, compare sales and profit by product sub-category using dual axes. Then synchronize the axes to evaluate how closely profitability aligns with sales.
products:
  - Tableau Next
release: "264"
---
# Analyze Comparable Measures with Dual and Synchronized Axes

Use dual axes in Tableau Next to compare two measures on separate axes in the same chart across a shared dimension. Because each measure retains its own scale, you can highlight patterns and trends side by side while keeping the chart easy to interpret. To surface differences between measure values more clearly, synchronize the axes to align them to a common scale. For example, in a chart, compare sales and profit by product sub-category using dual axes. Then synchronize the axes to evaluate how closely profitability aligns with sales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10317e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10317e56 ">To add dual and synchronized axes in Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10317e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Data pane in your visualization, drag the dimension field used to analyze the measure onto **Columns**. For the chart in the example, select **Sub-Category**.
2. Drag a continuous measure field, such as **Sum of Sales**, onto **Rows**.
3. Drag the second continuous measure field, such as **Sum of Profit**, onto **Rows**.
4. To include dual axis in the chart, from the second measure field’s context menu, select **Show Dual Axis**.
5. To synchronize the axes, from the field’s context menu, select one of these options:
    
    - **Synchronize Axis** | **Full Range** to include all values across both measures.
    - **Synchronize Axis** | **Zero Line** to align the axes at zero and compare positive and negative values.
    
    ![Measure field’s settings axes settings in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_axes_settings.png)
6. Apply your changes.

![Bar chart in Tableau Next that shows profit and sales for product sub-categories on dual and synchronized axes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_dual_and_sync_axes.png)