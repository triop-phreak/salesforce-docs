---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adef53b0e64ef05528b3fe333f33c53a515f88e7f17f3bace7c16abeed051105
title: Customize Colors in Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_custom_color_viz_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_custom_color_viz_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed2a458a5a510543e7881ca8593af5b8519c81ad94dbf92253799f087298451d
description: Apply custom colors to a Tableau Next visualization to make them more engaging and easier to interpret. Choose colors that align with your branding, provide visual cues about data patterns, or highlight business priorities. You can set up to 10 custom colors in a chart. If a chart has more than 10 values, it reuses the colors in sequential order.
products:
  - Tableau Next
release: "264"
---
# Customize Colors in Visualizations

Apply custom colors to a Tableau Next visualization to make them more engaging and easier to interpret. Choose colors that align with your branding, provide visual cues about data patterns, or highlight business priorities. You can set up to 10 custom colors in a chart. If a chart has more than 10 values, it reuses the colors in sequential order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6732e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6732e56 ">To customize colors in a Tableau Next visualization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6732e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, apply custom colors in a visualization to represent sales by product category.

1. In a chart visualization, drag a discrete field you want to customize colors for onto **Color** in the **Marks** section. For the chart in the example, select **Product Category**.
2. To customize the color for chart values, click **Color**.
3. In the **Edit Colors** window, customize colors based on the field type.
    
    | Field Type | How to Customize Colors |
    | --- | --- |
    | Dimension | Choose colors from the **Default** or **Data** palette. Alternatively, to define a custom color, select a color from the color picker or enter a Hex or RGB value. |
    | Measure | Set colors for the **Start Value** and **End Value** from the **Default**, **Data**, or **Custom** palette. To include a midpoint, select **Center Value** and set its color. |
    
    To restore default values, click **Reset** in the **Edit Colors** window.

![Apply custom color to Tableau Next viz chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_custom_color_viz.png)