---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 078b4e6d934b7b935e2b61d380f0d7811fc3df2367daa2e0249c2cc2ace8a969
title: Reveal Recurring Trends in Radial Line Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_radial_line_chart_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_line_chart_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f011a1e698cfd292a468aac5e0f52345ff0a8378bae78382a1458b8236b403ae
description: Use a Tableau Next radial line chart to visualize a measure over a repeating sequence and identify cyclical or seasonal patterns. Compare multiple groups across the same cycle to see where trends align or differ. Because the beginning and end of the sequence appear next to each other, you can see whether trends continue or change across the cycle boundary.
products:
  - Tableau Next
release: "264"
---
# Reveal Recurring Trends in Radial Line Charts

Use a Tableau Next radial line chart to visualize a measure over a repeating sequence and identify cyclical or seasonal patterns. Compare multiple groups across the same cycle to see where trends align or differ. Because the beginning and end of the sequence appear next to each other, you can see whether trends continue or change across the cycle boundary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55575e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55575e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55575e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the **Show Me** pane in your visualization, click the ![radial line chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_radial_line_thumbnail.png) chart thumbnail.
    
    The layout changes to Radial Timeline, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane, drag a date field to **Slices**. For the chart in this example, select **Order Date** and set the date level to **Month**.
3. Drag the measure that you want to visualize such as **Sales** onto **Rings**.
4. Optionally, to compare multiple groups across the sequence, drag a dimension, such as **Category**, onto **Color**.
5. Optionally, drag a measure onto **KPI** to highlight its value in the center of the chart.
6. You can further customize the visualization with tooltips or other available mark properties to make the chart easier to interpret.
7. Save your visualization.

![Radial line chart comparing monthly sales across Furniture, Office Supplies, and Technology.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_radial_line_chart.png)